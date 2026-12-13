/** Complete inert examples authored from source, with invented asset keys/account; no CDK imports. */
export const glueAiExamples = {
  "assetResolution": {
    "scriptLocation": "s3://soc-bot-dev-glue-files-111122223333-us-east-1/glue/docs-synthetic-script.py",
    "libraryLocation": "s3://soc-bot-dev-glue-files-111122223333-us-east-1/glue/docs-synthetic-library.zip"
  },
  "partitionParameters": {
    "classification": "parquet",
    "projection.enabled": "true",
    "projection.year.type": "integer",
    "projection.year.range": "2026,2036",
    "projection.month.type": "integer",
    "projection.month.range": "1,12",
    "projection.month.digits": "2",
    "projection.day.type": "integer",
    "projection.day.range": "1,31",
    "projection.day.digits": "2",
    "storage.location.template": "s3://soc-bot-dev-data-111122223333-us-east-1/normalized/vpc/year=${year}/month=${month}/day=${day}/"
  },
  "partitionPath": "s3://soc-bot-dev-data-111122223333-us-east-1/normalized/vpc/year=2026/month=09/day=11/",
  "defaultArguments": {
    "--job-language": "python",
    "--conf": "spark.hadoop.fs.s3.useDirectoryHeaderAsFolderObject=true --conf spark.hadoop.fs.s3.folderObject.autoAction.disabled=true",
    "--extra-py-files": "s3://soc-bot-dev-glue-files-111122223333-us-east-1/glue/docs-synthetic-library.zip",
    "--input_prefix": "s3://soc-bot-dev-data-111122223333-us-east-1/raw/",
    "--output_prefix": "s3://soc-bot-dev-data-111122223333-us-east-1/normalized/",
    "--quarantine_prefix": "s3://soc-bot-dev-data-111122223333-us-east-1/quarantine/",
    "--mode": "full",
    "--schema_version": "1",
    "--max_invalid_fraction": "0.05",
    "--custom-logGroup-prefix": "/aws-glue/SOC-BOT-DEV-NORMALIZE-APP",
    "--enable-job-insights": "false",
    "--job-bookmark-option": "job-bookmark-disable"
  }
} as const;
