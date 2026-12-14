/** Inert, complete synthetic compiler examples, authored by source inspection; no runtime imports. */
export const queryCompilationExamples = {
  "event": {
    "input": {
      "value": {
        "operation": "query_events",
        "table": "waf_events",
        "start_time": "2026-09-11T23:30:00Z",
        "end_time": "2026-09-12T00:30:00Z",
        "fields": [
          "action",
          "path",
          "action"
        ],
        "filters": [
          {
            "field": "severity_id",
            "operator": "gte",
            "value": 3
          }
        ],
        "limit": 2
      },
      "database": "soc_bot_dev_security",
      "maxDays": 30
    },
    "output": {
      "operation": "query_events",
      "table": "waf_events",
      "columns": [
        {
          "name": "action",
          "type": "string"
        },
        {
          "name": "path",
          "type": "string"
        },
        {
          "name": "event_uid",
          "type": "string"
        },
        {
          "name": "event_time",
          "type": "timestamp"
        },
        {
          "name": "source_type",
          "type": "string"
        },
        {
          "name": "source_s3_key",
          "type": "string"
        },
        {
          "name": "source_record_ref",
          "type": "string"
        }
      ],
      "limit": 2,
      "sql": "SELECT \"action\", \"path\", \"event_uid\", \"event_time\", \"source_type\", \"source_s3_key\", \"source_record_ref\" FROM \"soc_bot_dev_security\".\"waf_events\" WHERE ((\"year\" = '2026' AND \"month\" = '09' AND \"day\" = '11') OR (\"year\" = '2026' AND \"month\" = '09' AND \"day\" = '12')) AND \"event_time\" >= TIMESTAMP '2026-09-11 23:30:00.000' AND \"event_time\" < TIMESTAMP '2026-09-12 00:30:00.000' AND \"severity_id\" >= 3 ORDER BY \"event_time\" ASC NULLS LAST, \"event_uid\" ASC, \"source_s3_key\" ASC, \"source_record_ref\" ASC LIMIT 3"
    }
  },
  "aggregate": {
    "input": {
      "value": {
        "operation": "aggregate_events",
        "table": "vpc_flow_events",
        "start_time": "2026-09-11T23:30:00Z",
        "end_time": "2026-09-12T00:30:00Z",
        "filters": [
          {
            "field": "bytes",
            "operator": "gte",
            "value": "9007199254740993"
          }
        ],
        "limit": 3,
        "group_by": [
          "action",
          "dstport"
        ],
        "metrics": [
          {
            "function": "count"
          },
          {
            "function": "sum",
            "field": "bytes"
          }
        ]
      },
      "database": "soc_bot_dev_security",
      "maxDays": 30
    },
    "output": {
      "operation": "aggregate_events",
      "table": "vpc_flow_events",
      "columns": [
        {
          "name": "action",
          "type": "string"
        },
        {
          "name": "dstport",
          "type": "int"
        },
        {
          "name": "count_rows",
          "type": "bigint"
        },
        {
          "name": "sum_bytes",
          "type": "bigint"
        }
      ],
      "limit": 3,
      "sql": "SELECT \"action\", \"dstport\", COUNT(*) AS \"count_rows\", SUM(\"bytes\") AS \"sum_bytes\" FROM \"soc_bot_dev_security\".\"vpc_flow_events\" WHERE ((\"year\" = '2026' AND \"month\" = '09' AND \"day\" = '11') OR (\"year\" = '2026' AND \"month\" = '09' AND \"day\" = '12')) AND \"event_time\" >= TIMESTAMP '2026-09-11 23:30:00.000' AND \"event_time\" < TIMESTAMP '2026-09-12 00:30:00.000' AND \"bytes\" >= 9007199254740993 GROUP BY \"action\", \"dstport\" ORDER BY \"count_rows\" DESC NULLS LAST, \"action\" ASC NULLS LAST, \"dstport\" ASC NULLS LAST LIMIT 4"
    }
  },
  "filters": {
    "input": {
      "table": "application_events",
      "value": [
        {
          "field": "status_code",
          "operator": "gte",
          "value": 400
        },
        {
          "field": "actor",
          "operator": "eq",
          "value": "O'Reilly"
        },
        {
          "field": "src_ip",
          "operator": "in",
          "value": [
            "192.0.2.10",
            "192.0.2.20"
          ]
        },
        {
          "field": "dst_ip",
          "operator": "is_null"
        },
        {
          "field": "path",
          "operator": "contains",
          "value": "%_cart"
        },
        {
          "field": "path",
          "operator": "starts_with",
          "value": "/cart/"
        },
        {
          "field": "event_time",
          "operator": "gte",
          "value": "2026-09-11T23:30:00.1Z"
        },
        {
          "field": "response_bytes",
          "operator": "eq",
          "value": "9007199254740993"
        }
      ]
    },
    "output": [
      "\"status_code\" >= 400",
      "\"actor\" = 'O''Reilly'",
      "\"src_ip\" IN ('192.0.2.10', '192.0.2.20')",
      "\"dst_ip\" IS NULL",
      "strpos(\"path\", '%_cart') > 0",
      "starts_with(\"path\", '/cart/')",
      "\"event_time\" >= TIMESTAMP '2026-09-11 23:30:00.100'",
      "\"response_bytes\" = 9007199254740993"
    ]
  },
  "time": {
    "input": {
      "request": {
        "start_time": "2026-09-11T23:30:00Z",
        "end_time": "2026-09-12T00:30:00Z"
      },
      "maxDays": 30
    },
    "output": [
      "((\"year\" = '2026' AND \"month\" = '09' AND \"day\" = '11') OR (\"year\" = '2026' AND \"month\" = '09' AND \"day\" = '12'))",
      "\"event_time\" >= TIMESTAMP '2026-09-11 23:30:00.000'",
      "\"event_time\" < TIMESTAMP '2026-09-12 00:30:00.000'"
    ]
  },
  "midnight": {
    "input": {
      "request": {
        "start_time": "2026-09-11T23:30:00Z",
        "end_time": "2026-09-12T00:00:00Z"
      },
      "maxDays": 30
    },
    "output": [
      "((\"year\" = '2026' AND \"month\" = '09' AND \"day\" = '11'))",
      "\"event_time\" >= TIMESTAMP '2026-09-11 23:30:00.000'",
      "\"event_time\" < TIMESTAMP '2026-09-12 00:00:00.000'"
    ]
  },
  "rejections": [
    {
      "input": {
        "table": "application_events",
        "value": [
          {
            "field": "path",
            "operator": "gt",
            "value": "/cart/"
          }
        ]
      },
      "error": {
        "name": "ContractError",
        "message": "Ordered comparisons require numeric or timestamp columns.",
        "hint": {
          "path": [
            "filters",
            0,
            "operator"
          ],
          "code": "OPERATOR_TYPE"
        }
      }
    },
    {
      "input": {
        "table": "application_events",
        "value": [
          {
            "field": "dst_ip",
            "operator": "is_null",
            "value": null
          }
        ]
      },
      "error": {
        "name": "ContractError",
        "message": "Null operators do not accept a value.",
        "hint": {
          "path": [
            "filters",
            0,
            "value"
          ],
          "code": "NULL_VALUE"
        }
      }
    },
    {
      "input": {
        "table": "application_events",
        "value": [
          {
            "field": "status_code",
            "operator": "eq",
            "value": "403"
          }
        ]
      },
      "error": {
        "name": "ContractError",
        "message": "Expected an in-range integer.",
        "hint": {
          "path": [
            "filters",
            0,
            "value"
          ],
          "code": "INTEGER"
        }
      }
    },
    {
      "input": {
        "table": "application_events",
        "value": [
          {
            "field": "event_time",
            "operator": "eq",
            "value": "2026-02-30T00:00:00Z"
          }
        ]
      },
      "error": {
        "name": "ContractError",
        "message": "Invalid UTC timestamp.",
        "hint": {
          "path": [
            "filters",
            0,
            "value"
          ],
          "code": "TIME_FORMAT"
        }
      }
    }
  ]
} as const;
