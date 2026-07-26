import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

// Server-only DynamoDB client for the Spot the Scam waitlist + player-count
// features. Never import this from a "use client" component — it relies on
// AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY being read automatically by the
// SDK's default credential provider chain from server-side env vars. Those
// two values are never referenced directly in code, so they can't leak into
// the client bundle or logs through this file.

const client = new DynamoDBClient({ region: process.env.AWS_REGION });

export const ddb = DynamoDBDocumentClient.from(client);

export const TABLE_NAME = process.env.DYNAMODB_TABLE_NAME as string;
