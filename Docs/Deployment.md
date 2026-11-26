# First Deployment

Deploy SOC Bot into a reviewed **dedicated project account** in `us-east-1`. This is an operator runbook, not local setup or a script to paste and run end to end. Examples deploy **dev first**; demo requires a separate decision. Every AWS command below is live, some create/change resources or incur charges. Stop on any error and complete each checkpoint before continuing.

## Deployment Order

| Stage | Owner | Ready when |
| --- | --- | --- |
| Account/model access and CDK bootstrap | Administrator | Intended account/Region, model access and standard bootstrap confirmed |
| `CicdFoundationStack` | Administrator | Deployment/execution roles, boundaries, Glue asset buckets and shared API logging exist |
| Lake Formation and GitHub prerequisites | Administrators | Execution-role lake authority, service-linked role, OIDC trust and environment configuration verified |
| Data -> AI -> Frontend | Matching workflow or authorized operator | All three stacks complete; then publish frontend assets |
| Raw data -> Glue, and playbook corpus | Authorized data/corpus operator | Intended normalized partitions and complete indexed corpus verified |
| Authentication and bounded smoke checks | Operator | Account access, query/retrieval and public answer work through CloudFront |

Local Vite is disconnected. Neither CDK deployment nor frontend publication uploads raw datasets, runs Glue, publishes playbooks or creates a confirmed application user.

## 1. Prepare the Account and Local Tools

Use Node.js 22, Git and AWS CLI v2. Start at the repository root with an existing authorized administrator profile, preferably temporary/SSO credentials, not root credentials or keys in source. Local package installation/builds are separate from later live commands.

**Bash**

```bash
admin='soc-bot-admin'
account='123456789012'
region='us-east-1'
clientCidr='REPLACE_WITH_YOUR_PUBLIC_IPV4/32'
export CDK_DEFAULT_ACCOUNT="$account"
export CDK_DEFAULT_REGION="$region"
```

**PowerShell**

```powershell
$admin = 'soc-bot-admin'
$account = '123456789012'
$region = 'us-east-1'
$clientCidr = 'REPLACE_WITH_YOUR_PUBLIC_IPV4/32'
$env:CDK_DEFAULT_ACCOUNT = $account
$env:CDK_DEFAULT_REGION = $region
```

**Both shells**

```sh
aws sts get-caller-identity --profile "$admin" --region "$region" --no-cli-pager
npm ci
npm run lint
npm run build
npm run frontend:build
npm test
```

Replace the example account/profile/CIDR. Confirm the caller's Account **exactly matches the reviewed target** before provisioning. Authenticate the chosen profile through its normal process first, if needed. Avoid conflicting exported AWS credentials. Keep this terminal's non-secret variables for later examples; repeat identity verification when changing profiles/accounts.

Before provisioning, review:

