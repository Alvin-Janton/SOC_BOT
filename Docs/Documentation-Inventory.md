# Documentation Inventory

Reviewed **2026-11-25** against source revision `f1c7220218cd3b5eafae80d0e8121653dd409971` and the approved documentation structure. This consolidation changes documentation only; it is not a deployed-state, security, privacy or full symbol-reference audit.

## Documentation Model

- Root/folder READMEs provide purpose, setup and usage. Cross-project Markdown remains useful without a website.
- Active `Docs/` contains seven core files, including the first-deployment runbook, five consolidated integration guides and one website content-planning map. Detailed originals remain in a dated authoring archive, not in current navigation as competing manuals.
- The isolated local website now supplies O01–O03 Project Overview pages, A01–A07 architecture pages and G01–G21 System Guides and W01 Password and Session with static search. W02–W10 and the complete interface/type/function reference remain future work; no Pages workflow or publication is included.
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

API Reference plans eight pages: overview/conventions, authentication/sessions, account registration/recovery, Google login/linking, chat/streaming, conversations/messages, retry/cancellation and health. They assign the 19 frontend method/path definitions, including four optional Google routes, and will use a source-reviewed OpenAPI description. Scalar is the selected future renderer with live Try it disabled; no specification, version or viewer is implemented. Canonical HTTP schemas, examples, headers, responses/errors, redirects/cookies and NDJSON behavior belong there, with implementation links through C08. Private tool invocations are not REST endpoints; any legacy AI HTTP surface requires separately labeled source/access review. Examples remain synthetic/read-only, with no live Try it execution or embedded deployment endpoints.

## Local Website Foundation (updated 2026-12-03)

[website/](../website/README.md) is an independent Node 22 package using Docusaurus 3.10.2 classic, React 19.3.1, MDX/TypeScript, CSS Modules/shared tokens, Lucide and Pagefind 1.6.0. O01 (expanded root entry), O02 (Capabilities and Limitations) and O03 (Repository Guide) are locally implemented pending user review, based on source revision `5d32f346a988d001419776cccc240a1509526d39` reviewed 2026-11-28. A01 has been reviewed locally and retains its original review provenance. Nothing is published. A01 reconciles current source at `bce578d1c9463f9fa959f354d1d7390609779c40`; the diagram preserves its `b12d3ab31197` review and three original files unchanged. The approved-image viewer adds checked 25-element selection, a grouped keyboard/mobile list, bounded zoom/pan, expansion/fullscreen and downloads. Static search covers the thirty-two authored articles, excluding repeated inspector/navigation/download content and the fabricated answer inside screenshots. Exactly two approved, byte-identical application captures are now tracked static inputs, labeled disconnected/synthetic; their hashes and actual intrinsic dimensions are documented in the website README.

The nine-section map remains the destination structure. Beyond the locally implemented Architecture section and G01–G21, remaining execution walkthroughs, security/operations/decisions, OpenAPI and full module reference remain planned; no placeholders or generated coverage claims are added. Later TypeDoc JSON plus supplemental compiler extraction, static Griffe (dynamic inspection disabled) and Scalar/OpenAPI are documented seams, not installed integrations. Canonical repository-path/scope/name identities and separate extraction/explanation review states remain required.

A02–A04 (Stacks and Dependencies, Environments, Request Boundaries) are locally implemented pending user review, based on `aebde9509cc65dacce1dbf486d07347b1ebd4acf` reviewed 2026-11-28. They distinguish declared stack dependencies from prerequisites, resource-specific lifecycles, four local/AWS surfaces and all 19 route entries, including conditional Google routes and historical ingress limitations. Built-in desktop sidebar collapse/reopen is enabled without changing category defaults or the mobile drawer. No category placeholder pages or new assets were added; original O01–O03/A01 provenance is preserved.

