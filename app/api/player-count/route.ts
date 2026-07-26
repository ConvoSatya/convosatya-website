import { NextRequest, NextResponse } from "next/server";
import { TransactWriteCommand } from "@aws-sdk/lib-dynamodb";
import { TransactionCanceledException } from "@aws-sdk/client-dynamodb";
import { ddb, TABLE_NAME } from "@/lib/aws/dynamodb";

// Anonymous unique-player counter for the Spot the Scam game. No score,
// answers, age, or email is ever stored here — only an opaque client-
// generated id (see localStorage in Round.tsx) + a timestamp.
//
// Creating the player row and incrementing the counter happen in ONE
// TransactWriteItems call: the Put is conditioned on the player id not
// already existing, so if a replay sends the same id, the whole transaction
// (including the counter increment) is rejected together — the count can
// never drift out of sync with the number of distinct player rows.

const MAX_ID_LENGTH = 100;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const anonymousId = typeof body?.anonymousId === "string" ? body.anonymousId.trim() : "";

    if (!anonymousId || anonymousId.length > MAX_ID_LENGTH) {
      return NextResponse.json(
        { ok: false, message: "Missing or invalid anonymous id." },
        { status: 400 }
      );
    }

    try {
      await ddb.send(
        new TransactWriteCommand({
          TransactItems: [
            {
              Put: {
                TableName: TABLE_NAME,
                Item: {
                  PK: `PLAYER#${anonymousId}`,
                  createdAt: new Date().toISOString(),
                },
                ConditionExpression: "attribute_not_exists(PK)",
              },
            },
            {
              Update: {
                TableName: TABLE_NAME,
                Key: { PK: "COUNTER#players" },
                UpdateExpression: "ADD #count :incr",
                ExpressionAttributeNames: { "#count": "count" },
                ExpressionAttributeValues: { ":incr": 1 },
              },
            },
          ],
        })
      );
      return NextResponse.json({ ok: true, counted: true });
    } catch (err) {
      if (err instanceof TransactionCanceledException) {
        // Player id already existed (replay) — transaction correctly did
        // nothing, so the counter was NOT incremented.
        return NextResponse.json({ ok: true, counted: false });
      }
      throw err;
    }
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong." },
      { status: 500 }
    );
  }
}
