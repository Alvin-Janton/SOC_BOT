# Documentation Inventory

Reviewed **2026-11-25** against source revision `f1c7220218cd3b5eafae80d0e8121653dd409971` and the approved documentation structure. This consolidation changes documentation only; it is not a deployed-state, security, privacy or full symbol-reference audit.

## Documentation Model

- Root/folder READMEs provide purpose, setup and usage. Cross-project Markdown remains useful without a website.
- Active `Docs/` contains seven core files, including the first-deployment runbook, five consolidated integration guides and one website content-planning map. Detailed originals remain in a dated authoring archive, not in current navigation as competing manuals.
- The future website supplies detailed architecture, walkthroughs and a searchable interface/type/function reference. No website, generator or Pages workflow is built by this change.
- Destructive/paid-operation, recovery, compatibility, retention and privacy warnings remain in active Markdown. Historical observations never become new verification claims.

## Current Reading Map

| Area | Current entry | Detailed authoring source / remaining work |
| --- | --- | --- |
| Project and architecture | [Architecture](Architecture.md), [root README](../README.md), [infra](../infra/README.md) | Stack/trust/data diagrams; dedicated foundation/Data resource reference |
| Setup and operations | [Setup](Setup.md), [First Deployment](Deployment.md), [Operations](Operations.md) | Source-checked first-install order/commands now covered; deeper configuration, release/recovery and offline/live verification reference remains |
| Security and auth | [Security](Security.md), [Authentication](Guides/Authentication.md) | Full authorizer/session/storage/error and boundary map; code-adjacent auth/history contracts remain active |
| Google | [Login](Guides/Google-Login.md), [Linking](Guides/Google-Linking.md) | Detailed identity transactions, collision checks and reconciliation |
| Browser | [Frontend](../frontend/README.md) | Full state/rendering/hook/type reference; `frontend/README.temp` retains earlier detail and dated QA |
| Orchestration | [Orchestration](Guides/Orchestration.md) | Current model/tool, persistence/context, private-response, retry/Stop and diagnostic walkthroughs |
| Investigation tools | [Investigation Tools](Guides/Investigation-Tools.md) | Query compiler/lifecycle, schema/field meanings, retrieval/index and tool reference |
| Glue | [Glue](../glue/README.md) | Schemas, provenance/severity/quarantine, Spark writes; `glue/README.temp` retained |
| Developer clients | [Scripts](../scripts/README.md) | Complete transport/auth/error reference; `scripts/README.temp` retained |
| Evaluation | [Evaluation](../evaluation/README.md), [case reference](../evaluation/Case-Reference.md) | Evidence/judge/artifact schemas and symbols; `evaluation/README.temp` retained, private reports excluded |

## Consolidation Record

All **27 original Docs files** were copied before edits and verified byte-for-byte, including original line endings. The [archive index](../documentation-archive/README.md) and [manifest](../documentation-archive/2026-11-25/manifest.json) record source paths, SHA-256 checksums, dispositions and destinations. The former [full inventory](../documentation-archive/2026-11-25/Docs/Documentation-Inventory.md) preserves the original declaration counts, coverage evidence, D-item details and earlier migrations.

Archive files are immutable historical/technical inputs, not a self-contained website mirror. Their original relative links retain original-path semantics; resolve them from the captured source revision and manifest. Current guides and incoming live links use the consolidated destinations or explicit snapshot sections. Existing subsystem `README.temp` files remain byte-identical; their old relative links are historical too.

