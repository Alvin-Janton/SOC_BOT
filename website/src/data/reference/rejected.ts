/** Complete current grouped-call documentation values. No application imports or execution. */
export type ExampleJson = string | number | boolean | null | readonly ExampleJson[] | {readonly [key: string]: ExampleJson};
export interface RejectedScenario {
  readonly id: string; readonly title: string; readonly environment: 'dev'; readonly priorSequence: number;
  readonly direct: ExampleJson; readonly lease: ExampleJson; readonly group: ExampleJson; readonly output: ExampleJson;
  readonly payload: ExampleJson; readonly appended: ExampleJson; readonly activity: ExampleJson; readonly diagnostic?: ExampleJson;
}
export const rejectedReview = {date: '2026-12-12', revision: 'bc7b4a02dbbe049edeb6130095e7aa615e5dc8a7'} as const;
export const scenarios: readonly RejectedScenario[] = [
  {
    "id": "queued",
    "title": "Queued current call: NOT_EXECUTED",
    "environment": "dev",
    "priorSequence": 3,
    "direct": {
      "call": {
        "response_format": 1,
        "response_block_count": 2,
        "assistant_message_id": "10000000-0000-4000-8000-00000000000e",
        "model_id": "us.anthropic.claude-sonnet-4-6",
        "stop_reason": "tool_use",
        "purpose": "investigation",
        "content_block_index": 1,
        "entity_type": "TOOL_CALL",
        "tool_use_id": "queued-table-2",
        "tool_name": "describe_table",
        "model_input": {
          "encoding": "json_text_v1",
          "json": "{\"table\":\"waf_events\"}"
        },
        "preparation": {
          "status": "approved"
        },
        "PK": "CONV#10000000-0000-4000-8000-000000000001",
        "SK": "EVT#2026-12-12T12:00:01.000Z#0000000003#10000000-0000-4000-8000-000000000579",
        "schema_version": 1,
        "conversation_id": "10000000-0000-4000-8000-000000000001",
        "event_id": "10000000-0000-4000-8000-000000000579",
        "event_sequence": 3,
        "turn_id": "10000000-0000-4000-8000-000000000002",
        "created_at": "2026-12-12T12:00:01.000Z",
        "attempt_id": "10000000-0000-4000-8000-000000000003"
      },
      "code": "NOT_EXECUTED"
    },
    "lease": {
      "conversationId": "10000000-0000-4000-8000-000000000001",
      "turnId": "10000000-0000-4000-8000-000000000002",
      "attemptId": "10000000-0000-4000-8000-000000000003",
      "version": 1,
      "expiresAt": 1797077400
    },
    "group": [
      {
        "response_format": 1,
        "response_block_count": 2,
        "assistant_message_id": "10000000-0000-4000-8000-00000000000e",
        "model_id": "us.anthropic.claude-sonnet-4-6",
        "stop_reason": "tool_use",
        "purpose": "investigation",
        "content_block_index": 0,
        "entity_type": "TOOL_CALL",
        "tool_use_id": "queued-docs-1",
        "tool_name": "describe_documents",
        "model_input": {
          "encoding": "json_text_v1",
          "json": "{}"
        },
        "preparation": {
          "status": "approved"
        },
        "PK": "CONV#10000000-0000-4000-8000-000000000001",
        "SK": "EVT#2026-12-12T12:00:01.000Z#0000000002#10000000-0000-4000-8000-000000000578",
        "schema_version": 1,
        "conversation_id": "10000000-0000-4000-8000-000000000001",
        "event_id": "10000000-0000-4000-8000-000000000578",
        "event_sequence": 2,
        "turn_id": "10000000-0000-4000-8000-000000000002",
        "created_at": "2026-12-12T12:00:01.000Z",
        "attempt_id": "10000000-0000-4000-8000-000000000003"
      },
      {
        "response_format": 1,
        "response_block_count": 2,
        "assistant_message_id": "10000000-0000-4000-8000-00000000000e",
        "model_id": "us.anthropic.claude-sonnet-4-6",
        "stop_reason": "tool_use",
        "purpose": "investigation",
        "content_block_index": 1,
        "entity_type": "TOOL_CALL",
        "tool_use_id": "queued-table-2",
        "tool_name": "describe_table",
        "model_input": {
          "encoding": "json_text_v1",
          "json": "{\"table\":\"waf_events\"}"
        },
        "preparation": {
          "status": "approved"
        },
        "PK": "CONV#10000000-0000-4000-8000-000000000001",
        "SK": "EVT#2026-12-12T12:00:01.000Z#0000000003#10000000-0000-4000-8000-000000000579",
        "schema_version": 1,
        "conversation_id": "10000000-0000-4000-8000-000000000001",
        "event_id": "10000000-0000-4000-8000-000000000579",
        "event_sequence": 3,
        "turn_id": "10000000-0000-4000-8000-000000000002",
        "created_at": "2026-12-12T12:00:01.000Z",
        "attempt_id": "10000000-0000-4000-8000-000000000003"
      }
    ],
    "output": {
      "ok": false,
      "error": {
        "code": "NOT_EXECUTED",
        "message": "This tool block was not executed. Use existing evidence or correct the approved input."
      }
    },
    "payload": {
      "entity_type": "TOOL_RESULT",
      "tool_use_id": "queued-table-2",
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
      "tool_use_id": "queued-table-2",
      "tool_name": "describe_table",
      "status": "error",
      "output": {
        "ok": false,
        "error": {
          "code": "NOT_EXECUTED",
          "message": "This tool block was not executed. Use existing evidence or correct the approved input."
        }
      },
      "PK": "CONV#10000000-0000-4000-8000-000000000001",
      "SK": "EVT#2026-12-12T12:00:04.000Z#0000000004#10000000-0000-4000-8000-000000000644",
      "schema_version": 1,
      "conversation_id": "10000000-0000-4000-8000-000000000001",
      "event_id": "10000000-0000-4000-8000-000000000644",
      "event_sequence": 4,
      "turn_id": "10000000-0000-4000-8000-000000000002",
      "created_at": "2026-12-12T12:00:04.000Z",
      "attempt_id": "10000000-0000-4000-8000-000000000003"
    },
    "activity": {
      "type": "activity",
      "stage": "tool_not_executed",
      "toolUseId": "queued-table-2",
      "toolName": "describe_table",
      "code": "NOT_EXECUTED",
      "message": "Tool call was not executed under the current turn policy."
    }
  },
  {
    "id": "invalid",
    "title": "Saved current rejection: INVALID_TOOL_INPUT",
    "environment": "dev",
    "priorSequence": 2,
    "direct": {
      "call": {
        "response_format": 1,
        "response_block_count": 1,
        "assistant_message_id": "10000000-0000-4000-8000-00000000000f",
        "model_id": "us.anthropic.claude-sonnet-4-6",
        "stop_reason": "tool_use",
        "purpose": "investigation",
        "content_block_index": 0,
        "entity_type": "TOOL_CALL",
        "tool_use_id": "invalid-table-1",
        "tool_name": "describe_table",
        "model_input": {
          "encoding": "json_text_v1",
          "json": "{\"table\":\"not_a_table\"}"
        },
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
        "PK": "CONV#10000000-0000-4000-8000-000000000001",
        "SK": "EVT#2026-12-12T12:00:01.000Z#0000000002#10000000-0000-4000-8000-0000000005dc",
        "schema_version": 1,
        "conversation_id": "10000000-0000-4000-8000-000000000001",
        "event_id": "10000000-0000-4000-8000-0000000005dc",
        "event_sequence": 2,
        "turn_id": "10000000-0000-4000-8000-000000000002",
        "created_at": "2026-12-12T12:00:01.000Z",
        "attempt_id": "10000000-0000-4000-8000-000000000003"
      },
      "code": "INVALID_TOOL_INPUT"
    },
    "lease": {
      "conversationId": "10000000-0000-4000-8000-000000000001",
      "turnId": "10000000-0000-4000-8000-000000000002",
      "attemptId": "10000000-0000-4000-8000-000000000003",
      "version": 1,
      "expiresAt": 1797077400
    },
    "group": [
      {
        "response_format": 1,
        "response_block_count": 1,
        "assistant_message_id": "10000000-0000-4000-8000-00000000000f",
        "model_id": "us.anthropic.claude-sonnet-4-6",
        "stop_reason": "tool_use",
        "purpose": "investigation",
        "content_block_index": 0,
        "entity_type": "TOOL_CALL",
        "tool_use_id": "invalid-table-1",
        "tool_name": "describe_table",
        "model_input": {
          "encoding": "json_text_v1",
          "json": "{\"table\":\"not_a_table\"}"
        },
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
        "PK": "CONV#10000000-0000-4000-8000-000000000001",
        "SK": "EVT#2026-12-12T12:00:01.000Z#0000000002#10000000-0000-4000-8000-0000000005dc",
        "schema_version": 1,
        "conversation_id": "10000000-0000-4000-8000-000000000001",
        "event_id": "10000000-0000-4000-8000-0000000005dc",
        "event_sequence": 2,
        "turn_id": "10000000-0000-4000-8000-000000000002",
        "created_at": "2026-12-12T12:00:01.000Z",
        "attempt_id": "10000000-0000-4000-8000-000000000003"
      }
    ],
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
      "tool_use_id": "invalid-table-1",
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
      "tool_use_id": "invalid-table-1",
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
      "PK": "CONV#10000000-0000-4000-8000-000000000001",
      "SK": "EVT#2026-12-12T12:00:04.000Z#0000000003#10000000-0000-4000-8000-000000000643",
      "schema_version": 1,
      "conversation_id": "10000000-0000-4000-8000-000000000001",
      "event_id": "10000000-0000-4000-8000-000000000643",
      "event_sequence": 3,
      "turn_id": "10000000-0000-4000-8000-000000000002",
      "created_at": "2026-12-12T12:00:04.000Z",
      "attempt_id": "10000000-0000-4000-8000-000000000003"
    },
    "activity": {
      "type": "activity",
      "stage": "tool_request_rejected",
      "toolUseId": "invalid-table-1",
      "toolName": "describe_table",
      "code": "INVALID_TOOL_INPUT",
      "message": "Tool request rejected before invocation."
    },
    "diagnostic": {
      "event": "dev_tool_input_rejected",
      "conversationId": "10000000-0000-4000-8000-000000000001",
      "turnId": "10000000-0000-4000-8000-000000000002",
      "attemptId": "10000000-0000-4000-8000-000000000003",
      "toolUseId": "invalid-table-1",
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
