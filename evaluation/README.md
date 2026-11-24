# Local Investigation Evaluator

This Python package checks SOC Bot's investigation answers against four reviewed cases: benign application traffic, a blocked application request, mixed WAF activity and CloudTrail activity. It is a local operator tool, not part of the deployed application or an automatic CI score gate.

## How It Works

1. Check an existing application session against the configured dev CloudFront address.
2. Send each selected case question as one fresh chat request; never send its answer key to SOC Bot.
3. Verify conversation ownership, then read saved execution evidence from DynamoDB and check it against the streamed answer.
4. Give a separate Bedrock judge the reviewed key, public answer and validated tool evidence, then save a private JSON result and HTML report.

Cases run sequentially. Private response records are validated locally and excluded from reports and judge input. Scores describe this fixed baseline, not general detection accuracy or production readiness.

| File | Purpose |
| --- | --- |
| [run.py](run.py) | CLI, case validation and sequential evaluation workflow |
| [api.py](api.py) | Session check and authenticated streaming chat |
| [evidence.py](evidence.py) | Ownership checks, saved evidence and answer consistency |
| [private_records.py](private_records.py) | Private-record validation and safe projection used by the evidence reader |
| [judge.py](judge.py) / [judge_prompt.txt](judge_prompt.txt) | Independent judging, strict result validation and score totals |
| [report.py](report.py) / [common.py](common.py) | Private reports and shared validation/error helpers |

## Setup

Use Python 3.11+ in a virtual environment and run commands from the repository root. The only added dependency is the AWS SDK.

**Bash**

```bash
python3 -m pip install -r evaluation/requirements.txt
python3 -B -m evaluation.run --help
```

**PowerShell**

```powershell
python -m pip install -r evaluation/requirements.txt
python -B -m evaluation.run --help
```

Before a live run, you need:

- A deployed **dev** CloudFront address, an enabled email/password account and a private session file created with the [manual client](../scripts/README.md#setup). Your connection must pass dev's IP allowlist.
- A separately authorized AWS identity with `dynamodb:GetItem` and `dynamodb:Query` on only `SOC-BOT-DEV-CHAT-HISTORY` in `us-east-1`, plus `bedrock:InvokeModel` for the approved judge profile and its required model resources. Do not use deployment roles. The evaluator needs no S3, Athena or CloudWatch permissions.
- Confirmation that the CloudFront address and chat table belong to the same dev environment, that deployed records match the reviewed cases, and that the app and judge costs are approved. The CLI does not discover or prove that mapping.

The application session and AWS identity are separate: one signs into SOC Bot; the other reads audit evidence and runs the judge. AWS credentials are not sent to the app. Keep session files outside Git and synchronized folders in an access-restricted directory; never put passwords or AWS keys in commands.

## Flags

| Flag | What it does |
| --- | --- |
| `-h`, `--help` | Show options without loading sessions, resolving credentials or making requests |
| `--base-url` | Required generated HTTPS dev CloudFront address, without an API path or custom domain |
| `--session-file` | Required existing, unexpired session file for that address; the evaluator reads but never updates it |
| `--chat-table` | Required; accepts only `SOC-BOT-DEV-CHAT-HISTORY` |
| `--cases` | Reviewed version-1 case file; default `evaluation/cases.json` |
| `--case-ids` | One or more distinct known IDs; default all cases, processed in file order |
| `--region` | `us-east-1` only |
| `--profile` | Existing evaluator SDK profile; omit to use normal SDK default credentials |
| `--judge-model` | Judge model/profile; default `us.anthropic.claude-sonnet-4-6`. Review permissions and capabilities before overriding; no fallback model |
| `--output-dir` | Default `artifacts/evaluation`; repo-local overrides must stay under `artifacts/`. Private external directories are allowed |

## Run an Evaluation

**These examples make live, paid requests.** Replace the sample address/profile and use the private directory prepared above. Passwords are prompted privately. Start with the benign case; review transport, ownership and report consistency before selecting more cases.

**Bash**

```bash
base='https://dexample.cloudfront.net'
session="$HOME/.local/state/soc-bot/.soc-bot-chat-session.json"
read -r -p 'Account email: ' email
python3 scripts/api_client.py --action login --base-url "$base" --session-file "$session" --email "$email"
python3 -m evaluation.run --base-url "$base" --session-file "$session" --chat-table SOC-BOT-DEV-CHAT-HISTORY --profile soc-bot-evaluator --case-ids app-benign-001
```

**PowerShell**

```powershell
$base = 'https://dexample.cloudfront.net'
$session = Join-Path $env:LOCALAPPDATA 'SOC_BOT\ManualChat\.soc-bot-chat-session.json'
$email = Read-Host 'Account email'
python scripts/api_client.py --action login --base-url $base --session-file $session --email $email
python -m evaluation.run --base-url $base --session-file $session --chat-table SOC-BOT-DEV-CHAT-HISTORY --profile soc-bot-evaluator --case-ids app-benign-001
```

The case IDs are `app-benign-001`, `app-blocked-001`, `waf-mixed-001` and `cloudtrail-mixed-001`. To run all four, omit `--case-ids app-benign-001`; to select a subset, replace it with the desired space-separated IDs. Each invocation starts new conversations rather than resuming an earlier run.

The evaluator pins the existing session for the run: it does not sign in, renew, adopt replacement cookies or sign out. Use the manual client's explicit logout when finished. Session/admission, ownership, interruption and artifact failures halt later submissions; ordinary case-local failures allow later cases to proceed. There is no automatic chat replay or whole-case retry, though SDK calls have bounded retries. **An uncertain request may still have run: do not blindly resend. Ctrl+C does not cancel remote app or judge work.**

## Read the Results

Each run creates a timestamp-and-UUID directory under the output root:

| File | Contents |
| --- | --- |
| `results.json` | Authoritative run status, answers, selected evidence, validated judgments and diagnostics |
| `report.html` | Self-contained, escaped report to open manually; no JavaScript or external resources |

The judge scores four dimensions from 0 to 2: detection/false positives, evidence/outcomes, retrieved guidance, and accuracy/grounding/usefulness/uncertainty. Python sums applicable dimensions: maximum 8, or 6 for the benign case where guidance is N/A. There is no pass threshold. Review serious discrepancies and individual criteria, not just totals; model judging needs human calibration.

Failed, truncated, incomplete, replayed or invalidly judged cases remain unscored and are excluded from scored aggregates. Exit `0` means all selected cases were fully scored, not that they scored well; `1` means an execution/error or incomplete outcome, `2` invalid configuration, and `130` interruption.

**Reports contain private answer keys and security evidence; rejected judgments are unvalidated diagnostic output, not findings.** Protect output-directory access and retention. Never commit or publish reports/session files, or copy evaluator truth into application prompts, playbooks or deployment assets. Ignoring files in Git does not protect their contents.

Report replacement is atomic per file, not across the pair: HTML may lag JSON after a write failure, and either may predate a later failed save. Heed terminal errors and saved stage states rather than rerunning paid requests to repair report output. A local revision or completed run does not prove deployed-data parity, judge calibration or a fresh reviewed baseline.

## Further Reading

The previous detailed guide is preserved unchanged in [README.temp](README.temp) for website authoring: permissions, transport/evidence limits, scoring contracts, compatibility and failure diagnostics. It is retained source material, not automatically approved public site content.

See the [case reference](Case-Reference.md) for historical scope/parity notes and [architecture](../Docs/Architecture.md) for runtime isolation. `--help` is an offline check; a valid evaluation command is not. This documentation revision does not run a paid baseline or validate a deployment.
