import { NextRequest, NextResponse } from "next/server";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { ConditionalCheckFailedException } from "@aws-sdk/client-dynamodb";
import { ddb, TABLE_NAME } from "@/lib/aws/dynamodb";

// FAUST early-access waitlist for the Spot the Scam game. Stores only a
// normalized email + timestamp + source — a conditional write on PK makes
// duplicate-email prevention atomic without a separate existence check.

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const rawEmail = typeof body?.email === "string" ? body.email : "";
    const email = rawEmail.trim().toLowerCase();

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Enter a valid email address." },
        { status: 400 }
      );
    }

    try {
      await ddb.send(
        new PutCommand({
          TableName: TABLE_NAME,
          Item: {
            PK: `WAITLIST#${email}`,
            createdAt: new Date().toISOString(),
            source: "spot-the-scam",
          },
          ConditionExpression: "attribute_not_exists(PK)",
        })
      );
    } catch (err) {
      if (err instanceof ConditionalCheckFailedException) {
        return NextResponse.json({
          ok: true,
          message: "You're already on the list — we'll be in touch.",
        });
      }
      throw err;
    }

    return NextResponse.json({
      ok: true,
      message: "You're on the list — we'll be in touch.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
