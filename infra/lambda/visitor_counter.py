import json
import os
import boto3

dynamodb = boto3.client("dynamodb")
TABLE_NAME = os.environ["TABLE_NAME"]
COUNTER_ID = os.environ.get("COUNTER_ID", "portfolio-visits")


def _response(status_code: int, body: dict) -> dict:
    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json",
            "Cache-Control": "no-store, max-age=0",
        },
        "body": json.dumps(body),
    }


def handler(event, context):
    method = (
        event.get("requestContext", {})
        .get("http", {})
        .get("method", "GET")
        .upper()
    )

    if method == "OPTIONS":
        return {"statusCode": 204, "body": ""}

    try:
        if method == "POST":
            res = dynamodb.update_item(
                TableName=TABLE_NAME,
                Key={"id": {"S": COUNTER_ID}},
                UpdateExpression="ADD visits :inc",
                ExpressionAttributeValues={":inc": {"N": "1"}},
                ReturnValues="UPDATED_NEW",
            )
            visits = int(res["Attributes"]["visits"]["N"])
            return _response(200, {"visits": visits})

        if method == "GET":
            res = dynamodb.get_item(
                TableName=TABLE_NAME,
                Key={"id": {"S": COUNTER_ID}},
                ConsistentRead=False,
            )
            visits = int(res.get("Item", {}).get("visits", {}).get("N", "0"))
            return _response(200, {"visits": visits})

        return _response(405, {"error": "Method not allowed"})
    except Exception as exc:
        print(f"Error handling visitor counter request: {exc}")
        return _response(500, {"error": "Internal server error"})
