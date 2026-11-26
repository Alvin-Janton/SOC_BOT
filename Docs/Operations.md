# Operations

These are operator safeguards, not commands to execute during local setup. Cloud changes, paid checks, destructive actions and recovery require separate authorization. Use [Setup](Setup.md) for local work and [Security](Security.md) for accepted permission/trust limits.

For a fresh installation, follow [First Deployment](Deployment.md) before the update/maintenance procedures here. It separates account/bootstrap/foundation preparation from application deployment, frontend publication and data/corpus setup.

**Workflow status:** the operator reported disabling GitHub Actions. The committed dev/main push definitions still deploy application stacks and publish frontend assets **when enabled**, without documentation path exclusions. A future Pages workflow alone will not separate those triggers; review that before pushing documentation to deployment branches.

## Application Stack Deployment and Teardown

Application deployments follow **Data -> AI -> Frontend**. Foundation/bootstrap and Lake Formation authority are administrator prerequisites; application workflows neither bootstrap nor deploy the foundation. Dev/main select only the matching environment's three explicit stack IDs with `--exclusively`.

Each GitHub Environment supplies its matching deploy-role `AWS_ROLE_ARN`; OIDC assumes that role, and CloudFormation receives only the matching execution role. Dev requires `DEV_FRONTEND_ALLOWED_CLIENT_CIDR` as the intended public IPv4 `/32`. Reserved synthesis CIDRs are not deployment allowlists. Google activation has its [own prerequisites](Guides/Google-Login.md#activation-prerequisites); an automatic main workflow is not public-demo approval.

Build/lint/synthesis precede credentials. Deployment then publishes static assets with the [runner script](../frontend/scripts/publish.mjs): assets first, exact HTML entries last, old hashes retained, followed by one invalidation submission without waiting. Publication is ordered, not transactional; partial failure can serve mixed entries. Inspect state before recovery and retain old assets; no automatic rollback/cleanup is provided.

Dev deploy/destroy share `soc-bot-dev-data`; demo deploy uses `soc-bot-demo-data`, with cancellation disabled and 30-minute workflow timeouts. A workflow timeout is not proof that CloudFormation stopped. Inspect live state only in a separately authorized session.

### Dev Deletion Scope

The manual dev destroy workflow defaults to `ai` and validates exact confirmation before credentials:

| Scope | Exact confirmation | Targets |
| --- | --- | --- |
| `frontend` | `DELETE SOC-BOT-DEV-FRONTEND` | `devFrontendStack` only |
| `ai` | `DELETE SOC-BOT-DEV-AI` | `devAiStack` only |
| `all` | `DELETE ALL SOC-BOT-DEV-STACKS` | Frontend, then AI, then Data in separate awaited commands |

A failure stops later deletion. AI-only never expands to frontend deletion; review dependencies if Frontend imports block it. Data-only, foundation, demo and arbitrary stack targets are excluded.

**Dev frontend deletion removes Cognito users and auth sessions, not just the website.** Nonempty frontend/Data buckets can block deletion; no automatic emptying occurs. Review the exact bucket and contents before deliberately emptying it with administrator access. Partial deletion may already have removed other resources. Designated demo resources are retained; retention is neither complete cleanup nor backup. Shared foundation resources have their own retained ownership.

## Legacy Retirement Operator Handoff

This preserves the old migration's safeguards, not a request to rerun it:

1. Review actual deployed state and rollback needs. Do not delete old APIs/stacks before the reviewed replacement update.
2. Apply the required administrator foundation changes, then application updates in dependency order; preserve Frontend origin/WAF/auth/session state, tools/grants and conversation owners.
3. Separately verify authenticated login/chat/follow-up/completed replay and logout. Verify old AI API/stage, Regional WAF association/resources and invocation permission are gone through resource/policy inspection; a URL's status alone is not cleanup proof.
4. Preserve demo Retain-policy legacy logs if they exist; dev logs follow their scoped Delete policy. Do not assume demo existed, purge retained logs, recreate the legacy owner/API or alter shared logging ownership.
5. Remove the unused old `DEV_ALLOWED_CLIENT_CIDR` and prune cleanup permissions only after explicit retirement/rollback review. The evaluator uses authenticated CloudFront; never disable auth to restore evaluation.

See the [original handoff](../documentation-archive/2026-11-25/Docs/Operations.md#legacy-retirement-operator-handoff) for historical context. This consolidation performs no cleanup.

## Lake Formation Governance and Operator Rollout

Data registers only the normalized prefix, after the database/four tables exist; teardown reverses that ordering after AI is removed. AI owns database DESCRIBE and SELECT/DESCRIBE grants on the four exact tables for its query role. There are no wildcard table grants, grant options or query-role DATA_LOCATION_ACCESS grants.

Before deployment, an administrator must separately verify for each affected environment:

1. The exact `AWSServiceRoleForLakeFormationDataAccess` exists. Application code does not create it; the foundation's inspection permissions do not permit changing/assuming/passing it.
2. No conflicting normalized-prefix or overlapping parent/child registration exists. Resolve ownership rather than registering over an unrelated location.
3. Existing database/table grants, including `IAMAllowedPrincipals`, and any manual grants on the five CloudFormation-owned query principal/resource pairs. Do not mix owners: deletion revokes permissions on the pair, including manual additions.
4. The matching execution role has actual Lake Formation catalog/grant authority and any data-location permissions required for later catalog replacements/location changes. IAM actions and initial creation ordering do not establish that authority.

Do not replace account-wide data-lake settings, alter defaults or change unrelated principals/resources as deployment cleanup. Deliberate first-install administrator appointment is a separate reviewed step in [First Deployment](Deployment.md#3-establish-lake-formation-authority), preserving existing administrators/settings. Empty new-table default permissions do not revoke old grants. After successful Data/AI deployment, inspect all five query grants, then revoke **only** this environment database/four tables' `IAMAllowedPrincipals` Super/ALL grant if present. Preserve other grants. Separately verify bounded allowed/denied queries with appropriately authorized operator identities.

The old record confirmed only the service-linked-role prerequisite, not the complete preflight. See the [retained exact procedure](../documentation-archive/2026-11-25/Docs/Operations.md#lake-formation-governance-and-operator-rollout). No fresh permission check is implied.

## Coordinated Runtime Changes

Choose the applicable compatibility procedure; these are **not interchangeable**:

| Change | Required safeguard |
| --- | --- |
| Historical required HIST/TURN/retry projection rollout | Stop submissions and drain workers; explicitly authorize clearing only designated old conversation META/EVT/HIST/TURN/SUMMARY items, keep table/auth/unrelated data, coordinate writer/readers/frontend, verify assets, then resume. No automatic backfill or old-writer rollback |
| Additive private response/thinking format | Drain and deploy compatible writer/readers/evaluator together. Valid legacy non-thinking records need no clearing/backfill; old readers cannot simply be rolled back against new records |
| Model/profile transition | Drain traffic, update reviewed foundation then affected AI stacks, and resume only when boundary, identity policy, environment and runtime guard agree. No stored-record rewrite or automatic evaluation rerun |
| Stop/account-binding rollout | Compatible backend permissions/validation first, coordinated writer/readers/frontend publication; acceptance is intent/admission, not remote termination or transactional cross-tab cookies |

These historical rollout instructions do not authorize clearing current data for ordinary updates. Restore matching versions under drained traffic if recovery is needed; do not broaden permissions, discard records or reset unrelated work.

Detailed scopes remain in the [retry rollout](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Persistence-and-Context.md#coordinated-fresh-data-rollout), [private-format rollout](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Adaptive-Thinking.md#operator-rollout-and-unverified-behavior), [model restoration](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Adaptive-Thinking.md#sonnet-46-restoration), [Stop rollout](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Cancellation.md#coordinated-additive-rollout) and [browser account binding](../frontend/README.temp#cross-tab-account-isolation).

## Playbook Corpus Maintenance

Deployment bundles the private RAG Lambda, **not** its corpus. Before an authorized upload, run [local index validation](Guides/Investigation-Tools.md#local-corpus-validation) against the exact intended revisions.

Coordinate the index and **all referenced Markdown files** under matching `playbooks/` keys, preserving UTF-8 bytes/line endings, attribution and licenses. Never upload preview JSON or evaluator keys. Prevent invocations from observing mixed revisions: current publication is not atomic, version-pinned or cryptographically verified, and matching headings do not prove unchanged text.

Live private-Lambda/integration checks need an independently authorized operator identity; runtime permissions do not grant callers access. No new debug endpoint, listing permission or automated corpus publication is introduced. Preserve the [original corpus contract](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/RAGTool/README.md#infrastructure-iam-and-operator-prerequisites).

## Account Recovery and Verification

Unknown password/link mutation is different from confirmed mutation with unconfirmed revocation. Keep fences/reservations and use the [auth administrator runbook](../infra/lambdas/frontend/auth/README.md#administrator-recovery-runbook) or [Google reconciliation](Guides/Google-Linking.md#administrator-reconciliation); never blindly repeat a mutation or recreate deleted user state at version one.

Manual OIDC and [resource-policy smoke](../.github/smoke-tests/resource-policy/README.md) workflows are live diagnostics with separate scope/cleanup requirements. Offline checks and documentation changes prove neither live cleanup nor full QA. The [focused browser observations](../frontend/README.temp#focused-operator-validation-2026-11-24) remain limited; the stopped campaign and deferred Cognito synchronization work remain stopped/deferred.