A05–A07 complete the local Architecture page set, pending user review: storage/access patterns; a four-source pipeline with editable native/SVG/PNG artwork; and model/tool lifecycle controls. Reviewed 2026-11-28 at checkout `21f889723421dc0cd1cd825b736a58e65fdbaaf1`; new runtime links use remotely verified `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, identical for relevant source. The new data-pipeline-v1 exports are 1035 × 1309 with embedded models and explicit hashes. Original page provenance, five canonical assets and System Overview hotspots are unchanged. Sidebar reading-position reflow remains explicitly deferred.

G01 [Infrastructure Implementation](../website/docs/guides/infrastructure.mdx) is locally implemented pending user review, not published. Reviewed 2026-11-29 at `f63da8fffed76200d6c2bb9a4c01283527bb47d0`; pinned links use accessible `aebde9509cc65dacce1dbf486d07347b1ebd4acf` with identical relevant implementation because the checkout revision was unavailable remotely. Its App/Props/configuration, authority, dependency and packaging traces begin System Guides without a landing page or later guides. All thirty-two authored articles are indexed; earlier provenance and the eight approved assets remain unchanged. Full module/symbol coverage and executable setup/operations remain distinct responsibilities.

G02–G04 add shared authentication, Cognito-mediated Google login and direct Google linking guides, locally implemented pending user review and not published. Reviewed 2026-11-29 at checkout `b9153512578b314783b3dba9da2c6a8790f1cc8a`; that revision was unavailable remotely, so new citations use accessible `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after confirming identical relevant source. They distinguish credential/session/ownership proof, browser-return hints and durable mutation/partial-outcome boundaries. Earlier page provenance, eight approved assets and the deferred sidebar reading-position limitation are preserved. G19 onward, exhaustive API/symbol reference and operational website pages remain planned.

G05–G08 add Frontend Implementation, Account Isolation, Chat and History, and Rendering and Accessibility, locally implemented pending user review and not published. Reviewed 2026-11-30 at checkout `b795d625d8342e8be68356f011ebb1d2e28a0291`; the connector could not resolve that revision. New citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after verifying identical relevant source. They trace composition/state ownership, verification versus invalidation, bounded streaming/history/retry/Stop and untrusted-text presentation. The retained frontend README opening still calls Stop deferred; these guides follow current source without rewriting retained material. Earlier page provenance/approval states, assets/hotspots and deferred sidebar reflow are preserved. G19 onward, full API/symbol reference and operational website pages remain planned. Per the current review instruction, validation is source/static and compilation focused; extensive browser/theme/responsive/interaction checks and new screenshots are not part of this pass. Stopped application QA and publication gates remain unchanged.

G09–G11 add Orchestrator Implementation, Request and Streaming, and Agent Loop and Tools, locally implemented pending user review and not published. Reviewed 2026-12-02 at checkout `5cc1c87f310f503bf2604b1f5f34b137ed7ef3b1`, which was unavailable through GitHub; new citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after identical relevant source checks. The guides distinguish trusted/durable admission, replay/attempt/group identities, public delivery versus persistence, complete response preparation, shared logical allowance, sequential query/RAG recovery and fresh finalization. Narrow G05/G07 wording corrections fix the session route and Stop delta-suppression timing without changing their original review provenance. Historical prompt/model/ingress descriptions remain retained inputs; current source governs. Active dev structural diagnostics and the separate accepted unredacted 100-code-point answer preview remain explicit. G19 onward, full API/symbol reference and operational website pages stay planned; stopped QA, inactive fault tooling, Cognito work and publication gates are unchanged.

G12–G14 add Persistence and Context, Private Response Groups, and Retry and Stop, locally implemented pending user review and not published. Reviewed 2026-12-02 at clean checkout `aeae22d5219d7245bad3d3f33e79ab7fd69711d7`, which now contains the committed G09–G11 work and was unavailable through GitHub. New citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after identical cited-file/working-content checks. These guides distinguish audit/public/control/summary records, independent transaction boundaries, entry-only compaction, complete private groups and finite-value JSON-text encoding, advisory saved retry versus replay, and exact-attempt Stop intent versus remote termination. Only two G09/G11 handoff sentences link to the new owning pages; prior article prose, provenance and approval states are preserved. Python evaluator decoding is not claimed identical to TypeScript canonicalization. G19 onward, exhaustive API/symbol/reference and operational website work remain planned. No runtime migration, record repair, fault activation or live validation is introduced; existing diagnostic/dev-preview, sidebar reflow, stopped-QA, Cognito and publication gates remain unchanged.

