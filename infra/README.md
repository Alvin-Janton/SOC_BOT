# Infrastructure

This folder defines SOC Bot's AWS resources with TypeScript and AWS CDK, alongside the Lambda code and infrastructure checks. It separates deployment permissions, data preparation, investigation tools and browser access into independently owned stacks.

## Stack Layout

The app uses seven stacks: one shared foundation and a Data, AI and Frontend stack for each environment. This keeps administrator-managed deployment permissions separate from application resources, and groups resources by responsibility rather than putting everything in one stack.

| Stack | CDK IDs | Contains |
| --- | --- | --- |
| Foundation | `CicdFoundationStack` | GitHub OIDC trust, environment-specific deployment/execution roles and permission boundaries, Glue asset buckets and shared API Gateway logging setup |
| Data | `devDataStack`, `demoDataStack` | Private S3 data storage, Glue normalization job and catalog tables, Lake Formation location registration and an Athena workgroup |
| AI | `devAiStack`, `demoAiStack` | DynamoDB conversation history, Bedrock chat orchestrator, Athena query and playbook retrieval Lambdas, and query-role Lake Formation grants |
| Frontend | `devFrontendStack`, `demoFrontendStack` | Private S3/CloudFront hosting, Cognito user pool, DynamoDB sessions, authenticated API routes and dev-only viewer WAF/optional Google sign-in |

Application updates follow **Data -> AI -> Frontend**: AI consumes the data resources, and Frontend connects authenticated users to AI. Required foundation changes are reviewed and applied separately by an administrator. Defining a stack in source does not mean it is currently deployed.

AI's query Lambda owns controlled Athena access; its retrieval Lambda reads only the playbook corpus; the orchestrator owns the model/tool loop and conversation persistence without direct security-log reads. Frontend owns the origin/session authorizer, account and history handlers, and authenticated chat integration into AI. Its Cognito pool and session table are separate from AI's conversation table. Neither private tool has a public endpoint.

See [Orchestration](../Docs/Guides/Orchestration.md), [Investigation Tools](../Docs/Guides/Investigation-Tools.md) and [Authentication](../Docs/Guides/Authentication.md) for concise integration guides; exact construct/IAM details remain in the [dated source archive](../documentation-archive/README.md).

### Dev and Demo

Both environments use the same stack definitions, with separate resources in the configured AWS account in `us-east-1`; they are not separate AWS accounts.

- **Dev** is for developing and validating changes. Its browser access is IP-allowlisted, Google sign-in is optional, and resources favor teardown rather than retention. Local Vite is a separate preview surface, not this AWS environment.
- **Demo** is intended for a stable project showcase. Designated stateful resources are retained on stack deletion; Google sign-in is not enabled for demo. Retention is not a backup or a production-readiness guarantee.

Keeping the environments separate lets changes be checked in dev without changing demo's evidence, user accounts or conversations. They do not automatically share or synchronize that state.

## Source Map

| Path | Purpose |
| --- | --- |
| [bin/soc-bot.ts](bin/soc-bot.ts) | Compose the app, configure environments and connect stacks |
| [lib/stacks/](lib/stacks/) | Foundation, Data, AI and Frontend constructs |
| [lib/shared/](lib/shared/) | Shared settings and runtime contracts |
| [lambdas/](lambdas/) | Authentication, history, orchestration and tool implementations |
| [test/](test/) | Existing infrastructure and runtime checks |
| [scripts/validate-policies.cjs](scripts/validate-policies.cjs) | Inspect synthesized IAM policy sizes and boundaries |

## Local Setup and Checks

Use **Node.js 22** and run commands from the repository root, not `infra/`. The shared lockfile installs the workspace dependencies and CDK CLI; no global CDK installation is needed. These local build/lint/test steps do not need AWS credentials.

**Bash**

```bash
npm ci
npm run lint
npm run build
npm test
```

**PowerShell**

```powershell
npm ci
npm run lint
npm run build
npm test
```

The build compiles infrastructure TypeScript; lint checks frontend and infrastructure source; tests run the existing infrastructure/runtime suite, not browser or live AWS validation. For browser setup, see [frontend](../frontend/README.md).

## Inspect Generated Templates

After building, synthesize CloudFormation templates and bundled assets into `infra/cdk.out/`. Synthesis also runs the project's cdk-nag rules. The final npm `--` forwards the remaining arguments to CDK.

**Bash**

```bash
npm run synth --workspace @soc-bot/infra -- --lookups=false -c devFrontendAllowedClientCidr=203.0.113.1/32
node infra/scripts/validate-policies.cjs
```

**PowerShell**

```powershell
npm run synth --workspace @soc-bot/infra -- --lookups=false -c devFrontendAllowedClientCidr=203.0.113.1/32
node infra/scripts/validate-policies.cjs
```

The IP above is a reserved template-check placeholder, **not a deployment allowlist**. Synthesis does not deploy resources, but credential discovery is separate from context lookups; follow [Setup's offline guidance](../Docs/Setup.md#existing-infrastructure-checks) when isolation from AWS is required. The policy checker reads the existing synthesized foundation template; rerun synthesis after relevant source changes.

### Common Options

| Tool | Option | What it does |
| --- | --- | --- |
| CDK | `-c devFrontendAllowedClientCidr=...` | Required IPv4 `/32` context for the whole app, even when selecting demo or foundation; real dev deployment needs the intended public client IP |
| CDK | `-c devGoogleLoginEnabled=true` | Enable the optional dev Google flow; default `false`. Complete the [Google prerequisites](../Docs/Guides/Google-Login.md) first |
| CDK | `-c queryMaxTimeSpanDays=N` | Maximum query window, 1-366 days; default 30 |
| CDK | `--lookups=false` | Prevent new context lookups; not a credential/network isolation switch |
| CDK | `--exclusively` | Select only explicitly named stacks, without automatically including dependencies; prerequisites must already be satisfied |
| Policy checker | `--analyzer` | Additionally call AWS IAM Access Analyzer; needs authorized credentials and AWS CLI, and is not an offline check |

Use the IDs in the stack table when selecting CDK targets. Keep generated `dist/` and `cdk.out/` output untracked.

## Cloud Operations

Deployment requires separately provisioned AWS permissions, CDK bootstrap/foundation prerequisites and Lake Formation setup. Follow [First Deployment](../Docs/Deployment.md) for a new installation and [Operations](../Docs/Operations.md) for maintenance/teardown, rather than treating deployment as local setup. Application workflows do not deploy the foundation; when enabled, their `dev`/`main` pushes also publish frontend assets after the application stacks.

Before teardown, review the exact scope and confirmations in Operations:

- Dev frontend deletion removes Cognito users and application sessions, not just the website.
- Nonempty S3 buckets can block deletion; the project does not automatically empty them.
- Demo retains designated stateful resources. Stack deletion is not complete cleanup, and retention is not a backup.

Do not destroy dependencies first or assume retained resources are gone. Local checks and template generation do not prove live permissions, data parity or production readiness.

## Further Reading

The previous detailed guide is preserved unchanged in [README.temp](README.temp) for website authoring, including resource/retention, history-index and asset-publication decisions.

See [architecture](../Docs/Architecture.md), [security and accepted permissions](../Docs/Security.md), [AI constructs](README.md#stack-layout), [frontend resources](README.md#stack-layout) and [Glue](../glue/README.md) for focused guides.
