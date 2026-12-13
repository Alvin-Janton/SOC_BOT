/** Inert, complete synthetic documentation values. No application imports or execution. */
export type ExampleJson = string | number | boolean | null | ExampleJson[] | {[key: string]: ExampleJson};
export interface RejectedScenario {
  readonly id: string; readonly title: string; readonly environment: 'dev'; readonly priorSequence: number;
  readonly direct: ExampleJson; readonly lease: ExampleJson; readonly output: ExampleJson;
  readonly payload: ExampleJson; readonly appended: ExampleJson; readonly activity: ExampleJson;
  readonly diagnostic?: ExampleJson;
}
export const rejectedReview = {date: '2026-12-12', revision: '337e3a0e60cb09288f76ba9942d45e6c6fb786d7'} as const;
export const scenarios: readonly RejectedScenario[] = [
  {
    "id": "queued",
    "title": "Queued call: NOT_EXECUTED",
    "environment": "dev",
    "priorSequence": 4,
    "direct": {
      "call": {
        "entity_type": "TOOL_CALL",
        "assistant_message_id": "44444444-4444-4444-8444-444444444444",
        "content_block_index": 1,
        "tool_use_id": "tool-pilot-queued",
        "tool_name": "describe_table",
        "arguments": {
          "table": "waf_events"
        },
        "preparation": {
          "status": "approved"
        },
        "PK": "CONV#11111111-1111-4111-8111-111111111111",
        "SK": "EVT#2026-12-12T12:00:01.000Z#0000000003#55555555-5555-4555-8555-555555555555",
        "schema_version": 1,
        "conversation_id": "11111111-1111-4111-8111-111111111111",
        "event_id": "55555555-5555-4555-8555-555555555555",
        "event_sequence": 3,
        "turn_id": "22222222-2222-4222-8222-222222222222",
        "created_at": "2026-12-12T12:00:01.000Z",
        "attempt_id": "33333333-3333-4333-8333-333333333333"
      },
      "code": "NOT_EXECUTED"
    },
    "lease": {
      "conversationId": "11111111-1111-4111-8111-111111111111",
      "turnId": "22222222-2222-4222-8222-222222222222",
      "attemptId": "33333333-3333-4333-8333-333333333333",
      "version": 1,
      "expiresAt": 1797077400
    },
    "output": {
      "ok": false,
      "error": {
        "code": "NOT_EXECUTED",
        "message": "This tool block was not executed. Use existing evidence or correct the approved input."
      }
    },
    "payload": {
      "entity_type": "TOOL_RESULT",
      "tool_use_id": "tool-pilot-queued",
      "tool_name": "describe_table",
      "status": "error",
      "output": {
        "ok": false,
        "error": {
          "code": "NOT_EXECUTED",
          "message": "This tool block was not executed. Use existing evidence or correct the approved input."
        }
      }
    },
    "appended": {
      "entity_type": "TOOL_RESULT",
      "tool_use_id": "tool-pilot-queued",
      "tool_name": "describe_table",
      "status": "error",
      "output": {
        "ok": false,
        "error": {
          "code": "NOT_EXECUTED",
          "message": "This tool block was not executed. Use existing evidence or correct the approved input."
        }
      },
      "PK": "CONV#11111111-1111-4111-8111-111111111111",
      "SK": "EVT#2026-12-12T12:00:02.000Z#0000000005#66666666-6666-4666-8666-666666666666",
      "schema_version": 1,
      "conversation_id": "11111111-1111-4111-8111-111111111111",
      "event_id": "66666666-6666-4666-8666-666666666666",
      "event_sequence": 5,
      "turn_id": "22222222-2222-4222-8222-222222222222",
      "created_at": "2026-12-12T12:00:02.000Z",
      "attempt_id": "33333333-3333-4333-8333-333333333333"
    },
    "activity": {
      "type": "activity",
      "stage": "tool_not_executed",
      "toolUseId": "tool-pilot-queued",
      "toolName": "describe_table",
      "code": "NOT_EXECUTED",
      "message": "Tool call was not executed under the current turn policy."
    }
  },
  {
    "id": "invalid",
    "title": "Saved correction hints: INVALID_TOOL_INPUT",
    "environment": "dev",
    "priorSequence": 2,
    "direct": {
      "call": {
        "entity_type": "TOOL_CALL",
        "assistant_message_id": "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
        "content_block_index": 0,
        "tool_use_id": "tool-pilot-invalid",
        "tool_name": "describe_table",
        "arguments": {},
        "preparation": {
          "status": "rejected",
          "code": "INVALID_TOOL_INPUT",
          "validation": {
            "stage": "schema",
            "issues": [
              {
                "path": [
                  "table"
                ],
                "code": "CHOICE",
                "message": "Choose a value declared in the tool schema at this location."
              }
            ]
          }
        },
        "PK": "CONV#aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
        "SK": "EVT#2026-12-12T12:00:01.000Z#0000000002#eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
        "schema_version": 1,
        "conversation_id": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
        "event_id": "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
        "event_sequence": 2,
        "turn_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
        "created_at": "2026-12-12T12:00:01.000Z",
        "attempt_id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc"
      },
      "code": "INVALID_TOOL_INPUT"
    },
    "lease": {
      "conversationId": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "turnId": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      "attemptId": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
      "version": 1,
      "expiresAt": 1797077400
    },
    "output": {
      "ok": false,
      "error": {
        "code": "INVALID_TOOL_INPUT",
        "message": "This tool block was not executed. Use existing evidence or correct the approved input.",
        "validation": {
          "stage": "schema",
          "issues": [
            {
              "path": [
                "table"
              ],
              "code": "CHOICE",
              "message": "Choose a value declared in the tool schema at this location."
            }
          ]
        }
      }
    },
    "payload": {
      "entity_type": "TOOL_RESULT",
      "tool_use_id": "tool-pilot-invalid",
      "tool_name": "describe_table",
      "status": "error",
      "output": {
        "ok": false,
        "error": {
          "code": "INVALID_TOOL_INPUT",
          "message": "This tool block was not executed. Use existing evidence or correct the approved input.",
          "validation": {
            "stage": "schema",
            "issues": [
              {
                "path": [
                  "table"
                ],
                "code": "CHOICE",
                "message": "Choose a value declared in the tool schema at this location."
              }
            ]
          }
        }
      }
    },
    "appended": {
      "entity_type": "TOOL_RESULT",
      "tool_use_id": "tool-pilot-invalid",
      "tool_name": "describe_table",
      "status": "error",
      "output": {
        "ok": false,
        "error": {
          "code": "INVALID_TOOL_INPUT",
          "message": "This tool block was not executed. Use existing evidence or correct the approved input.",
          "validation": {
            "stage": "schema",
            "issues": [
              {
                "path": [
                  "table"
                ],
                "code": "CHOICE",
                "message": "Choose a value declared in the tool schema at this location."
              }
            ]
          }
        }
      },
      "PK": "CONV#aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "SK": "EVT#2026-12-12T12:00:02.000Z#0000000003#ffffffff-ffff-4fff-8fff-ffffffffffff",
      "schema_version": 1,
      "conversation_id": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "event_id": "ffffffff-ffff-4fff-8fff-ffffffffffff",
      "event_sequence": 3,
      "turn_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      "created_at": "2026-12-12T12:00:02.000Z",
      "attempt_id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc"
    },
    "activity": {
      "type": "activity",
      "stage": "tool_request_rejected",
      "toolUseId": "tool-pilot-invalid",
      "toolName": "describe_table",
      "code": "INVALID_TOOL_INPUT",
      "message": "Tool request rejected before invocation."
    },
    "diagnostic": {
      "event": "dev_tool_input_rejected",
      "conversationId": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "turnId": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      "attemptId": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
      "toolUseId": "tool-pilot-invalid",
      "toolName": "describe_table",
      "code": "INVALID_TOOL_INPUT",
      "validation": {
        "stage": "schema",
        "issues": [
          {
            "path": [
              "table"
            ],
            "code": "CHOICE",
            "message": "Choose a value declared in the tool schema at this location."
          }
        ]
      }
    }
  }
];
