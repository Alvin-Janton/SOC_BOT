# Security Boundaries and Accepted Decisions

This is a concise source-oriented record of the security model and accepted limitations, not a penetration test, deployed-permission audit or production sign-off. Detailed policy rationale remains in the [original security guide](../documentation-archive/2026-11-25/Docs/Security.md).

## Security Model

SOC Bot investigates but does not remediate. The Bedrock model has no AWS identity or direct data access. Application code validates proposed tools and enforces query/time/result/scan limits. The runtime must never receive hidden evaluation truth, arbitrary SQL/HTTP/shell tools or infrastructure-changing actions.

Origin proof, session proof, conversation ownership and browser account context are separate checks. Cookie identity is independently validated; expected-user headers and cross-tab messages are hints, never authentication. Authentication is admission-only: accepted work may finish after logout, expiry, revocation or disconnect.

## Runtime IAM and Deployment Trust

Runtime roles use environment/class-specific APPLICATION, QUERY or GLUE permission boundaries. A boundary is a ceiling, not a grant: each identity still needs its own scoped permissions. Protected role tags/boundary assignments and evaluation-prefix denials constrain ordinary runtime configuration.

The deployment path is trusted. Its CloudFormation execution role can remove approved boundaries for rollback/deletion **without an IAM condition limiting removal to those events**. Once removed, the identity's policies are no longer capped. This is not containment against malicious deployment access; review templates and protect GitHub Environments and deployment identities.

Shared OIDC/logging resources intentionally lack an environment tag; Regional API Gateway account settings and IAM managed policies have resource-specific tagging limitations. Preserve accepted ownership/naming exceptions rather than claiming uniform tag enforcement.

## Accepted Lake Formation Authority

The execution policies permit account-wide registration/deregistration and grant/revoke/list operations using `Resource: "*"`. Environment naming in CDK is not an IAM-enforced isolation boundary for those administration calls. The account must not contain unrelated Lake Formation workloads; introducing them needs a separate hardening review.

IAM permission alone does not establish Lake Formation grant/data-location authority. Follow [operator preflight](Operations.md#lake-formation-governance-and-operator-rollout). Do not mix manual grants with CloudFormation-owned principal/resource pairs: removing the resource can revoke manual additions too. Never change unrelated grants or account-wide data-lake settings as incidental cleanup.

## Retained WAF and Logging Policy Decisions

- Dev's approved Regional WAF association statement permits absent ownership tags on `/dev` stages but rejects incorrect present values. It can therefore affect other untagged dev stages in the Region; WAF association inspection can read other Regional WebACLs. These exceptions add no demo mutation permission.
- Dev execution-log deletion similarly permits missing tags within the approved `API-Gateway-Execution-Logs_*/dev` scope. CloudFormation system-tag exceptions and legacy rollback permissions remain narrow, accepted deviations, not proof of complete deployment-role isolation.
- The foundation owns the shared API Gateway logging role/account setting; verify no competing owner before changing it. The retained setting/role and scoped welcome-group initialization permissions are not application-stack resources.
- Active API access logs contain metadata, not request bodies/cookies/source IP; execution logging disables data tracing, and WAF request sampling is disabled. Source removal does not prove live legacy resources/logs were cleaned up.

The [retained policy detail](../documentation-archive/2026-11-25/Docs/Security.md#retained-waf-and-logging-policy-decisions) records exact actions, namespaces, acknowledgments and historical reasons.

## Privacy, Recovery and Verification Limits

Evaluator keys/reports, credential/session files, local security evidence and diagnostic payloads must not enter runtime corpora, public assets or search indexes. Git ignore and escaped HTML are not access control. Treat logs, retrieved Markdown and model output as untrusted material.

Private model groups are excluded from public answers/history, routine logs and evaluator/judge projections. The temporary **unredacted dev public-answer preview** is an accepted privacy exception: synthetic data only; preserve its [removal/retention warnings](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Request-and-Streaming.md#temporary-dev-response-diagnostics). The saved-retry fault helper is inactive; no documentation change authorizes activation.

Cognito mutation and DynamoDB session-version revocation are not atomic. Unknown mutation and confirmed-change/unconfirmed-revocation outcomes require distinct recovery; cookie deletion is not global revocation proof. Follow [Authentication](Guides/Authentication.md#failures-and-recovery), [Google reconciliation](Guides/Google-Linking.md#administrator-reconciliation) and the [auth recovery runbook](../infra/lambdas/frontend/auth/README.md#administrator-recovery-runbook). Cognito out-of-band synchronization remains deferred.

[Focused operator observations](../frontend/README.temp#focused-operator-validation-2026-11-24) cover only named checks; saved-retry overlap remained inconclusive. Demo retention is not backup. Offline checks, throttling/WAF and prompt policy do not establish semantic correctness, complete privacy, a hard cost ceiling or a finished QA campaign.

## Cost Constraint

The project target remains at most **$100 per month**, substantially less where practical. Recurring services need bounded configuration, monitoring and an off switch. Retry, disconnect and cooperative cancellation do not guarantee zero additional charges. This guide authorizes no cloud operation or public release.
