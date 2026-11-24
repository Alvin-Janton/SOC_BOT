# Glue Normalization

This folder turns prepared application, WAF, VPC Flow and CloudTrail logs into consistent security-event records for SOC Bot. The deployed AWS Glue job writes source-specific Parquet tables; a local runner uses the same transformation logic to produce JSONL without Spark or AWS.

| Source | Input format | Athena table |
| --- | --- | --- |
| Application (`app`) | JSONL | `application_events` |
| WAF (`waf`) | JSONL | `waf_events` |
| VPC Flow (`vpc`) | Version-2, space-delimited `.log` | `vpc_flow_events` |
| CloudTrail (`cloudtrail`) | JSONL | `cloudtrail_events` |

Records are parsed, normalized and assigned source-specific severity. Valid records go to normalized output; rejected records go to quarantine with their source reference. Raw inputs are not changed, and severity is an analytical aid rather than proof of compromise.

## Source Map

| File or folder | Purpose |
| --- | --- |
| [job.py](job.py) | Deployed PySpark job and partition writes |
| [config.py](config.py), [routing.py](routing.py), [validation.py](validation.py) | Run settings, source selection and input validation |
| [transforms/](transforms/), [schemas/](schemas/) | Source-specific conversions and output fields |
| [severity.py](severity.py) | Severity rules and supporting evidence |
| [test/](test/) | Local runner, Parquet tools, fixtures and existing checks |

## Local Setup and Usage

Use Python 3.11+ and run commands from the repository root. The local runner needs only the standard library: no AWS credentials, Spark or package installation. Parquet comparison/inspection additionally require the dependencies shown below.

The bundled synthetic fixtures in `glue/test/fixtures/` cover App, WAF and VPC. For your own inputs, point `--input-dir` at a directory containing `sample_logs_app/`, `sample_logs_waf/`, `sample_logs_vpc/` and/or `sample_logs_cloudtrail/`. Use date-named files such as `2026-9-01.jsonl` (or `.log` for VPC) so rejected records have a quarantine date. CloudTrail inputs must be supplied separately.

### Local Tool Flags

| Tool | Flag | What it does |
| --- | --- | --- |
| Runner | `--input-dir` | Fixture root; defaults to `glue/test/` |
| Runner | `--input-prefix` | Select `raw/` (all present sources) or `raw/app/`, `raw/waf/`, `raw/vpc/`, `raw/cloudtrail/`; defaults to `raw/` |
| Runner | `--output-dir` | Destination root for normalized/quarantine JSONL; defaults to `glue/test/` |
| Comparison | `--parquet` | Required: one or more matching downloaded Parquet files |
| Comparison | `--expected` | Required: one or more local normalized JSONL files from one source |
| Inspection | `--files` | Required: one or more compatible local Parquet files to display |
| All three | `-h`, `--help` | Show usage without processing files |

Choose either an all-source run or a source-specific run below. Both write under the ignored `glue/test/output/` directory. A missing explicitly selected source fails rather than silently selecting another.

**Bash**

```bash
python3 glue/test/run_local.py --input-dir glue/test/fixtures --output-dir glue/test/output
python3 glue/test/run_local.py --input-dir glue/test/fixtures --input-prefix raw/waf/ --output-dir glue/test/output
```

**PowerShell**

```powershell
python glue/test/run_local.py --input-dir glue/test/fixtures --output-dir glue/test/output
python glue/test/run_local.py --input-dir glue/test/fixtures --input-prefix raw/waf/ --output-dir glue/test/output
```

Results appear in `output_<source>/` and `quarantine_<source>/` below the chosen output root, with counts printed in the terminal. For example, WAF produces `glue/test/output/output_waf/2026-9-01.jsonl`.

**Reruns replace selected output files.** Keep outputs separate from inputs and untracked. A failed run can leave partial output; local success does not verify Spark, S3 permissions, Glue rejection thresholds or deployed writes.

## Checks and Parquet Comparison

Install the optional Parquet dependencies in your chosen Python environment before using comparison or inspection. The existing normalization/parity suite can then be run with the command below.

To compare AWS output, first obtain Parquet from a separately authorized Glue run. Replace the example Parquet path and supply all matching files from the same source, raw records and date scope as the expected JSONL. The utility does not download files or contact AWS. Comparison currently supports App/WAF/VPC, not CloudTrail.

**Bash**

```bash
python3 -m pip install -r glue/test/requirements-test.txt
python3 -m unittest discover -s glue/test -p 'test_*.py'
python3 glue/test/compare_parquet.py --parquet artifacts/glue/waf/part-00000.parquet --expected glue/test/output/output_waf/2026-9-01.jsonl
python3 glue/test/parquet_analysis.py --files artifacts/glue/waf/part-00000.parquet
```

**PowerShell**

```powershell
python -m pip install -r glue/test/requirements-test.txt
python -m unittest discover -s glue/test -p 'test_*.py'
python glue/test/compare_parquet.py --parquet artifacts/glue/waf/part-00000.parquet --expected glue/test/output/output_waf/2026-9-01.jsonl
python glue/test/parquet_analysis.py --files artifacts/glue/waf/part-00000.parquet
```

Comparison reports whether persisted fields and duplicate counts match; inspection prints full rows. Keep downloads and printed evidence private, use small inputs for inspection, and retain partition directories if you need to check date placement. Passing local checks is not proof of deployed data parity or AWS permissions.

## Deployed Glue Job

Cloud processing requires an existing Data stack and authorized access to its `SOC-BOT-<ENV>-NORMALIZE-APP` job. Local setup does not deploy it. Configure that job's run arguments rather than running `job.py` as an ordinary local Python script.

The deployment supplies these defaults. Glue job flags use underscores, unlike the local runner's hyphenated flags.

| Job argument | What it does / deployed default |
| --- | --- |
| `--input_prefix` | `s3://<data-bucket>/raw/` for all supported sources, or an approved source root such as `raw/waf/` in the same bucket |
| `--output_prefix` | Shared `s3://<data-bucket>/normalized/` destination |
| `--quarantine_prefix` | Shared `s3://<data-bucket>/quarantine/` destination |
| `--mode` | `full` (default) processes input-backed dates; `incremental` selects explicit dates |
| `--dates` | Comma-separated UTC `YYYY-MM-DD` dates; required for incremental mode, omitted for full mode |
| `--schema_version` | Normalized schema version; currently only `1` |
| `--max_invalid_fraction` | Stop before writing if a selected source exceeds this rejected-record fraction; default `0.05` (5%) |

For an incremental WAF run, use these overrides in the existing job's run settings, replacing the example bucket and dates with the deployed bucket and intended UTC dates. Keep the configured output/quarantine roots in that same bucket:

```json
{
  "--input_prefix": "s3://example-data-bucket/raw/waf/",
  "--mode": "incremental",
  "--dates": "2026-09-01,2026-09-07"
}
```

**Cloud runs incur AWS charges and replace processed date partitions in normalized/quarantine output.** Full mode is not append-only, and incremental mode also replaces its selected input-backed partitions. All selected sources must pass validation before writing, but partition writes are not one transaction: a failed write can leave partial output. Review the failure and affected dates before rerunning. VPC/CloudTrail objects must fit the job's memory.

## Further Reading

The previous detailed guide is preserved unchanged in [README.temp](README.temp) for website authoring, including field/provenance rules, severity mappings and commit behavior. See [infrastructure](../infra/README.md) and [Lake Formation operations](../Docs/Operations.md#lake-formation-governance-and-operator-rollout) for separate cloud prerequisites.