G15–G18 add Query Tool, Playbook Retrieval, Glue Normalization and Source Formats and Mappings, locally implemented pending user review and not published. Reviewed 2026-12-03 at clean checkout `cd1b7750834ce29d69f9456ce4c331581132b1af`, containing the committed G12–G14 work. The checkout SHA was unavailable through GitHub; all 44 uniquely cited files match reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` and working content. New guides connect controlled compilation/private query lifecycle/bounded evidence, fixed-index complete-section retrieval, shared ETL selection/validation/partial-write behavior, and comprehensive source/time/null/severity/provenance mappings. Only metadata and fabricated inert examples are published; no corpus procedures, real datasets or runtime captures enter site/search. Investigation Tools has two children and no generated index; Glue is the substantive linked G17 parent of G18. Prior twenty-four articles, provenance/approval states and approved asset bytes are unchanged. Retained Glue documentation overstates local/Spark App/WAF blank-line parity; the new guide follows current source and preserves retained text. G19 onward and full API/symbol/reference/operations remain planned. No client/corpus validator/normalizer/evaluator execution, cloud calls, migration or publication is introduced.

Website build/assets/search and loopback review are separate from application workspaces and deployment. No application packages/lockfile, runtimes, CDK, tests, workflows, archives or `.temp` sources are changed. Public inputs are explicitly limited to authored site content, the six named System Overview/Data Pipeline diagram assets and exactly two reviewed application screenshots; private evaluation/session/evidence artifacts are excluded. Website dependency audit findings, licensing and publication/trigger isolation remain unresolved gates documented in its README. Local source/visual checks are not a restart of application QA or proof of live deployed behavior.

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

Website source remains beside code and supports the GitHub Pages project base path, local preview and reviewed source links. Do not deploy the live SOC Bot frontend as the documentation site or add app sessions/AWS/model requests. The local framework is selected above; repository hosting eligibility and Pages settings remain unverified and publication is not approved.

Keep any later Pages publication independent of AWS application credentials/deployments. The operator reported disabling GitHub Actions, but committed dev/main push definitions still deploy when enabled and have no docs-path exclusion. Agree on trigger separation before pushing; a new Pages workflow alone does not prevent application deployment.

## Maintenance

For each change, update the affected coverage/status row, source revision and `logs.md`. Mark content as drafted, source-reviewed, published or historical honestly. Validate links, archive checksums and documented commands without treating those checks as behavioral QA. Remove retained sources only after reviewed replacements and a deliberate history-retention decision.

G19–G21 add Developer Scripts, Evaluation Pipeline and Evidence and Judgment, locally implemented pending user review and not published. Reviewed 2026-12-03 at clean dev checkout `69a845542dfa7ad75f0f49fe9af50d545af075e1`, containing reviewed G15–G18. GitHub could not resolve the checkout; all 22 unique cited files agree with reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, HEAD and working source. Exactly 31 authored/indexed articles now complete the planned G01–G21 guide set, not exhaustive documentation. G19 traces the limited manual-client/session/transport surface; G20 separates application, operator SDK and private artifact lanes; G21 follows owned audit/private projection, causal terminal pairs, deterministic checks, strict judging and partial artifact persistence. All examples are newly fabricated; no questions with keys, real answers/evidence/reports, credentials, corpus procedures or private model content are copied into site/search. All prior 28 article bytes/provenance/approval labels remain unchanged. Walkthroughs, API/contract/symbol/security/operations/decisions remain planned. No client/evaluator/help/import, paid baseline, report generation, AWS/model/application call, deployment or publication was performed; source review is not calibration, parity or security certification. Existing dependency/privacy/license/publication-trigger gates, stopped QA/Cognito work, inactive fault helper and sidebar reflow remain unchanged.

Dated slice notes retain their historical future-work statements; the current guide completion status is G01–G21.

W01 Password and Session is locally implemented pending user review and not published, reviewed 2026-12-03 at clean dev checkout `fe67a32a0605c5591dff334b4ce8339f4e525295`. The unavailable remote checkout is distinguished from reachable citation ref `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, with all 34 referenced source files checked identical. Exactly 32 authored/indexed articles now include G01–G21 plus this first Execution Walkthrough; W02–W10 and full API/contract/symbol/security/operations/decisions remain planned. W01 adds an isolated typed 50-interaction register, 78 complete fictional boundary/state views, four phases and a page-local numbered directional overlay on the unchanged System Overview image. Its 25 hotspots/geometry, eight canonical assets/downloads, shared viewer and prior 31 article bytes/provenance/approval labels remain unchanged. Native narrative/disclosures provide full SSR/no-JavaScript content; synthetic payloads are excluded from Pagefind. The overlay is not embedded in canonical downloads. No credential/session/capture loading, auth/runtime execution, sign-in, cloud call, simulator, deployment or publication is introduced. Source-derived fictional success is not verification, deployed parity or security certification; prior publication/privacy/license/dependency/trigger-isolation, stopped-QA/Cognito, inactive-helper and sidebar-reflow gates remain.