- Existing `CDKToolkit`, project stacks, retained buckets/tables/pools/logs/secrets, the GitHub OIDC provider and Regional API Gateway account logging ownership. A new checkout is not an empty AWS account. Do not delete or adopt conflicting resources blindly.
- The foundation [trust policy](../infra/lib/stacks/cicd-foundation/cicd-foundation-stack.ts) pins `repo:Alvin-Janton@197115837/SOC_BOT@1385867681:environment:dev` and the corresponding `demo` subject, with audience `sts.amazonaws.com`. A fork/renamed/transferred repository or different subject format needs a reviewed source/trust change first, never a wildcard workaround. See [GitHub's OIDC reference](https://docs.github.com/en/actions/reference/security/oidc).
- The shared source [model selection](../infra/lib/stacks/cicd-foundation/policy-statements.ts) is `us.anthropic.claude-sonnet-4-6` from `us-east-1`. An administrator must complete applicable Anthropic first-use/Marketplace requirements and verify model/profile availability, quotas and cross-Region IAM/SCP access. Do not grant subscription administration to runtime roles or assume a successful stack proves inference access. See [Bedrock access](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html).
- Project budgets/alerts and service quotas. The target is at most $100/month, not an enforced hard spending cap. Cognito uses its default email service; review delivery limits and signup/abuse requirements before broader access. Initial dev Google activation stays **false**.

## 2. Bootstrap and Deploy the Shared Foundation

First synthesize the **whole app** with the reviewed account and real dev allowlist. This still requires dev context even if later targeting only foundation or demo.

**Both shells**

```sh
npm run synth --workspace @soc-bot/infra -- --lookups=false --profile "$admin" -c "devFrontendAllowedClientCidr=$clientCidr" -c devGoogleLoginEnabled=false
node infra/scripts/validate-policies.cjs
```

Inspect `infra/cdk.out/` and the foundation IAM/shared-resource changes. Synthesis is not deployment; `--lookups=false` is not network isolation. Do not add the policy checker's live `--analyzer` mode as an implicit local check.

For a **new, administrator-approved bootstrap only**, use the standard `CDKToolkit`/default qualifier. Existing app policies reference `cdk-hnb659fds-assets-<account>-us-east-1`; custom qualifiers/buckets require source review. Do not rebootstrap over a customized existing installation. Modern bootstrap defaults to a highly privileged CloudFormation execution policy; review its trust/policies rather than silently broadening them. See [AWS bootstrap options](https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-bootstrap.html).

**Run these as separate checkpoints:** bootstrap must complete successfully before foundation deployment; inspect the resulting stack before continuing. The code blocks list commands, not an unconditional failure-recovery script.

**Both shells**

```sh
node node_modules/aws-cdk/bin/cdk bootstrap "aws://$account/$region" --app infra/cdk.out --profile "$admin"
node node_modules/aws-cdk/bin/cdk deploy CicdFoundationStack --app infra/cdk.out --exclusively --require-approval broadening --profile "$admin"
aws cloudformation describe-stacks --stack-name SOC-BOT-CICD-FOUNDATION --query 'Stacks[0].Outputs' --profile "$admin" --region "$region" --no-cli-pager
```

Run bootstrap and foundation deployment as separate checkpoints, not as an unconditional sequence after a failure. The foundation is shared: it creates **both environments'** roles/boundaries/Glue asset buckets, but does not deploy either environment's application.

**Checkpoint:** confirm stack completion, `DevDeployRoleArn`/`DemoDeployRoleArn`, matching CloudFormation execution-role outputs, the two retained Glue asset buckets, and sole ownership of the shared API Gateway logging setting. If an OIDC provider or shared setting already belongs elsewhere, stop for reconciliation; the construct does not automatically import it. Application workflows never deploy this stack.

## 3. Establish Lake Formation Authority

The application expects `AWSServiceRoleForLakeFormationDataAccess` to exist; its deployment role cannot create it. Check using the administrator identity:

**Both shells**

```sh
aws iam get-role --role-name AWSServiceRoleForLakeFormationDataAccess --profile "$admin" --no-cli-pager
```

Only if confirmed absent (`NoSuchEntity`), an authorized administrator can create it with `aws iam create-service-linked-role --aws-service-name lakeformation.amazonaws.com --profile <admin-profile>`. An access denial is not absence. Do not manually register a dummy/project location merely to create the role; Data must own its exact normalized registration. See [Lake Formation service-linked roles](https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html).

Next, in Lake Formation in `us-east-1`:

1. Have an authorized administrator review the matching `SOC_BOT_DEV_CFN_EXEC` role's actual catalog-creation, registration and grant/revoke authority. IAM policies alone are insufficient.
2. For this dedicated project account, an explicitly approved provisioning option is adding that **execution role**, not the deploy/runtime role, to Lake Formation data lake administrators. Preserve existing administrators/settings; confirm database-creation authority too. Add demo's execution role only if that environment is approved. This is broad trusted provisioning authority, not least-privilege runtime access. If a narrower grants model is required, establish/review it before deployment; do not guess grantable permissions for nonexistent resources or overwrite all DataLakeSettings.
3. Inspect overlapping normalized/bucket-root registrations and existing project database/table grants. Resolve previous ownership and any manual grants on CloudFormation-owned principal/resource pairs.
4. Follow [the complete scoped preflight](Operations.md#lake-formation-governance-and-operator-rollout). Do not change account-wide default permissions or unrelated workloads as a shortcut.

Data creates the database/four tables before registering only `normalized/` with hybrid mode disabled. AI then grants its query role database DESCRIBE and SELECT/DESCRIBE on the four named tables. This ordering does not automatically supply missing Lake Formation authority. See [AWS setup](https://docs.aws.amazon.com/lake-formation/latest/dg/initial-lf-config.html) and [grant prerequisites](https://docs.aws.amazon.com/lake-formation/latest/dg/required-permissions-for-grant.html).

## 4. Configure GitHub Environments

Complete these settings before enabling any application deployment workflow:

| Setting | Dev | Demo |
| --- | --- | --- |
| GitHub Environment / permitted branch | `dev` / `dev` | `demo` / `main` |
| Environment variable `AWS_ROLE_ARN` | Foundation's `DevDeployRoleArn` | Foundation's `DemoDeployRoleArn` |
| `DEV_FRONTEND_ALLOWED_CLIENT_CIDR` | Intended public IPv4 `/32` | Not used; demo synthesis supplies reserved dev context |
| `DEV_GOOGLE_LOGIN_ENABLED` | `false` for first deployment | Not used; Google stays disabled |

Protect the environments/branches and review required approvals. OIDC trust binds the environment subject, so branch restrictions must be configured in GitHub as well. Do not add long-lived AWS keys. The role variables must name `SOC_BOT_DEV_DEPLOY` or `SOC_BOT_DEMO_DEPLOY`, never bootstrap or execution roles. See [GitHub AWS OIDC guidance](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws).

The existing optional [dev identity smoke workflow](../.github/workflows/oidc-dev-smoke-test.yml) can be manually dispatched on `dev` after separate authorization; it assumes the role with an identity-only session policy. It proves identity assumption, not resource or Lake Formation permissions. The resource-policy smoke workflow is different and creates temporary resources; it is not a required first-deployment shortcut.

## 5. Deploy Data, AI and Frontend, Then Publish

### Preferred Workflow Path

When enabled, [dev](../.github/workflows/deploy-dev.yml) runs on a reviewed push to `dev`; [demo](../.github/workflows/deploy-demo.yml) runs on a reviewed push to `main`. These files have **no workflow_dispatch trigger**. Use a separately approved push or appropriate existing-run rerun for the reviewed revision, not an assumed Run workflow button. Do not re-enable workflows or push as part of documentation work.

The workflow installs/checks/builds, synthesizes before OIDC, then deploys only the matching three stacks from `infra/cdk.out` with the matching execution role and `--exclusively`. It publishes the frontend only after stack deployment succeeds. It does not bootstrap, update foundation, prepare lake authority, upload datasets/corpus or run Glue.

### Manual Alternative While Workflows Are Disabled

Use only an independently authorized operator profile with asset-upload, CloudFormation and exact execution-role PassRole permissions. The GitHub deploy role trusts OIDC; it is not a human profile to assume. Rebuild/resynthesize from the same reviewed revision if anything changed since step 2. Do not let a concurrent workflow operate on the same stacks.

**Bash**

```bash
executionRole="arn:aws:iam::${account}:role/SOC_BOT_DEV_CFN_EXEC"
```

**PowerShell**

```powershell
$executionRole = "arn:aws:iam::${account}:role/SOC_BOT_DEV_CFN_EXEC"
```

**Both shells**

```sh
node node_modules/aws-cdk/bin/cdk deploy devDataStack devAiStack devFrontendStack --app infra/cdk.out --role-arn "$executionRole" --exclusively --require-approval broadening --profile "$admin"
```

CDK orders the dependencies **Data -> AI -> Frontend**; `--exclusively` deliberately excludes the administrator foundation. Do not use `--all`, skip required foundation updates or use bootstrap privileges to mask an application execution-role denial.

**Checkpoint:** confirm all three stacks actually completed. Inspect the query role's five Lake Formation grants. Apply only the environment-scoped `IAMAllowedPrincipals` cleanup described in [Operations](Operations.md#lake-formation-governance-and-operator-rollout), preserving other grants, before trusting data isolation.

For a successful **manual** deployment, separately publish the already built frontend from the same revision. Use a clean profile-based AWS environment; remove conflicting static/web-identity/container credentials first. The publisher uses environment credential resolution, not a `--profile` argument.

**Bash**

```bash
AWS_PROFILE="$admin" AWS_REGION="$region" DEPLOYMENT_ENVIRONMENT=dev EXPECTED_ACCOUNT_ID="$account" node frontend/scripts/publish.mjs
```

**PowerShell**

```powershell
$env:AWS_PROFILE = $admin
$env:AWS_REGION = $region
$env:DEPLOYMENT_ENVIRONMENT = 'dev'
$env:EXPECTED_ACCOUNT_ID = $account
node frontend/scripts/publish.mjs
```

**Both shells**

```sh
aws cloudformation describe-stacks --stack-name SOC-BOT-DEV-FRONTEND --query 'Stacks[0].Outputs' --profile "$admin" --region "$region" --no-cli-pager
```

Skip this manual publication if the workflow already completed it. The [publisher](../frontend/scripts/publish.mjs) validates exact stack/account/bucket outputs, uploads assets before eight HTML entries, retains old hashes and submits an invalidation without waiting. Inspect completion separately before browser checks. Partial publication is not transactional; do not delete assets to force recovery.

For an approved demo deployment, select `demoDataStack demoAiStack demoFrontendStack`, `SOC_BOT_DEMO_CFN_EXEC`, publisher environment `demo`, and `SOC-BOT-DEMO-FRONTEND` outputs together. It has no dev viewer allowlist/Google flow and retains designated stateful resources. Deploying demo is not permission to expose it publicly.

## 6. Prepare Evidence and Playbooks

Keep investigation traffic stopped until the intended data/corpus is ready. Use an authorized data/corpus operator profile; the examples reuse `$admin` only if that administrator is explicitly authorized. Never bulk-upload the repository or private evaluator material.

The Data bucket name is `soc-bot-dev-data-<account>-us-east-1`; confirm its physical ID in the Data stack resources before using it.

| Approved raw prefix | Prepared format |
| --- | --- |
| `raw/app/`, `raw/waf/`, `raw/cloudtrail/` | Reviewed daily JSONL files |
| `raw/vpc/` | Reviewed daily version-2 VPC text `.log` files |

Preserve reviewed object names/provenance, using dated `YYYY-MM-DD.jsonl` / `.log` names for quarantine fallback. Native CloudTrail `Records` exports or compressed service deliveries are not a substitute for the prepared JSONL contract. Use approved synthetic data, not secrets or hidden answer keys.

For one reviewed WAF input, replace the local file path with its actual dated filename:

**Bash**

```bash
dataBucket="soc-bot-dev-data-${account}-us-east-1"
rawFile='/absolute/private/input/2026-09-01.jsonl'
```

**PowerShell**

```powershell
$dataBucket = "soc-bot-dev-data-${account}-us-east-1"
$rawFile = 'C:/private/input/2026-09-01.jsonl'
```

**Both shells**

```sh
aws s3 cp "$rawFile" "s3://$dataBucket/raw/waf/" --profile "$admin" --region "$region" --no-cli-pager
```

Repeat only for the approved files/source prefixes, not an entire local evidence folder. The local [Glue runner](../glue/README.md) creates JSONL, not the cloud Parquet dataset.

### Normalize with the Existing Glue Job

For the first run, review the deployed default arguments and all present raw inputs. The command below uses **full** mode: it processes supported input-backed dates, skips absent source roots and **replaces** their normalized/quarantine partitions. It is not append-only or a safe generic rerun. The job has two G.1X workers, no retries and a 30-minute ceiling. See [Glue arguments and write warnings](../glue/README.md#deployed-glue-job) for narrower incremental runs.

**Both shells**

```sh
aws glue start-job-run --job-name SOC-BOT-DEV-NORMALIZE-APP --query JobRunId --output text --profile "$admin" --region "$region" --no-cli-pager
```

Record that returned run ID. Do not repeat StartJobRun on an uncertain response. Check that **same** run with `aws glue get-job-run --job-name SOC-BOT-DEV-NORMALIZE-APP --run-id <returned-run-id> --profile <operator-profile> --region us-east-1 --no-cli-pager` or the console; require SUCCEEDED and inspect intended partitions/rejection counts before continuing. A failure can leave partial writes. All selected sources validate before writes, but the batch is not transactional. Catalog partition projection is configured by CDK; no crawler or MSCK repair is required for this layout. See [AWS start](https://docs.aws.amazon.com/cli/latest/reference/glue/start-job-run.html) and [status](https://docs.aws.amazon.com/cli/latest/reference/glue/get-job-run.html) commands.

### Publish the Complete Playbook Corpus

Run `npm run playbooks:validate -- --index playbooks/index.json` against the exact intended revisions. Upload **only** `playbooks/index.json` and every `documents[].s3_key` file listed in that index to matching keys in the same data bucket. The current five files are:

- `playbooks/IRP-SuspiciousNetworkActivity.md`
- `playbooks/IAMAnomolousBehavior-Impact.md`
- `playbooks/IRP-WebApplicationAttacks.md`
- `playbooks/IRP-CredCompromise.md`
- `playbooks/IRP-DataAccess.md`

Use `aws s3 cp <reviewed-local-file> s3://<data-bucket>/<matching-index-key> --profile <operator-profile> --region us-east-1 --no-cli-pager` for each exact file, preserving bytes/line endings. Publish the matching index only after document uploads succeed, while traffic remains stopped. Re-read the validated index if its allowlist changes; do not use an unreviewed recursive sync or upload previews. See [AWS copy syntax](https://docs.aws.amazon.com/cli/latest/reference/s3/cp.html).

There is no atomic multi-object publication, version pinning or content-hash verification; matching headings do not prove matching text. Preserve attribution/licenses and follow [corpus maintenance](Operations.md#playbook-corpus-maintenance).

## 7. Validate Through CloudFront

Use `CloudFrontHostname` / `HealthUrl` / `ChatUrl` from the exact Frontend outputs. Do not use an S3 object URL or direct API address as a replacement.

1. Check the published routes and health response after deployment/invalidation settles. A health response alone proves neither authentication nor data readiness.
2. From an allowlisted dev connection, create/confirm a designated password account through the UI (or use an existing confirmed enabled account); verify real email delivery and session restoration. Registration is not automatic deployment work.
3. With separate approval for paid smoke checks, ask one bounded question for known normalized data and one requiring an indexed playbook. Verify actual evidence/guidance and saved history, not merely a returned answer. Model/tool success does not prove data parity or full security correctness.
4. Confirm sign-out/session behavior without treating it as cancellation. Keep private outputs out of public screenshots/logs. This minimal installation check does not reopen the stopped comprehensive QA campaign.

Google is optional and a **later** staged change: follow [Google Login](Guides/Google-Login.md#activation-prerequisites) and [Google Linking](Guides/Google-Linking.md#prerequisites), keeping the first password deployment separate. Evaluation requires its own permissions/case-parity review and paid-run authorization; it is not a deployment prerequisite.

## Updates and Recreation Are Different

For normal updates, rebuild/resynthesize the reviewed revision, update foundation first **when required**, then apply the matching application workflow and any intentional corpus changes. Do not rerun bootstrap, full ETL or historical data-clearing procedures by default. Follow [coordinated runtime changes](Operations.md#coordinated-runtime-changes) for incompatible readers/writers or model/permission transitions.

After teardown, inventory retained resources, exports, registrations, secrets pending deletion and shared ownership before recreating names. Nonempty buckets, retained demo data or a remaining OIDC/logging resource can block fresh creation. Do not delete users, empty buckets, deregister locations or overwrite state just to make deployment pass. Use a reviewed import/reconciliation/recovery plan and [teardown safeguards](Operations.md#dev-deletion-scope). A workflow timeout is not proof CloudFormation stopped.

This guide changes no code, permissions, settings or resources. Clean-account success, actual account/model availability and effective live authorization still require operator validation.