| Original file (under Docs) | Action | Current destination / retained source |
| --- | --- | --- |
| `AIStack_Spec-Temp.md` | Archive historical | [Frozen original](../documentation-archive/2026-11-25/Docs/AIStack_Spec-Temp.md) |
| `Architecture.md` | Keep concise | [Current guide](Architecture.md) |
| `Documentation-Inventory.md` | Keep concise | [Current guide](Documentation-Inventory.md) |
| `Final_Spec.md` | Archive historical | [Frozen original](../documentation-archive/2026-11-25/Docs/Final_Spec.md) |
| `Operations.md` | Keep concise | [Current guide](Operations.md) |
| `README.md` | Keep concise | [Current guide](README.md) |
| `Security.md` | Keep concise | [Current guide](Security.md) |
| `Setup.md` | Keep concise | [Current guide](Setup.md) |
| `AIStack/Runtime-Reference.md` | Website detail retained | [Frozen original](../documentation-archive/2026-11-25/Docs/AIStack/Runtime-Reference.md) |
| `AIStack/Infra/README.md` | Summarize / merge | [Consolidated guide](../infra/README.md#stack-layout) |
| `AIStack/Lambdas/AthenaQueryTool/README.md` | Summarize / merge | [Consolidated guide](Guides/Investigation-Tools.md) |
| `AIStack/Lambdas/ChatOrchestrator/Adaptive-Thinking.md` | Website detail retained | [Frozen original](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Adaptive-Thinking.md) |
| `AIStack/Lambdas/ChatOrchestrator/Agent-Loop-and-Tools.md` | Website detail retained | [Frozen original](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Agent-Loop-and-Tools.md) |
| `AIStack/Lambdas/ChatOrchestrator/Cancellation.md` | Website detail retained | [Frozen original](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Cancellation.md) |
| `AIStack/Lambdas/ChatOrchestrator/Code-Guide.md` | Summarize / merge | [Consolidated guide](Guides/Orchestration.md#source-map) |
| `AIStack/Lambdas/ChatOrchestrator/End-to-End-Data-Flow.md` | Archive historical | [Frozen original](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/End-to-End-Data-Flow.md) |
| `AIStack/Lambdas/ChatOrchestrator/Persistence-and-Context.md` | Website detail retained | [Frozen original](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Persistence-and-Context.md) |
| `AIStack/Lambdas/ChatOrchestrator/RAG-Tools.md` | Website detail retained | [Frozen original](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/RAG-Tools.md) |
| `AIStack/Lambdas/ChatOrchestrator/README.md` | Summarize / merge | [Consolidated guide](Guides/Orchestration.md) |
| `AIStack/Lambdas/ChatOrchestrator/Request-and-Streaming.md` | Website detail retained | [Frozen original](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Request-and-Streaming.md) |
| `AIStack/Lambdas/RAGTool/README.md` | Summarize / merge | [Consolidated guide](Guides/Investigation-Tools.md) |
| `FrontendStack/Authenticated-Chat.md` | Summarize / merge | [Consolidated guide](Guides/Authentication.md) |
| `FrontendStack/Authentication-Execution-Flow.html` | Website detail retained | [Frozen original](../documentation-archive/2026-11-25/Docs/FrontendStack/Authentication-Execution-Flow.html) |
| `FrontendStack/Google-Linking.md` | Summarize / merge | [Consolidated guide](Guides/Google-Linking.md) |
| `FrontendStack/Google-Login.md` | Summarize / merge | [Consolidated guide](Guides/Google-Login.md) |
| `FrontendStack/README.md` | Summarize / merge | [Consolidated guide](../infra/README.md#stack-layout) |
| `FrontendStack/Runtime-Reference.md` | Website detail retained | [Frozen original](../documentation-archive/2026-11-25/Docs/FrontendStack/Runtime-Reference.md) |

The compact AI/Frontend resource introductions now live in `infra/README.md`. The orchestrator Code Guide is merged into the current source map; function-level detail remains a website task. Corpus publication and compatibility safeguards were carried into Operations. Historical specifications and the pre-adaptive end-to-end example are no longer current guides.

## First-Deployment Guide Addition (2026-11-25)

The consolidation exposed a missing end-to-end first-install guide: local Setup and maintenance Operations did not explain how to prepare a fresh account. New `Deployment.md` follows administrator prerequisites -> standard CDK bootstrap -> shared foundation -> Lake Formation/GitHub authority -> Data/AI/Frontend -> frontend publication -> prepared raw data/Glue and indexed playbooks -> limited operator validation. It includes matching Bash/PowerShell examples, a dev-first manual alternative to the push-only workflows, exact identity/role/model/output names, fork/OIDC and existing-resource stop points, optional later Google activation, and distinct update/recreation procedures. CLI/source and official AWS/GitHub references were checked without running examples or contacting live accounts. This adds a twelfth active guide; the original 27-file snapshot and prior eleven-file consolidation remain unchanged historical records. Clean-account deployment, live authority/model availability and complete QA remain unverified; broad lake-administrator provisioning is an explicitly reviewed dedicated-account option, not a runtime permission recommendation.

## Currentness and Omission Tracking

These are documentation statuses, not runtime fixes or test results:

| ID | Current status |
| --- | --- |
| D01 / D02 | Previously resolved: root entry and authenticated evaluator migration claims corrected |
| D03 | Active workflow/publication summaries now conditional on enablement; old no-publication claims remain only in frozen sources |
| D04 | Active orchestration/browser summaries recognize history, listing and Stop; historical future-work claims are not current scope |
| D05 | AI working specification archived as historical, not authoritative current ownership/API design |
| D06 / D07 | Still open outside this Docs consolidation: root orchestrator/query HTML walkthroughs retain old implementation claims; only incoming links are repaired here |
| D08 | Active orchestration points to source prompt `soc_bot_system_v10`; old v2/v9 passages remain frozen historical material pending website reconciliation |
| D09 | Pre-adaptive end-to-end walkthrough archived with its original scope; a new current walkthrough is still needed |
| D10 | Current source map includes active `parser-diagnostics.ts` and inactive `dev-retry-fault.ts`; no activation |
| D11 | Previously resolved: evaluator guide includes `private_records.py` and its reader relationship |
| D12 | Previously missing root/subsystem entries now exist; this does not complete the technical reference |

Google success and named same-account/cross-account transitions have narrow [operator-reported observations](../frontend/README.temp#focused-operator-validation-2026-11-24). Saved-retry timing remained inconclusive; cancellation callback and other named race/denial paths were not established. The broader QA campaign stays stopped; Cognito out-of-band synchronization stays deferred. No remote deployment/configuration state was independently verified.

## Website and Reference Backlog

The [page-by-page website content map](Website-Content-Map.md), planned **2026-11-26** against source revision `e6725f7f742268193996c9e1d48de9baf39da7e0` plus the current documentation changes, assigns preserved sources, corrections and missing work across nine agreed sections, including top-level API Reference. Code Reference branches by domain, with Contracts and Types as a cross-domain index linking to canonical module entries and API Reference rather than duplicating HTTP contracts. Its 90 guide/index/API pages and 167 module pages are a staged authoring backlog, not built/published pages or reviewed symbol coverage. The file-assignment check covers 162 non-test application modules plus the stylesheet/local/operator utilities; meaningful internal/inferred definitions still need extraction and prose review. Currentness findings, privacy/license gates and documentation-versus-AWS workflow isolation remain open. The map is the thirteenth active Docs Markdown file; archived originals and subsystem `.temp` files stay unchanged.

API Reference plans eight pages: overview/conventions, authentication/sessions, account registration/recovery, Google login/linking, chat/streaming, conversations/messages, retry/cancellation and health. They assign the 19 frontend method/path definitions, including four optional Google routes, and will use a source-reviewed OpenAPI description; no specification/version/renderer is implemented or selected. Canonical HTTP schemas, examples, headers, responses/errors, redirects/cookies and NDJSON behavior belong there, with implementation links through C08. Private tool invocations are not REST endpoints; any legacy AI HTTP surface requires separately labeled source/access review. Examples remain synthetic/read-only, with no live Try it execution or embedded deployment endpoints.

| Priority | Work still required |
| --- | --- |
| P1 | Reconcile all historical/source conflicts before publishing canonical contracts; distinguish design, implementation, operator reports and verified live state |
| P1 | Review publication content, privacy and licenses; never publish keys/reports, session files, private evidence or diagnostic payloads |
| P2 | Fill foundation/Data, public/internal route, configuration/limits, logging/privacy and reader-writer compatibility maps |
| P2 | Author and validate the planned OpenAPI operations/wire schemas against route registration, handlers/validators and consumers; keep C08 a discovery index and API Reference read-only |
| P2 | Current end-to-end auth/chat/query/retrieval/ETL/evaluation visuals and state sequences |
| P2 | Consolidate remaining code-adjacent auth/history READMEs and root HTML walkthroughs under the same short-entry/detailed-reference model |
| P3 | Index every named interface/type, important inferred/inline schema, class/method and most functions/hooks/components, including meaningful internal logic |
| P3 | Add purpose, source/revision, fields/signature, callers, parameters/returns, side effects, errors, invariants and related flows to substantial reference entries |

The original inventory's TypeScript/Python declaration scans are a historical workload baseline, not current completeness percentages. They did not include every anonymous callback, inferred contract or callable property. Future extraction needs stable module/scope/name identities and deliberate exclusions; generated signatures are not reviewed explanations. Track extraction coverage separately from prose review.

## Publishing Boundaries

Use an explicit allowlist for a separately built static documentation artifact. Do not recursively publish the repository, `documentation-archive/`, `README.temp` files, ignored artifacts, evaluator keys/reports, credential files or local evidence. Committed source visibility is a separate disclosure review.

Website source should remain beside code and support the GitHub Pages project base path, local preview, reviewed source links and inert synthetic examples. Do not deploy the live SOC Bot frontend as the documentation site or add app sessions/AWS/model requests. No generator/framework, repository hosting eligibility or Pages settings are selected/verified here.

Keep any later Pages publication independent of AWS application credentials/deployments. The operator reported disabling GitHub Actions, but committed dev/main push definitions still deploy when enabled and have no docs-path exclusion. Agree on trigger separation before pushing; a new Pages workflow alone does not prevent application deployment.

## Maintenance

For each change, update the affected coverage/status row, source revision and `logs.md`. Mark content as drafted, source-reviewed, published or historical honestly. Validate links, archive checksums and documented commands without treating those checks as behavioral QA. Remove retained sources only after reviewed replacements and a deliberate history-retention decision.
