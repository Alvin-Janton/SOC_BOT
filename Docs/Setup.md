# Setup and Existing Checks

Run commands from the repository root. Local development does not require deploying AWS resources. Use [First Deployment](Deployment.md) for a new AWS installation and [Operations](Operations.md) before updates, deployment-branch pushes or cloud/publishing commands.

## Prerequisites

- Node.js 22 and the root npm lockfile for the infrastructure/frontend workspaces.
- Python 3.11+ only for the [manual clients](../scripts/README.md), [Glue tools](../glue/README.md) or [evaluator](../evaluation/README.md). Install their separate optional dependencies only when needed.
- No populated environment file, AWS credentials or separate frontend install for the disconnected browser preview.

**Bash**

```bash
npm ci
npm run frontend:dev
```

**PowerShell**

```powershell
npm ci
npm run frontend:dev
```

Open `http://127.0.0.1:5173/login`, or `http://127.0.0.1:5173/?preview=chat` for the inert layout. Vite is not AWS dev: it cannot authenticate, dispatch chat or retrieve live history. Stop the server before using the same terminal for checks. See [frontend setup](../frontend/README.md#local-setup).

## Existing Infrastructure Checks

After installation, these existing checks do not need AWS credentials:

**Bash**

```bash
npm run lint
npm run build
npm run frontend:build
npm test
```

**PowerShell**

```powershell
npm run lint
npm run build
npm run frontend:build
npm test
```

The root build/test commands target infrastructure/runtime code; frontend building is separate. These checks may create ignored output. They are not browser tests, live permissions checks, model evaluation or deployed-data parity verification. Do not add/change tests without explicit approval for that task.

### Template Inspection

The [infrastructure guide](../infra/README.md#inspect-generated-templates) gives the synthesis and policy-inspection commands. Full-app synthesis needs `devFrontendAllowedClientCidr` even when selecting demo/foundation; the reserved example is a template placeholder, never a deployment allowlist.

Synthesis bundles code and writes local templates; it does not deploy, but **`--lookups=false` alone is not network isolation**. For explicitly offline synthesis, use blocked network access, a synthetic CDK account/Region, disabled EC2 metadata discovery and CLI telemetry, and nonexistent AWS configuration/credential files. Also remove environment/static, profile, web-identity and container credential sources; do not rely only on changing a profile. Review the [retained offline context](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/RAGTool/README.md#local-checks) if needed.

After synthesis, `node infra/scripts/validate-policies.cjs` reads the existing foundation template. Its optional `--analyzer` calls AWS and is not an offline check.

## Other Tools and Side Effects

| Task | Guide / distinction |
| --- | --- |
| Glue normalization / Parquet comparison | [Glue](../glue/README.md); local runner replaces selected output files |
| Playbook validation / previews | [Investigation Tools](Guides/Investigation-Tools.md#local-corpus-validation); previews write under ignored `artifacts/` |
| Manual API/chat actions | [Clients](../scripts/README.md); real account/API calls, with chat model/query costs |
| Evaluation | [Evaluator](../evaluation/README.md); valid runs make paid app/judge calls and authorized evidence reads |
| Deployment / publication / teardown / smoke workflows | [Operations](Operations.md); separately authorized live or destructive work |

Use the planning/development process in [AGENTS.md](../AGENTS.md) for source changes. Routine documentation work does not require synthesis, paid evaluation, account creation or deployment.
