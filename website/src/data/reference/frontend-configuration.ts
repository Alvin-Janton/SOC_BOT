/** Complete inert configuration values copied by source inspection, not observed HTTP records. */
export const frontendConfigurationExamples = {
  "accessLogFormat": {
    "requestId": "$context.requestId",
    "extendedRequestId": "$context.extendedRequestId",
    "httpMethod": "$context.httpMethod",
    "resourcePath": "$context.resourcePath",
    "status": "$context.status",
    "responseLength": "$context.responseLength",
    "integrationLatency": "$context.integrationLatency"
  },
  "gatewayResponseHeaders": {
    "Cache-Control": "'no-store'",
    "X-Content-Type-Options": "'nosniff'"
  },
  "gatewayBody": {
    "message": "Request could not be authorized or processed."
  },
  "healthRequestTemplate": {
    "statusCode": 200
  },
  "healthResponseTemplate": {
    "status": "ok"
  },
  "errorCacheStatuses": [
    400,
    403,
    404,
    405,
    414,
    500,
    501,
    502,
    503,
    504
  ]
} as const;
