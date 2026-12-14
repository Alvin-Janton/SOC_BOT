/** Complete invented ASCII policy example; serialization is not repository-validator output. */
export const remainingInfrastructureExamples = {
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      {
        "Effect": "Allow",
        "Action": [
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ],
        "Resource": [
          "arn:aws:logs:us-east-1:111122223333:log-group:/aws/lambda/SOC-BOT-DEV-DOCS:*"
        ]
      }
    ]
  },
  "policyName": "SOC_BOT_DEV_DOCS_EXAMPLE",
  "serializedCharacters": 203,
  "limit": 6144,
  "illustrativeLine": "SOC_BOT_DEV_DOCS_EXAMPLE: 203/6144"
} as const;
