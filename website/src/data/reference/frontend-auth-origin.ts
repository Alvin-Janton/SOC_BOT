/** Complete inert chat schema/body examples, authored without executing CDK or application code. */
export const frontendAuthOriginExamples = {
  "chatSchema": {
    "$schema": "http://json-schema.org/draft-04/schema#",
    "type": "object",
    "additionalProperties": false,
    "required": [
      "turnId",
      "message"
    ],
    "properties": {
      "conversationId": {
        "type": "string",
        "minLength": 1,
        "maxLength": 128,
        "pattern": "^[A-Za-z0-9_-]+$"
      },
      "turnId": {
        "type": "string",
        "pattern": "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"
      },
      "message": {
        "type": "string",
        "minLength": 1,
        "maxLength": 8192,
        "pattern": "\\S"
      }
    }
  },
  "chatRequest": {
    "conversationId": "chat-docs-example",
    "turnId": "11111111-2222-4333-8444-555555555555",
    "message": "Summarize the available records for this period."
  }
} as const;
