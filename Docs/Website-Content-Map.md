# Documentation Website Content Map

Planned **2026-11-26** against source revision `e6725f7f742268193996c9e1d48de9baf39da7e0` on `dev`, plus the existing uncommitted documentation changes. This is a page-by-page authoring backlog, not a built website, an exhaustive symbol extraction, a source-contract audit or proof of deployed behavior.

The website is intended for a public portfolio and developer audience, with GitHub Pages in mind. Repository Markdown remains the concise, independently useful introduction and practical guide layer. The local foundation below implements O01–O03, A01–A07 and G01–G21 and W01–W10; no Pages workflow or publication settings are included. Other routes remain proposed logical paths, not existing files or deployed URLs.

## Local Foundation Status (updated 2026-12-05)

The isolated [website package](../website/README.md) uses Docusaurus 3.10.2 classic, React 19.3.1, TypeScript/MDX, CSS Modules/shared tokens, Lucide and Pagefind 1.6.0. It has its own lockfile outside the application npm workspaces. The expanded [O01 entry](../website/docs/index.mdx), [O02 capabilities](../website/docs/overview/capabilities.mdx) and [O03 repository guide](../website/docs/overview/repository.mdx) are locally implemented pending user review, with source review at `5d32f346a988d001419776cccc240a1509526d39` on 2026-11-28. [A01](../website/docs/architecture/index.mdx) has been reviewed locally and retains its original content-review provenance. Nothing is published. A01 reviews source at `bce578d1c9463f9fa959f354d1d7390609779c40`; the unchanged diagram retains its separate `b12d3ab31197` review. Its 22 AWS nodes, two actors and evaluation band have a checked component inspector and keyboard/mobile alternatives. Project Overview, Architecture and G01–G21 System Guides have navigation entries; the nine-section destination map remains registered without placeholder pages.

Production build prepares the six named System Overview/Data Pipeline diagram files, validates exactly two byte-identical canonical application screenshots in tracked `website/static/screenshots/`, statically renders thirty-three authored articles, then indexes their bodies with Pagefind. Screenshots are labeled disconnected/synthetic, not live model/tool evidence; no temporary capture files or fabricated answer prose enter search. Indexed loopback review is distinct from source hot reload, the disconnected Vite application preview and AWS dev/demo. Root and `/SOC_BOT/` base paths share one configuration input. Publication/privacy/license/trigger-isolation gates remain separate; dependencies have unresolved upstream audit findings documented in the website README.

[A02 stacks](../website/docs/architecture/stacks.mdx), [A03 environments](../website/docs/architecture/environments.mdx) and [A04 request boundaries](../website/docs/architecture/request-boundaries.mdx) are locally implemented pending user review, with source review at `aebde9509cc65dacce1dbf486d07347b1ebd4acf` on 2026-11-28. The classic theme supplies desktop whole-sidebar collapse/reopen; existing categories and mobile drawer remain. No extra category pages were added, and earlier page/asset provenance is unchanged.

[A05 storage](../website/docs/architecture/storage.mdx), [A06 pipeline](../website/docs/architecture/data-pipeline.mdx) and [A07 model/tools](../website/docs/architecture/model-and-tools.mdx) complete the local Architecture page set, pending user review. Reviewed 2026-11-28 at checkout `21f889723421dc0cd1cd825b736a58e65fdbaaf1`; verified remote runtime citations use `aebde9509cc65dacce1dbf486d07347b1ebd4acf` with identical relevant source. The separately authored data-pipeline-v1 native/SVG/PNG triple joins the exact asset allowlist; original System Overview/screenshot bytes and hotspot checks are unchanged. The user-deferred sidebar reading-position shift remains unchanged.

[G01 Infrastructure Implementation](../website/docs/guides/infrastructure.mdx) begins System Guides with one article, reviewed 2026-11-29 against checkout `f63da8fffed76200d6c2bb9a4c01283527bb47d0`. Its citations use accessible `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after confirming identical relevant implementation; the checkout revision was unavailable remotely. G01 is pending user review and not published. It owns configuration/reference/authority wiring rather than repeating A02 or creating an exhaustive reference/runbook. Twenty-eight articles are locally implemented; G19–G21 and the remaining sections are not implemented. Existing page provenance, eight assets, asset validation and sidebar behavior are unchanged.

G02–G04 add shared authentication, Cognito-mediated Google login and direct Google linking guides, locally implemented pending user review and not published. Reviewed 2026-11-29 at checkout `b9153512578b314783b3dba9da2c6a8790f1cc8a`; that revision was unavailable remotely, so new citations use accessible `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after confirming identical relevant source. They distinguish credential/session/ownership proof, browser-return hints and durable mutation/partial-outcome boundaries. Earlier page provenance, eight approved assets and the deferred sidebar reading-position limitation are preserved. G19 onward, exhaustive API/symbol reference and operational website pages remain planned.

G05–G08 add Frontend Implementation, Account Isolation, Chat and History, and Rendering and Accessibility, locally implemented pending user review and not published. Reviewed 2026-11-30 at checkout `b795d625d8342e8be68356f011ebb1d2e28a0291`; the connector could not resolve that revision. New citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after verifying identical relevant source. They trace composition/state ownership, verification versus invalidation, bounded streaming/history/retry/Stop and untrusted-text presentation. The retained frontend README opening still calls Stop deferred; these guides follow current source without rewriting retained material. Earlier page provenance/approval states, assets/hotspots and deferred sidebar reflow are preserved. G19 onward, full API/symbol reference and operational website pages remain planned. Per the current review instruction, validation is source/static and compilation focused; extensive browser/theme/responsive/interaction checks and new screenshots are not part of this pass. Stopped application QA and publication gates remain unchanged.

G09–G11 add Orchestrator Implementation, Request and Streaming, and Agent Loop and Tools, locally implemented pending user review and not published. Reviewed 2026-12-02 at checkout `5cc1c87f310f503bf2604b1f5f34b137ed7ef3b1`, which was unavailable through GitHub; new citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after identical relevant source checks. The guides distinguish trusted/durable admission, replay/attempt/group identities, public delivery versus persistence, complete response preparation, shared logical allowance, sequential query/RAG recovery and fresh finalization. Narrow G05/G07 wording corrections fix the session route and Stop delta-suppression timing without changing their original review provenance. Historical prompt/model/ingress descriptions remain retained inputs; current source governs. Active dev structural diagnostics and the separate accepted unredacted 100-code-point answer preview remain explicit. G19 onward, full API/symbol reference and operational website pages stay planned; stopped QA, inactive fault tooling, Cognito work and publication gates are unchanged.

G12–G14 add Persistence and Context, Private Response Groups, and Retry and Stop, locally implemented pending user review and not published. Reviewed 2026-12-02 at clean checkout `aeae22d5219d7245bad3d3f33e79ab7fd69711d7`, which now contains the committed G09–G11 work and was unavailable through GitHub. New citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after identical cited-file/working-content checks. These guides distinguish audit/public/control/summary records, independent transaction boundaries, entry-only compaction, complete private groups and finite-value JSON-text encoding, advisory saved retry versus replay, and exact-attempt Stop intent versus remote termination. Only two G09/G11 handoff sentences link to the new owning pages; prior article prose, provenance and approval states are preserved. Python evaluator decoding is not claimed identical to TypeScript canonicalization. G19 onward, exhaustive API/symbol/reference and operational website work remain planned. No runtime migration, record repair, fault activation or live validation is introduced; existing diagnostic/dev-preview, sidebar reflow, stopped-QA, Cognito and publication gates remain unchanged.

G15–G18 add Query Tool, Playbook Retrieval, Glue Normalization and Source Formats and Mappings, locally implemented pending user review and not published. Reviewed 2026-12-03 at clean checkout `cd1b7750834ce29d69f9456ce4c331581132b1af`, containing the committed G12–G14 work. The checkout SHA was unavailable through GitHub; all 44 uniquely cited files match reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` and working content. New guides connect controlled compilation/private query lifecycle/bounded evidence, fixed-index complete-section retrieval, shared ETL selection/validation/partial-write behavior, and comprehensive source/time/null/severity/provenance mappings. Only metadata and fabricated inert examples are published; no corpus procedures, real datasets or runtime captures enter site/search. Investigation Tools has two children and no generated index; Glue is the substantive linked G17 parent of G18. Prior twenty-four articles, provenance/approval states and approved asset bytes are unchanged. Retained Glue documentation overstates local/Spark App/WAF blank-line parity; the new guide follows current source and preserves retained text. G19 onward and full API/symbol/reference/operations remain planned. No client/corpus validator/normalizer/evaluator execution, cloud calls, migration or publication is introduced.

G19–G21 add Developer Scripts, Evaluation Pipeline and Evidence and Judgment, locally implemented pending user review and not published. Reviewed 2026-12-03 at clean dev checkout `69a845542dfa7ad75f0f49fe9af50d545af075e1`, containing reviewed G15–G18. GitHub could not resolve the checkout; all 22 unique cited files agree with reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, HEAD and working source. Exactly 31 authored/indexed articles now complete the planned G01–G21 guide set, not exhaustive documentation. G19 traces the limited manual-client/session/transport surface; G20 separates application, operator SDK and private artifact lanes; G21 follows owned audit/private projection, causal terminal pairs, deterministic checks, strict judging and partial artifact persistence. All examples are newly fabricated; no questions with keys, real answers/evidence/reports, credentials, corpus procedures or private model content are copied into site/search. All prior 28 article bytes/provenance/approval labels remain unchanged. Walkthroughs, API/contract/symbol/security/operations/decisions remain planned. No client/evaluator/help/import, paid baseline, report generation, AWS/model/application call, deployment or publication was performed; source review is not calibration, parity or security certification. Existing dependency/privacy/license/publication-trigger gates, stopped QA/Cognito work, inactive fault helper and sidebar reflow remain unchanged.

Dated slice paragraphs above retain historical future-work statements; the current guide completion status is G01–G21.

W01 Password and Session is locally implemented pending user review and not published, reviewed 2026-12-03 at clean dev checkout `fe67a32a0605c5591dff334b4ce8339f4e525295`. The unavailable remote checkout is distinguished from reachable citation ref `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, with all 34 referenced source files checked identical. Exactly 32 authored/indexed articles now include G01–G21 plus this first Execution Walkthrough; W02–W10 and full API/contract/symbol/security/operations/decisions remain planned. W01 adds an isolated typed 50-interaction register, 78 complete fictional boundary/state views, four phases and a page-local numbered directional overlay on the unchanged System Overview image. Its 25 hotspots/geometry, eight canonical assets/downloads, shared viewer and prior 31 article bytes/provenance/approval labels remain unchanged. Native narrative/disclosures provide full SSR/no-JavaScript content; synthetic payloads are excluded from Pagefind. The overlay is not embedded in canonical downloads. No credential/session/capture loading, auth/runtime execution, sign-in, cloud call, simulator, deployment or publication is introduced. Source-derived fictional success is not verification, deployed parity or security certification; prior publication/privacy/license/dependency/trigger-isolation, stopped-QA/Cognito, inactive-helper and sidebar-reflow gates remain.

Later reference tooling is selected in principle: TypeDoc JSON plus supplemental compiler extraction; Griffe static extraction with dynamic inspection disabled; reviewed OpenAPI with Scalar and live Try it disabled. None is installed or implemented in this slice. Canonical module/scope/name identity and separate extracted/reviewed states remain required. No API specification, complete module reference, coverage percentage or complete technical reference coverage is claimed.

## Navigation and Page Ownership

The nine top-level sections are Project Overview, Architecture, System Guides, Execution Walkthroughs, **API Reference**, Code Reference, Security, Setup and Operations, and Design Decisions. The site entry introduces the actual project and leads directly into documentation; it is not a separate marketing site.

Code Reference branches into **Contracts and Types, Infrastructure (CDK), Frontend, Lambda, Glue, Developer Scripts, and Evaluation**. Contracts and Types is a cross-domain discovery index, not a second home for copied definitions. Module pages own canonical symbol entries, with links from concept indexes, guides and walkthroughs.

- A guide explains the system and its guarantees/limits; a walkthrough follows a concrete synthetic execution; API Reference owns HTTP operation/wire contracts; a module reference explains implementation definitions and behavior. These are connected views, not repeated full manuals.
- API Reference now owns the hand-authored, source-reviewed OpenAPI description and local inert H01–H07 operation views: all nineteen currently mapped frontend operations, including optional enabled-dev-only Google routes. This is not automated source extraction or deployed validation. C00 links to that existing HTTP reference and real source owners; canonical module pages remain planned. Contracts and Types does not duplicate HTTP schemas or an endpoint catalog.
- One meaningful source module normally owns one page with anchored interface/type/function entries. Group navigation folders without creating empty intermediate pages. Shared definitions stay with their defining source module.
- Types with the same name but different owners get separate identities. Imported shared definitions link to their owner; aliases explain derivation; independently defined wire shapes document compatibility rather than claiming synchronization.
- Preserve meaningful internal definitions, inferred schemas and component props, not only exports. Record deliberate exclusions for trivial callbacks, empty initializers, tests/mocks, generated output and dependencies. Existing substantial local utilities under `glue/test/` remain in scope despite their folder name.
- A module page includes purpose, source revision, signatures/fields, validation, producers/callers, consumers, transformations, side effects, errors, limits, invariants and related flows as applicable. Do not manufacture defaults or guaranteed callers from type syntax alone.
- Maintain separate extraction coverage and human explanation review. A generated signature is not a reviewed contract. Stable symbol identities include repository path, lexical scope and name; overloaded or merged declarations need explicit anchor handling.
- Current coverage includes locally implemented O01–O03, A01–A07, G01–G21, W01–W10, H00–H07 and C00, with their separate review/provenance notes. Other rows below, including C01–C09 and module reference pages, are **planned**, not drafted/source-reviewed/published. Reuse labels describe available authoring material, not content approval. This is the full destination map, not a requirement to publish every page in the first release.

## Source Register

Aliases keep the page tables readable. `A/` below means `documentation-archive/2026-11-25/Docs/`. Frozen sources must be reconciled against current code; their original relative links retain their original-path semantics. Never copy the archive into public assets/search.

| Alias | Existing authoring source |
| --- | --- |
| CUR | [Current Docs hub](README.md), [architecture](Architecture.md), [setup](Setup.md), [deployment](Deployment.md), [operations](Operations.md), [security](Security.md) and [inventory](Documentation-Inventory.md) |
| ARCH | Frozen [architecture](../documentation-archive/2026-11-25/Docs/Architecture.md), [setup](../documentation-archive/2026-11-25/Docs/Setup.md), [operations](../documentation-archive/2026-11-25/Docs/Operations.md), [security](../documentation-archive/2026-11-25/Docs/Security.md) and [root Docs entry](../documentation-archive/2026-11-25/Docs/README.md) |
| INF | [Infrastructure overview](../infra/README.md), [retained detail](../infra/README.temp), frozen [AI infrastructure](../documentation-archive/2026-11-25/Docs/AIStack/Infra/README.md) and [Frontend stack](../documentation-archive/2026-11-25/Docs/FrontendStack/README.md) |
| AIR | Frozen [AI runtime reference](../documentation-archive/2026-11-25/Docs/AIStack/Runtime-Reference.md) |
| BFR | Frozen [Frontend runtime reference](../documentation-archive/2026-11-25/Docs/FrontendStack/Runtime-Reference.md) |
| AUTH | [Current authentication guide](Guides/Authentication.md), [code-adjacent auth reference](../infra/lambdas/frontend/auth/README.md), frozen [authenticated chat](../documentation-archive/2026-11-25/Docs/FrontendStack/Authenticated-Chat.md) and [authentication HTML flow](../documentation-archive/2026-11-25/Docs/FrontendStack/Authentication-Execution-Flow.html) |
| GOOGLE | [Current login](Guides/Google-Login.md) and [linking](Guides/Google-Linking.md); frozen [login](../documentation-archive/2026-11-25/Docs/FrontendStack/Google-Login.md) and [linking](../documentation-archive/2026-11-25/Docs/FrontendStack/Google-Linking.md) |
| HIST | [Code-adjacent conversation/history/retry/Stop reference](../infra/lambdas/frontend/conversation-history/README.md) |
| ORCH | [Current orchestration guide](Guides/Orchestration.md), frozen [overview](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/README.md) and [Code Guide](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Code-Guide.md) |
| STREAM | Frozen [Request and Streaming](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Request-and-Streaming.md) |
| LOOP | Frozen [Agent Loop and Tools](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Agent-Loop-and-Tools.md) |
| STORE | Frozen [Persistence and Context](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Persistence-and-Context.md) |
| THINK | Frozen [Adaptive Thinking and Private Response Groups](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Adaptive-Thinking.md) |
| STOP | Frozen [Cancellation](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Cancellation.md) |
| TOOLS | [Current investigation-tools guide](Guides/Investigation-Tools.md), frozen [Athena tool](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/AthenaQueryTool/README.md), [RAG tool](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/RAGTool/README.md) and [orchestrator RAG integration](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/RAG-Tools.md) |
| WEB | [Frontend overview](../frontend/README.md), [retained detailed browser guide](../frontend/README.temp), [asset provenance](../frontend/src/assets/README.md) |
| GLUE | [Glue overview](../glue/README.md), [retained detail](../glue/README.temp), schema definitions and Python docstrings |
| CLI | [Scripts overview and examples](../scripts/README.md), [retained transport/auth/error detail](../scripts/README.temp) |
| EVAL | [Evaluation overview](../evaluation/README.md), [retained execution/evidence/judgment detail](../evaluation/README.temp), [case reference](../evaluation/Case-Reference.md) |
| OPS | CUR plus [policy-probe guide](../.github/smoke-tests/resource-policy/README.md), workflow definitions, publisher, validators and package configuration |
| API | [Exact frontend route definitions](../infra/lambdas/frontend/shared/origin-routes.ts), [API/health construct](../infra/lib/stacks/frontend/frontend-api.ts), AUTH, HIST, STREAM, AIR, BFR, WEB and CLI; handler validators, responses and integrations must be reconciled before specifying contracts |
| HISTORY | Frozen [Final Spec](../documentation-archive/2026-11-25/Docs/Final_Spec.md), [AI working spec](../documentation-archive/2026-11-25/Docs/AIStack_Spec-Temp.md), [pre-adaptive end-to-end example](../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/End-to-End-Data-Flow.md), original [full inventory](../documentation-archive/2026-11-25/Docs/Documentation-Inventory.md), [archive manifest](../documentation-archive/2026-11-25/manifest.json) and [logs](../logs.md) |
| HTML-OLD | Root [orchestrator](../Orchestrator_Execution_Flow.html) and [query](../Query_Execution_Flow.html) walkthroughs: visual/structural inspiration only until stale claims are replaced |

Reuse labels: **Adapt** = substantial relevant material; **Expand** = partial/scattered material; **New** = no adequate dedicated page. Every label still requires current-source and publication review. New visuals and synthetic examples are generally missing even where prose can be adapted.

The updated register contains **90 guide/index/API pages and 167 module pages**, including the stylesheet and four local/operator utilities outside the ordinary application-module scan. All 162 non-test `.ts`/`.tsx`/`.py`/`.mjs`/`.cjs` modules found under the listed infrastructure/browser/Glue/scripts/evaluation source areas have a canonical assignment. This checks file assignment only, not symbol completeness or factual prose. Configuration, workflows, schemas, assets, tests and exclusions have separate treatments below. Publish in reviewed stages, not as 257 unfinished placeholders. The eight API pages group operations with stable per-operation anchors; they do not add a standalone documentation page for every endpoint.

## Project Overview Pages

| ID / proposed path | Page and purpose | Reuse | Required updates / missing content |
| --- | --- | --- | --- |
| O01 `/` | SOC Bot: actual product, short purpose, application preview, documentation entry points | Locally implemented; pending user review, not published | Expands the existing root entry in place; approved synthetic/disconnected desktop and mobile figures, source review and real reading paths; no `/index/` route |
| O02 `overview/capabilities/` | Implemented capabilities, boundaries and known limitations | Locally implemented; pending user review, not published | Source-checked implementation/optional/deferred statuses distinct from verification confidence; history/retry/Stop, tool/evidence/session limits and local evaluation |
| O03 `overview/repository/` | Folder responsibilities and suggested reading paths | Locally implemented; pending user review, not published | Source-pinned map covering browser/CDK/runtime, shared compiler/contracts, ETL/local utilities, evaluator, automation and active versus archived documentation |

## Architecture Pages

| ID / proposed path | Page and purpose | Reuse | Required updates / missing content |
| --- | --- | --- | --- |
| A01 `architecture/` | Final system architecture and primary data/request paths | Reviewed locally; not published | Seven-section MDX overview, unchanged approved diagram/inspector, source-pinned boundaries and deployment shape; source design is not live-state evidence |
| A02 `architecture/stacks/` | Shared foundation and six environment application stacks; dependencies and retained resources | Locally implemented; pending user review, not published | Source-reconciled ownership/lifecycle matrix; explicit dependencies versus operational prerequisites; Data -> AI -> Frontend order |
| A03 `architecture/environments/` | Local preview, AWS dev and AWS demo | Locally implemented; pending user review, not published | Four-surface comparison covering docs/Vite/dev/demo, source configuration, state, viewer gate, Google and release limits |
| A04 `architecture/request-boundaries/` | Browser -> CloudFront -> API -> authorizer -> handlers; private Lambda invocation | Locally implemented; pending user review, not published | All 19 method/path entries; origin/session/ownership checks, private tools and current-versus-historical ingress; S01/C08/API Reference still planned |
| A05 `architecture/storage/` | S3 prefixes, auth/history tables, indexes, leases, projections and lifetimes | Locally implemented; pending user review, not published | Cross-service storage/access map, structural item keys, safe projections, consistency/recovery and lifetime limits |
| A06 `architecture/data-pipeline/` | Raw sources -> Glue -> catalog/Lake Formation -> Athena -> bounded evidence | Locally implemented; pending user review, not published | Four-source contracts and focused editable pipeline visual; source/date replacement, governance and explicit partial-write boundaries |
| A07 `architecture/model-and-tools/` | Application-owned agent loop, model identity, private tools and enforced controls | Locally implemented; pending user review, not published | Current model/prompt/thinking, six private tools, enforced limits, recovery/finalization and public/private boundaries |

## System Guide Pages

| ID / proposed path | Page and purpose | Reuse | Required updates / missing content |
| --- | --- | --- | --- |
| G01 `guides/infrastructure/` | Infrastructure implementation: App/context → Props → constructs/helpers → references, configuration and authority | Locally implemented; pending user review, not published | Trace query-window propagation and AI-to-Frontend references; distinguish ordering, permissions, packaging and prerequisites. Link A02 for resource ownership and operations for executable procedures |
| G02 `guides/authentication/` | BFF sessions, password accounts, authorizer and ownership | Locally implemented; pending user review, not published | Shared proof/admission, first-use state, fixed session/version, lifecycle and partial-outcome mechanics; substantive parent article |
| G03 `guides/authentication/google-login/` | Optional Google login, transaction proof and collision policy | Locally implemented; pending user review, not published | Dedicated Cognito client, one-time browser proof, collision guard and fresh discovery; activation commands remain in repository guidance |
| G04 `guides/authentication/google-linking/` | Explicit linking, fresh proof, no-op/conflict and recovery | Locally implemented; pending user review, not published | Original-session/two-proof binding, durable phases, no-op/partial outcomes and bounded administrator reconciliation; no repair recipe |
| G05 `guides/frontend/` | Browser composition, routes, pages and state ownership | Locally implemented; pending user review, not published | Connected App/routing → hooks/clients map, retained private tree and exact publication entries; disconnected Vite is not AWS dev |
| G06 `guides/frontend/account-isolation/` | Generations, verification gates, cross-tab invalidation and stale-result fencing | Locally implemented; pending user review, not published | Separate pause/invalidation lanes, notification/focus fallback, server comparison and delayed-cookie limits; dated observations remain narrow |
| G07 `guides/frontend/chat-history/` | Composer, streaming, saved messages, pagination, explicit retry and Stop | Locally implemented; pending user review, not published | Static source-linked coordination flow and type handoffs; exact retry, no-submission, partial/saved answers and Stop outcomes stay distinct |
| G08 `guides/frontend/rendering/` | Answer Markdown, components, links, theme, accessibility and assets | Locally implemented; pending user review, not published | Inert synthetic examples, actual URL/HTML/image policy, component props, motion and asset provenance; source review is not accessibility certification |
| G09 `guides/orchestrator/` | Admission -> context -> model/tools -> durable completion | Locally implemented; pending user review, not published | Source-linked lifecycle/type map, replay versus acquisition, independent outcome/cleanup facts and explicit dev logging exception; inactive fault helper stays disconnected |
| G10 `guides/orchestrator/request-streaming/` | Admission, request validation, public NDJSON and disconnect/error handling | Locally implemented; pending user review, not published | Layer-specific checks, public event fields/producers/consumers, text timing, framing and distinct server/client deadlines; inert synthetic public shapes only |
| G11 `guides/orchestrator/agent-loop/` | Tool proposal, validation, execution, deadlines and budget | Locally implemented; pending user review, not published | Complete response/preparation before sequential dispatch, shared logical allowance, context headroom, query checkpoints/RAG recovery and durable halt/fresh finalization |
| G12 `guides/orchestrator/persistence-context/` | Owned items, attempts, evidence, summaries and compaction | Locally implemented; pending user review, not published | Owned admission, audit/HIST/TURN/summary boundaries, evidence selection and entry-only compaction |
| G13 `guides/orchestrator/private-responses/` | Native model exchange, private groups, exact input encoding and public projections | Locally implemented; pending user review, not published | Complete native groups, atomic public linkage, json_text_v1 domain/bounds and safe reader projections |
| G14 `guides/orchestrator/retry-stop/` | Durable retry and cooperative attempt-scoped cancellation | Locally implemented; pending user review, not published | Advisory GET preparation then POST, exact-attempt intent/monitoring and browser/remote outcome distinctions |
| G15 `guides/investigation/query-tool/` | Describe/query/aggregate/status/cancel, compilation and bounded results | Locally implemented; pending user review, not published | Controlled compiler/private start-status-cancel, UTC/NULL/scalar semantics, exact result bounds and separate authority/deadline controls |
| G16 `guides/investigation/playbooks/` | Allowlisted corpus/index, retrieval, section extraction and orchestrator integration | Locally implemented; pending user review, not published | Fixed-index metadata/discovery, exact complete Markdown sections, licensing/read/envelope bounds and independent adapter validation |
| G17 `guides/glue/` | Job/configuration, source routing, validation, partition writes and failure behavior | Locally implemented; pending user review, not published | Connected config/read/classify/typed-frame/date-threshold/write lifecycle; local/Spark differences, packaging/IAM and partial replacement limits |
| G18 `guides/glue/source-formats/` | App/WAF/VPC/CloudTrail inputs, common fields, mappings, severity, provenance and quarantine | Locally implemented; pending user review, not published | Complete common/source column mappings, required/optional/null checks, units/time, provenance, exact severity precedence and inert examples |
| G19 `guides/developer-scripts/` | API/chat clients, private sessions, requests, streaming and errors | Locally implemented; pending user review, not published | Explicit action/flag/body/session transitions, bounded transport/rendering, one shared illustrative sequence and manual-client versus browser/evaluator limits |
| G20 `guides/evaluation/` | Cases -> session-bound execution -> durable evidence -> judgment -> report | Locally implemented; pending user review, not published | Substantive Evaluation parent; staged semantic figure with application/SDK/private-artifact lanes, pinned session and sequential stage/halt boundaries |
| G21 `guides/evaluation/evidence-judgment/` | Deterministic evidence checks, private-record validation, judge rubric and artifacts | Locally implemented; pending user review, not published | Owned audit/private projection, terminal pairing, complete judge bundle/strict references, descriptive totals and sticky partial-artifact failure |

## Execution Walkthrough Pages

Each page needs a new current visual sequence, numbered source-linked steps, inert synthetic inputs/outputs and explicit failure/uncertain branches. Existing illustrations are authoring aids, not evidence that the new sequence was exercised live.

| ID / proposed path | Execution followed | Reuse | Required updates / missing content |
| --- | --- | --- | --- |
| W01 `walkthroughs/password-session/` | Password login -> session cookie -> protected request -> sign-out | Locally implemented; pending user review, not published | Fifty source-reviewed interactions, isolated canonical-image overlay and 78 complete fictional views; fixed session/version/ownership/logout distinctions, no real tokens/cookies or execution |
| W02 `walkthroughs/google-return/` | Signed-out Google departure -> callback -> verified browser return; linking as distinct branch | Locally implemented; pending user review, not published | 52 numbered source-linked interactions, 132 complete fictional views, separate login/linking proof and outcome branches; no live sign-in or recovery |
| W03 `walkthroughs/account-switch/` | Account A tab -> cookie transition -> invalidation/check -> account B or signed-out view | Locally implemented; pending user review, not published | Two-tab timeline with full fictional state/contract objects, routine-check contrast and invalidation/late-result limits; no new live race proof |
| W04 `walkthroughs/chat-turn/` | Question -> admission/lease -> model/tool work -> persisted public answer -> stream/history | Locally implemented; pending user review, not published | One current adaptive native query exchange, separate admission/append boundaries, complete private/public transactions and saved history; historical root HTML unchanged |
| W05 `walkthroughs/query/` | Typed tool input -> compiler -> Athena submission/status -> bounded evidence -> model result | Locally implemented; pending user review, not published; source-linked complete inline synthetic execution | New known/unknown-dispatch, cancellation and truncated-result branches; no arbitrary SQL example masquerading as accepted input |
| W06 `walkthroughs/playbook-retrieval/` | Intent -> validated tool operation -> indexed object/section -> evidence/guidance | Locally implemented; pending user review, not published; source-linked complete inline synthetic execution | New corpus/index/version and exact heading trace; safe attributed excerpts only after review |
| W07 `walkthroughs/retry/` | Saved failed turn -> preparation GET -> explicit chat POST -> new attempt/replay | Locally implemented; pending user review, not published; source-linked complete inline synthetic execution | New scope-gated/no-submission and replay branches; retained helper is inactive; saved-retry timing remains inconclusive |
| W08 `walkthroughs/stop/` | Acquired attempt -> Stop intent -> cooperative observation -> durable terminal state | Expand: STOP, HIST, STREAM, WEB | Completion-vs-cancellation ordering, disconnect and unavailable/unconfirmed outcomes |
| W09 `walkthroughs/normalization/` | Synthetic raw record -> source normalizer -> validation/provenance -> Parquet or quarantine | New: GLUE, INF | Full source-linked transform example and partial-write scenario; no claim local JSONL proves cloud parity |
| W10 `walkthroughs/evaluation/` | Synthetic case -> pinned session -> owned audit evidence -> validation/judge -> report | New: EVAL, THINK | New artifacts/identity timeline; sanitized schema-only examples, no actual hidden expected answers |

## API Reference Pages

API Reference answers how to call an HTTP operation and interpret its result. Public-facing means the application's browser/client HTTP surface, not unauthenticated or unrestricted access. Do not publish real deployment server addresses, credentials or cookie values. Record dev/demo availability, origin/session checks and optional Google activation explicitly.

Each operation needs a stable operation ID/anchor, method/path, purpose, authentication/browser requirements, expected-user binding where applicable, headers, path/query parameters, body constraints, response media types/schemas/examples, status/error families and side effects. Include cookie issuance/clearing, redirects and no-body responses where applicable, rather than pretending all operations return ordinary JSON. Separate pre-handler gateway/authorizer failures, pre-stream JSON errors and errors/terminal outcomes after streaming has begun. Examples must be inert and synthetic; reuse one command block where shell syntax agrees.

The existing canonical OpenAPI description owns reusable HTTP wire schemas/examples and H01–H07 operation views for all nineteen mapped operations, including optional enabled-dev-only Google. Keep source and specification reconciled: TypeScript types alone do not describe runtime validation, gateway failures, HTTP headers or cookie/redirect behavior. The dated H01–H07 records describe their local checks; neither this map nor C00 certifies generated parity or deployed behavior.

| ID / proposed path | Page and operation coverage | Reuse | Required updates / missing content |
| --- | --- | --- | --- |
| H00 `api/` | Overview and conventions: API groups, environments, authentication/origin rules, errors, limits, examples and compatibility boundaries | Expand: API, CUR, AUTH, CLI | New OpenAPI authoring plan and operation/schema ownership; cross-link C08/module definitions. Identify any legacy AI HTTP surface separately after source review, not as an interchangeable authenticated frontend route |
| H01 `api/authentication-sessions/` | Authentication and sessions: `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout` | Adapt: API, AUTH, BFR, WEB, CLI | New formal operations/schemas, cookie lifecycle, verified session projection, no-body logout and unknown-outcome/error distinctions; no browser Cognito bearer-token flow invented |
| H02 `api/account-registration-recovery/` | Account registration and recovery: `POST /api/auth/signup`, `POST /api/auth/confirm-signup`, `POST /api/auth/resend-confirmation`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `POST /api/auth/change-password` | Adapt: API, AUTH, CLI, WEB | New formal inputs/responses/errors, authenticated change vs recovery, anti-enumeration responses and changed-password/revocation-unconfirmed outcomes; no secret examples |
| H03 `api/google-login-linking/` | Google login and linking: `GET /api/auth/google/start`, `GET /api/auth/google/callback`, `POST /api/auth/link/google/start`, `GET /api/auth/link/google/callback` | Adapt: API, GOOGLE, AUTH, WEB | New optional dev-only operation definitions, bound state/query/cookies, JSON linking start vs browser redirects, allowlisted result hints and distinct failure/partial outcomes. These inbound routes are not outbound webhook callbacks |
| H04 `api/chat-streaming/` | Chat and streaming: `POST /api/chat` | Adapt: API, STREAM, AIR, AUTH, WEB, CLI | New request/error schemas and NDJSON event catalog with synthetic framed examples, acquired attempt, heartbeat/activity/text and terminal outcomes; document actual event names from source, replay, truncation, disconnect and error framing, not SSE or a single JSON response |
| H05 `api/conversations-messages/` | Conversations and messages: `GET /api/conversations`, `GET /api/conversations/{conversationId}/messages` | Adapt: API, HIST, WEB, CLI | New list/message/status/cursor schemas, snapshot/pagination rules, owner checks, empty-result behavior, private-field exclusions and safe failures |
| H06 `api/retry-cancellation/` | Retry and cancellation: `GET /api/conversations/{conversationId}/turns/{turnId}/retry`, `POST /api/conversations/{conversationId}/turns/{turnId}/cancel` | Adapt: API, HIST, STORE, STOP, WEB | New preparation/eligibility and exact-attempt intent/receipt contracts. Preparation GET is read-only; submission uses H04, not an invented retry POST. A Stop 202 is intent, not confirmed provider termination |
| H07 `api/health/` | Health: `GET /api/health` | Expand: API, CLI | New origin-protected generic health response and failure descriptions; no session/data/model readiness or end-to-end dependency-check claim |

The operation list above assigns all **19 method/path entries** in the inspected frontend route definitions exactly once, including the four conditional Google routes. This is a planning coverage check, not a completed OpenAPI specification or proof every response/schema has been reviewed. Recheck CDK integrations, route parsers, handlers and browser/Python consumers together during authoring.

Private query/RAG Lambda invocations are not HTTP routes and must not be fabricated as REST paths. Their operation contracts remain in G15/G16, C05/C06 and their module pages; H00 links to those boundaries. Any documented legacy AI HTTP operation needs a clearly separate compatibility subsection on H00 after access/identity review, not an unmarked entry in the normal frontend operation groups.

The future public documentation is read-only: disable live Try it execution, do not establish application sessions, embed live server endpoints or issue AWS/model/application requests. A specification download and copyable synthetic examples are acceptable only after publication review. No live execution playground, generated SDK, new API route or runtime behavior change is part of this content plan.

## Code Reference Index Pages

| ID / proposed path | Page | Existing material and missing work |
| --- | --- | --- |
| [R00 `reference/`](../website/docs/reference/index.mdx) | Global module/symbol discovery index | Locally implemented, pending review, not published: 171 reconciled modules and 58 selected symbols; domain/language/kind filters; detailed pages and full extraction remain planned |
| [R01 `reference/infrastructure/`](../website/docs/reference/infrastructure/index.mdx) | Infrastructure module index | Locally implemented: 36 registry-owned modules, selected source-backed construction/Props relationships. Detailed module pages remain planned |
| R02 `reference/frontend/` | Browser module index | WEB source maps; new hooks/components/transport links |
| R03 `reference/lambda/` | Lambda module index | AUTH, HIST, ORCH, TOOLS; group auth/Google, shared admission, history, orchestrator, query and RAG |
| R04 `reference/glue/` | Glue module index | GLUE; new schema/transform/config/local-utility links |
| R05 `reference/scripts/` | Developer-script module index | CLI; three canonical modules and import relationships |
| R06 `reference/evaluation/` | Evaluation module index | EVAL; execution/evidence/judge/report relationships and safe schema links |

### Contracts and Types

C00 is locally implemented; C01–C09 are planned concept indexes, not existing destinations. Detailed implementation fields/signatures belong on the planned canonical module pages registered below; HTTP wire schemas and operation semantics already live in API Reference and its hand-authored OpenAPI description. Include producer -> validator -> storage/wire -> consumer relationships and transformation links, with exact source/scope-qualified names. Do not duplicate entire definitions or imply matching names establish matching semantics.

| ID / proposed path | Concept index | Canonical owners to connect | Reuse and missing work |
| --- | --- | --- | --- |
| [C00 `reference/contracts/`](../website/docs/reference/contracts/index.mdx) | Contract discovery and relationship legend | Real defining sources and existing API/guides/walkthroughs; module pages remain planned | Locally implemented, pending review, not published; selected source-backed imports/inference, independent shapes and validated projections |
| C01 `reference/contracts/authentication/` | Sessions, user state, account scopes and OAuth transactions | Auth contracts/config/sessions/user-state; Google transaction/link-state; browser accountScope/useSession | AUTH, GOOGLE, WEB; new consolidated producer/consumer and identity-vs-hint matrix |
| C02 `reference/contracts/conversations/` | Conversation metadata, public messages, status, retry/Stop and cursors | history-records/store; history contracts/message-contracts/retry-contracts/cancel-contracts; shared policies; browser API/hooks | STORE, HIST, WEB; new stored -> public response -> browser transformation links |
| C03 `reference/contracts/chat-streaming/` | Chat request, admitted context, public events and errors | shared chat-request; orchestrator contracts/stream; browser chat/http; Python clients | STREAM, AUTH, CLI; new wire/consumer compatibility map distinct from private provider streams |
| C04 `reference/contracts/investigation/` | Tool calls/results, evidence, model groups and context | orchestrator contracts/history-records/response-events/model-input/private-json; evaluator private_records/evidence | LOOP, STORE, THINK, EVAL; new public/private/reader compatibility map |
| C05 `reference/contracts/query/` | Query/filter/result/catalog and validation diagnostics | query-contract; catalog-schema; tool-validation + JSON contract; query results/handler; orchestrator tools; evaluator diagnostics | TOOLS, LOOP; new constraints, numeric/null/provenance and safe-diagnostic relationships |
| C06 `reference/contracts/playbooks/` | Index, document/section, retrieval request/result and adapter | RAG index-contract/contracts/markdown-sections; corpus; rag-tools; validator | TOOLS; new metadata vs runtime Markdown vs extracted section relationships |
| C07 `reference/contracts/normalization/` | Job config, common/source rows, provenance and rejects | Glue config/schemas/transforms/validation/routing/severity; CDK catalog-schema | GLUE; new Python-to-Parquet-to-catalog field map; no claim schemas are automatically equivalent |
| C08 `reference/contracts/http-api/` | HTTP contract discovery and implementation-to-operation links, not a second endpoint/schema catalog | H00-H07 and their existing hand-authored OpenAPI operations/schemas; origin-routes, auth/http/handler, history handler/contracts, chat handler/stream and frontend API clients | API; link wire contracts to canonical implementation definitions/validators/consumers and identify private/legacy boundaries; detailed HTTP semantics stay in API Reference |
| C09 `reference/contracts/evaluation/` | Case input, execution/evidence/judgment/report and private-record projection | evaluation run/common/api/evidence/private_records/judge/report; case/prompt files as reviewed schema inputs | EVAL; new synthetic schema catalog without actual hidden keys or reports |

### Module Page Register

Each following row assigns **one module destination**; current authored-status notes override the original planned baseline. The first column is its slug under that table's route prefix; the source link identifies its canonical owner. Slash-containing slugs create navigation subgroups, not additional implied pages. Shared reference requirements above apply to every row: selected function mentions in old docs do not constitute complete coverage.

For every row, **missing work includes full symbol extraction, internal/inline/inferred contract coverage, reviewed explanations, callers/consumers, error/side-effect documentation and source/flow cross-links**. The topic column adds module-specific emphasis. Reuse aliases identify candidate prose only. These tables are a source-file assignment baseline; future extraction must reconcile added/renamed modules and record symbol-level exclusions instead of claiming completeness from this register.

#### Infrastructure: prefix `reference/infrastructure/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `application` | [soc-bot.ts](../infra/bin/soc-bot.ts) | Locally authored composition reference; visual approval pending |
| `shared/environment` | [environment.ts](../infra/lib/shared/environment.ts) | INF: environment identity, names and ARN helpers |
| `foundation/stack` | [cicd-foundation-stack.ts](../infra/lib/stacks/cicd-foundation/cicd-foundation-stack.ts) | Locally authored selected constructor/environment/logging composition; visual approval pending |
| `foundation/policies` | [policy-statements.ts](../infra/lib/stacks/cicd-foundation/policy-statements.ts) | Locally authored ten selected builders and shared inputs/ceilings; helper exclusions retained; visual approval pending |
| `data/stack` | [data-stack.ts](../infra/lib/stacks/data/data-stack.ts) | Locally authored class/constructor composition with supporting Athena/location settings; visual approval pending |
| `data/glue` | [application-glue.ts](../infra/lib/stacks/data/application-glue.ts) | Locally authored selected constructor responsibilities and complete job/partition examples; helper excluded; visual approval pending |
| `data/athena` | [application-athena.ts](../infra/lib/stacks/data/application-athena.ts) | INF/TOOLS: workgroup, results and byte controls |
| `data/lake-location` | [lake-formation-location.ts](../infra/lib/stacks/data/lake-formation-location.ts) | CUR/INF: registration authority, dependencies and ownership |
| `ai/stack` | [ai-stack.ts](../infra/lib/stacks/ai/ai-stack.ts) | Locally authored class/constructor composition with supporting history configuration; visual approval pending |
| `ai/history` | [chat-history.ts](../infra/lib/stacks/ai/chat-history.ts) | INF/STORE: table/index/retention and access patterns |
| `ai/orchestrator` | [chat-orchestrator.ts](../infra/lib/stacks/ai/chat-orchestrator.ts) | INF/ORCH: runtime environment, routes, policies and logs |
| `ai/query-tool` | [athena-query-tool.ts](../infra/lib/stacks/ai/athena-query-tool.ts) | Locally authored construct configuration/identity scope with supporting grant relationships; helper excluded; visual approval pending |
| `ai/query-contract` | [query-contract.ts](../infra/lib/stacks/ai/query-contract.ts) | TOOLS/LOOP: runtime compiler/types despite CDK-folder location; query Lambda index links here, no duplicate page |
| `ai/rag-tool` | [rag-tool.ts](../infra/lib/stacks/ai/rag-tool.ts) | INF/TOOLS: private invocation, bucket keys, config and logs |
| `ai/lake-grants` | [lake-formation-grants.ts](../infra/lib/stacks/ai/lake-formation-grants.ts) | CUR/INF: exact database/table grants and provisioning prerequisites |
| `frontend/stack` | [frontend-stack.ts](../infra/lib/stacks/frontend/frontend-stack.ts) | INF/BFR: composition, dependencies and output ownership |
| `frontend/hosting` | [frontend-hosting.ts](../infra/lib/stacks/frontend/frontend-hosting.ts) | INF/WEB: private hosting, cache, distribution and route serving |
| `frontend/origin-access` | [frontend-origin-access.ts](../infra/lib/stacks/frontend/frontend-origin-access.ts) | INF/AUTH: secret/policy and distribution-to-origin boundaries |
| `frontend/waf` | [frontend-waf.ts](../infra/lib/stacks/frontend/frontend-waf.ts) | CUR/INF: allowlist and rule behavior/limitations |
| `frontend/identity` | [frontend-identity.ts](../infra/lib/stacks/frontend/frontend-identity.ts) | AUTH/GOOGLE: user pool/password client lifecycle and settings |
| `frontend/auth-storage` | [auth-storage.ts](../infra/lib/stacks/frontend/auth-storage.ts) | AUTH: session/transaction storage and retention |
| `frontend/auth` | [frontend-auth.ts](../infra/lib/stacks/frontend/frontend-auth.ts) | AUTH: auth Lambda environment, invocation and permissions |
| `frontend/google` | [frontend-google-login.ts](../infra/lib/stacks/frontend/frontend-google-login.ts) | GOOGLE: optional client/provider/trigger/secret wiring |
| `frontend/api` | [frontend-api.ts](../infra/lib/stacks/frontend/frontend-api.ts) | AUTH/BFR: API, origin authorizer, methods and admission |
| `frontend/chat` | [frontend-chat.ts](../infra/lib/stacks/frontend/frontend-chat.ts) | AUTH/AIR: streaming integration and trusted forwarding |
| `frontend/history` | [conversation-history.ts](../infra/lib/stacks/frontend/conversation-history.ts) | HIST/INF: history/retry/Stop integration and reader permissions |
| `shared/chat-request` | [chat-request.ts](../infra/lib/shared/chat-request.ts) | STREAM/HIST: shared request schema and inferred type |
| `shared/retry-policy` | [retry-policy.ts](../infra/lib/shared/retry-policy.ts) | STORE/HIST: eligibility, canonical request and status relationships |
| `shared/cancel-policy` | [cancel-policy.ts](../infra/lib/shared/cancel-policy.ts) | STOP/HIST: availability, control schema and invariants |
| `shared/catalog-schema` | [catalog-schema.ts](../infra/lib/shared/catalog-schema.ts) | TOOLS/GLUE: table/column definitions and source mappings |
| `shared/tool-validation` | [tool-validation.ts](../infra/lib/shared/tool-validation.ts), [JSON contract](../infra/lib/shared/tool-validation-contract.json) | LOOP/EVAL: shared diagnostic format and validation; JSON has an anchored schema entry, not a second competing definition |
| `tools/playbook-validator` | [validate-playbook-index.ts](../infra/bin/validate-playbook-index.ts) | Locally authored selected validator functions and CLI; internal helpers excluded, visual approval pending |
| `tools/policy-validator` | [validate-policies.cjs](../infra/scripts/validate-policies.cjs) | Locally authored compact static-check/live-mode reference; neither mode executed; visual approval pending |
| Excluded from authoring: historical `tools/resource-policy-probe` candidate | [run.py](../.github/smoke-tests/resource-policy/run.py) | Approved 2026-12-13 exclusion: no Code Reference page; existing operational README remains context. Historical candidate/source preserved, not an authoring task |

The `shared/` subgroup above follows actual defining modules under `infra/lib/shared/`; it does not imply those definitions are infrastructure-only. C01-C09 and consumer indexes expose their runtime usage. Query compilation's unusual physical location is made explicit rather than silently relocating its documentation twice.

#### Frontend: prefix `reference/frontend/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `main` | [main.tsx](../frontend/src/main.tsx) | WEB: browser bootstrap and root mount |
| `app` | [App.tsx](../frontend/src/App.tsx) | WEB: authenticated workspace lifetime, routing and locks |
| `routing` | [routing.ts](../frontend/src/routing.ts) | WEB: parsing, remembered selection and navigation guards |
| `auth/account-scope` | [accountScope.ts](../frontend/src/auth/accountScope.ts) | WEB/AUTH: generations, abort/verification and minimal cross-tab notifications |
| `auth/use-session` | [useSession.ts](../frontend/src/auth/useSession.ts) | WEB: authoritative restoration, focus/visibility checks, callback epoch and same-account retention |
| `auth/use-auth-action` | [useAuthAction.ts](../frontend/src/auth/useAuthAction.ts) | WEB: scoped mutation and pending action ownership |
| `auth/use-google-departure` | [useGoogleDeparture.ts](../frontend/src/auth/useGoogleDeparture.ts) | WEB/GOOGLE: external navigation and departure locks |
| `api/http` | [http.ts](../frontend/src/api/http.ts) | WEB/AUTH: fixed routes, bounded JSON, error distinctions and stale-scope fences |
| `api/auth` | [auth.ts](../frontend/src/api/auth.ts) | WEB/AUTH: password/session payload validators and action calls |
| `api/google` | [google.ts](../frontend/src/api/google.ts) | WEB/GOOGLE: configuration/start/link boundaries |
| `api/chat` | [chat.ts](../frontend/src/api/chat.ts) | WEB/STREAM: NDJSON framing, public events and outcome parsing |
| `api/conversations` | [conversations.ts](../frontend/src/api/conversations.ts) | WEB/HIST: list validation and cursor transport |
| `api/messages` | [messages.ts](../frontend/src/api/messages.ts) | WEB/HIST: saved-message/status validation and pagination |
| `api/retry` | [retry.ts](../frontend/src/api/retry.ts) | WEB/HIST: preparation response, no implicit submission |
| `api/cancel` | [cancel.ts](../frontend/src/api/cancel.ts) | WEB/STOP: exact attempt request and receipt |
| `chat/use-chat` | [useChat.ts](../frontend/src/chat/useChat.ts) | WEB: send/retry/Stop state, scope/selection ownership and deferred recovery |
| `chat/title` | [title.ts](../frontend/src/chat/title.ts) | WEB, expand: local title derivation and display bounds |
| `history/use-conversations` | [useConversations.ts](../frontend/src/conversations/useConversations.ts) | WEB/HIST: list lifecycle, pagination and stale reads |
| `history/use-messages` | [useMessages.ts](../frontend/src/conversations/useMessages.ts) | WEB/HIST: scoped saved-message reads and deferred refresh |
| `pages/login` | [LoginPage.tsx](../frontend/src/pages/LoginPage.tsx) | WEB: sign-in and Google departure |
| `pages/public-account` | [PublicAccountPage.tsx](../frontend/src/pages/PublicAccountPage.tsx) | WEB: signup/confirmation/recovery/reset forms and outcome state |
| `pages/account` | [AccountPage.tsx](../frontend/src/pages/AccountPage.tsx) | WEB: password/link actions and partial outcomes |
| `pages/auth-result` | [AuthResultPage.tsx](../frontend/src/pages/AuthResultPage.tsx) | WEB/GOOGLE: result hints, URL cleanup and verified navigation |
| `pages/chat` | [ChatPage.tsx](../frontend/src/pages/ChatPage.tsx) | WEB: workspace composition, transcript/composer and responsive state |
| `pages/preview-transcript` | [PreviewTranscript.tsx](../frontend/src/pages/PreviewTranscript.tsx) | WEB: disconnected preview fixtures, not live API behavior |
| `components/answer` | [Answer.tsx](../frontend/src/components/Answer.tsx) | WEB: Markdown/link policy and safe rendering |
| `components/transcript` | [Transcript.tsx](../frontend/src/components/Transcript.tsx) | WEB: messages, status, retry/Stop and scroll behavior |
| `components/composer` | [Composer.tsx](../frontend/src/components/Composer.tsx) | WEB: draft/input/submission props and disabled states |
| `components/progress-status` | [ProgressStatus.tsx](../frontend/src/components/ProgressStatus.tsx) | WEB: compact public progress/activity presentation |
| `components/conversation-sidebar` | [ConversationSidebar.tsx](../frontend/src/components/ConversationSidebar.tsx) | WEB: list selection and pagination |
| `components/auth-layout` | [AuthLayout.tsx](../frontend/src/components/AuthLayout.tsx) | WEB: shared account-page layout and props |
| `components/auth-fields` | [AuthFields.tsx](../frontend/src/components/AuthFields.tsx) | WEB: field/password controls and validation presentation |
| `components/google-button` | [GoogleButton.tsx](../frontend/src/components/GoogleButton.tsx) | WEB/GOOGLE: departure action and approved artwork |
| `components/brand` | [Brand.tsx](../frontend/src/components/Brand.tsx) | WEB: shared brand component and props |
| `styles` | [styles.css](../frontend/src/styles.css) | WEB: theme/layout tokens and state classes; anchored stylesheet reference, not a function inventory |
| `tools/publisher` | [publish.mjs](../frontend/scripts/publish.mjs) | WEB/OPS: output/asset checks, upload order, preserved hashes and invalidation limits |

#### Lambda Admission and Password Auth: prefix `reference/lambda/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `admission/origin-authorizer` | [handler.ts](../infra/lambdas/frontend/origin-authorizer/handler.ts) | AUTH: route-specific origin/session admission and trusted context |
| `shared/origin-routes` | [origin-routes.ts](../infra/lambdas/frontend/shared/origin-routes.ts) | AUTH/HIST: protected/origin route definitions and exact path parsers |
| `shared/origin-guard` | [origin-guard.ts](../infra/lambdas/frontend/shared/origin-guard.ts) | AUTH: proof extraction, cache and failure behavior |
| `shared/browser-request` | [browser-request.ts](../infra/lambdas/frontend/shared/browser-request.ts) | AUTH: Origin/Fetch Metadata and browser request policy |
| `shared/expected-user` | [expected-user.ts](../infra/lambdas/frontend/shared/expected-user.ts) | AUTH/WEB: optional hint validation vs independently verified identity |
| `auth/handler` | [handler.ts](../infra/lambdas/frontend/auth/handler.ts) | AUTH: dispatch, admission, safe error framing and callback responses |
| `auth/config` | [config.ts](../infra/lambdas/frontend/auth/config.ts) | AUTH: configuration and request budgets |
| `auth/contracts` | [contracts.ts](../infra/lambdas/frontend/auth/contracts.ts) | AUTH: requests, password/email schemas and inferred definitions |
| `auth/http` | [http.ts](../infra/lambdas/frontend/auth/http.ts) | AUTH: trusted request parsing, origin, JSON and headers |
| `auth/errors` | [errors.ts](../infra/lambdas/frontend/auth/errors.ts) | AUTH: bounded error families, status and safe public messages |
| `auth/cookies` | [cookies.ts](../infra/lambdas/frontend/auth/cookies.ts) | AUTH: opaque cookie parsing/issuance/clearing and attributes |
| `auth/cognito` | [cognito.ts](../infra/lambdas/frontend/auth/cognito.ts) | AUTH: provider operations, verification and error mapping |
| `auth/bff` | [bff.ts](../infra/lambdas/frontend/auth/bff.ts) | AUTH: /me, session validation, logout and subject reconciliation |
| `auth/sessions` | [sessions.ts](../infra/lambdas/frontend/auth/sessions.ts) | AUTH: hash-keyed sessions, proof reads and version/expiry checks |
| `auth/user-state` | [user-state.ts](../infra/lambdas/frontend/auth/user-state.ts) | AUTH: application user/version persistence and conditions |
| `auth/login` | [login.ts](../infra/lambdas/frontend/auth/login.ts) | AUTH: password login and confirmed session issuance |
| `auth/registration` | [registration.ts](../infra/lambdas/frontend/auth/registration.ts) | AUTH: signup, confirmation and resend |
| `auth/passwords` | [passwords.ts](../infra/lambdas/frontend/auth/passwords.ts) | AUTH: recovery/reset/change, proof, version increment and uncertain outcomes |

#### Lambda Google Auth: prefix `reference/lambda/auth/google/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `config` | [config.ts](../infra/lambdas/frontend/auth/google/config.ts) | GOOGLE: optional activation/public configuration |
| `login` | [login.ts](../infra/lambdas/frontend/auth/google/login.ts) | GOOGLE: browser login coordination and identity checks |
| `provider` | [provider.ts](../infra/lambdas/frontend/auth/google/provider.ts) | GOOGLE: dedicated-client exchange, verification and Google identity |
| `pre-signup` | [pre-signup.ts](../infra/lambdas/frontend/auth/google/pre-signup.ts) | GOOGLE: native-vs-external trigger and email collision checks |
| `oauth-transactions` | [oauth-transactions.ts](../infra/lambdas/frontend/auth/google/oauth-transactions.ts) | GOOGLE: state/nonce/PKCE, cookies and one-time consumption |
| `link-provider` | [link-provider.ts](../infra/lambdas/frontend/auth/google/link-provider.ts) | GOOGLE: fixed provider operations, secret access and association |
| `link-state` | [link-state.ts](../infra/lambdas/frontend/auth/google/link-state.ts) | GOOGLE: session-bound transactions and recovery ownership |
| `linking` | [linking.ts](../infra/lambdas/frontend/auth/google/linking.ts) | GOOGLE: proof, no-op/conflict, mutation and confirmed revocation |
| `browser-result` | [browser-result.ts](../infra/lambdas/frontend/auth/google/browser-result.ts) | GOOGLE/WEB: allowlisted redirects, outcome categories and independent cookies |

#### Lambda History, Retry and Stop: prefix `reference/lambda/history/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `handler` | [handler.ts](../infra/lambdas/frontend/conversation-history/handler.ts) | HIST: exact route/context dispatch and error handling |
| `contracts` | [contracts.ts](../infra/lambdas/frontend/conversation-history/contracts.ts) | HIST: reader configuration, owned metadata/list input/output |
| `cursor` | [cursor.ts](../infra/lambdas/frontend/conversation-history/cursor.ts) | HIST: bounded owner/environment-bound list continuation |
| `index-read` | [index-read.ts](../infra/lambdas/frontend/conversation-history/index-read.ts) | HIST: GSI query, item validation and list response |
| `message-contracts` | [message-contracts.ts](../infra/lambdas/frontend/conversation-history/message-contracts.ts) | HIST: public message/status/response schema and metadata |
| `message-cursor` | [message-cursor.ts](../infra/lambdas/frontend/conversation-history/message-cursor.ts) | HIST: snapshot sequence, history position and cursor validation |
| `message-read` | [message-read.ts](../infra/lambdas/frontend/conversation-history/message-read.ts) | HIST: owned snapshot reads, bounds and reader statistics |
| `message-status` | [message-status.ts](../infra/lambdas/frontend/conversation-history/message-status.ts) | HIST/STORE: current public status from durable state and safe errors |
| `retry-contracts` | [retry-contracts.ts](../infra/lambdas/frontend/conversation-history/retry-contracts.ts) | HIST: preparation request/response and size bounds |
| `retry-read` | [retry-read.ts](../infra/lambdas/frontend/conversation-history/retry-read.ts) | HIST/STORE: latest-turn eligibility and stable preparation snapshot |
| `cancel-contracts` | [cancel-contracts.ts](../infra/lambdas/frontend/conversation-history/cancel-contracts.ts) | HIST/STOP: exact attempt request and receipt |
| `cancel-write` | [cancel-write.ts](../infra/lambdas/frontend/conversation-history/cancel-write.ts) | HIST/STOP: conditional intent write and completion races |

#### Lambda Orchestrator: prefix `reference/lambda/orchestrator/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `handler` | [handler.ts](../infra/lambdas/ai/chat-orchestrator/handler.ts) | STREAM: admission, outer lifetime and terminal handling |
| `auth` | [auth.ts](../infra/lambdas/ai/chat-orchestrator/auth.ts) | AUTH/STREAM: trusted context, expected account and isolated legacy route |
| `config` | [config.ts](../infra/lambdas/ai/chat-orchestrator/config.ts) | AIR/STREAM: runtime options, bounds and diagnostics activation |
| `contracts` | [contracts.ts](../infra/lambdas/ai/chat-orchestrator/contracts.ts) | LOOP/STORE: internal schemas/types, requests and tool contracts |
| [Canonical override: `reference/lambda/ai/chat-orchestrator/orchestrator/`](../website/docs/reference/lambda/ai/chat-orchestrator/orchestrator.mdx) | [orchestrator.ts](../infra/lambdas/ai/chat-orchestrator/orchestrator.ts) | Current-source module reference: class, constructor, run, hasHeadroom, prepare, rejected and context; fourteen fields and two local contracts. This overrides the former `reference/lambda/orchestrator/orchestrator/` destination; no duplicate owner |
| `tools` | [tools.ts](../infra/lambdas/ai/chat-orchestrator/tools.ts) | LOOP/TOOLS: query adapter, validation, submission/recovery and deadlines |
| `rag-tools` | [rag-tools.ts](../infra/lambdas/ai/chat-orchestrator/rag-tools.ts) | TOOLS: retrieval adapter, safe errors and persistence |
| `prompt` | [prompt.ts](../infra/lambdas/ai/chat-orchestrator/prompt.ts) | LOOP: current system prompt/schema descriptions; not authorization or deterministic enforcement |
| `model` | [model.ts](../infra/lambdas/ai/chat-orchestrator/model.ts) | LOOP/THINK: provider request/response adaptation and model invocation |
| `response-stream` | [response-stream.ts](../infra/lambdas/ai/chat-orchestrator/response-stream.ts) | THINK: provider event assembly, order and size validation |
| `response` | [response.ts](../infra/lambdas/ai/chat-orchestrator/response.ts) | THINK: complete response validation and public/private extraction |
| `response-events` | [response-events.ts](../infra/lambdas/ai/chat-orchestrator/response-events.ts) | THINK/STORE: durable response-group records and invariants |
| `response-transaction` | [response-transaction.ts](../infra/lambdas/ai/chat-orchestrator/response-transaction.ts) | THINK/STORE: atomic group/preparation sizing and write assembly |
| `model-input` | [model-input.ts](../infra/lambdas/ai/chat-orchestrator/model-input.ts) | THINK: exact tool input interchange, accepted numbers and byte accounting |
| `private-json` | [private-json.ts](../infra/lambdas/ai/chat-orchestrator/private-json.ts) | THINK: private JSON validation and rejection boundaries |
| `active-context` | [active-context.ts](../infra/lambdas/ai/chat-orchestrator/active-context.ts) | THINK/STORE: active exchange closure and context budgeting |
| `store` | [store.ts](../infra/lambdas/ai/chat-orchestrator/store.ts) | STORE/STOP: persistence operations, leases, attempts, conditional writes and unknown outcomes |
| `history-records` | [history-records.ts](../infra/lambdas/ai/chat-orchestrator/history-records.ts) | STORE/HIST: persisted/private records and public history projections |
| `context` | [context.ts](../infra/lambdas/ai/chat-orchestrator/context.ts) | STORE/THINK: context reconstruction, evidence, summaries and compaction |
| `stream` | [stream.ts](../infra/lambdas/ai/chat-orchestrator/stream.ts) | STREAM: public NDJSON writer, heartbeat/error and disconnect behavior |
| `cancellation` | [cancellation.ts](../infra/lambdas/ai/chat-orchestrator/cancellation.ts) | STOP: polling/observation, cooperative checkpoints and cleanup |
| `parser-diagnostics` | [parser-diagnostics.ts](../infra/lambdas/ai/chat-orchestrator/parser-diagnostics.ts) | THINK/STREAM, expand: active bounded diagnostics, privacy and dev limits |
| `dev-retry-fault` | [dev-retry-fault.ts](../infra/lambdas/ai/chat-orchestrator/dev-retry-fault.ts) | STREAM, expand: retained inactive helper and safeguards; reference only, no activation procedure or runtime-call claim |

#### Lambda Query and Retrieval: prefix `reference/lambda/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `query/handler` | [handler.ts](../infra/lambdas/ai/query-tool/handler.ts) | TOOLS: operations, configured workgroup checks, deadlines and safe service metadata; compiler links to Infrastructure owner |
| `query/results` | [results.ts](../infra/lambdas/ai/query-tool/results.ts) | TOOLS: typed row conversion, bounds, provenance and truncation |
| `rag/handler` | [handler.ts](../infra/lambdas/ai/rag-tool/handler.ts) | TOOLS: private operation dispatch and bounded envelopes |
| `rag/config` | [config.ts](../infra/lambdas/ai/rag-tool/config.ts) | TOOLS: trusted bucket/environment, invocation deadlines and read limits |
| `rag/contracts` | [contracts.ts](../infra/lambdas/ai/rag-tool/contracts.ts) | TOOLS: operation schemas, response/error types and guards |
| `rag/index-contract` | [index-contract.ts](../infra/lambdas/ai/rag-tool/index-contract.ts) | TOOLS: validated index/document/section metadata |
| `rag/corpus` | [corpus.ts](../infra/lambdas/ai/rag-tool/corpus.ts) | TOOLS: bounded object/index loading, allowed keys and failure handling |
| `rag/markdown-sections` | [markdown-sections.ts](../infra/lambdas/ai/rag-tool/markdown-sections.ts) | TOOLS: heading identity, exact extraction and section limits |

#### Glue: prefix `reference/glue/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `job` | [job.py](../glue/job.py) | GLUE: Spark orchestration, source selection, validation-before-write and replacement behavior |
| `config` | [config.py](../glue/config.py) | GLUE: JobConfig/dataclass fields, prefix/date/mode validation |
| `routing` | [routing.py](../glue/routing.py) | GLUE: object/source/date routing, references and quarantine fallback |
| `validation` | [validation.py](../glue/validation.py) | GLUE: normalized validation, reject format and threshold semantics |
| `severity` | [severity.py](../glue/severity.py) | GLUE: source severity mapping and defaults |
| `schemas/common` | [common.py](../glue/schemas/common.py) | GLUE: common fields/types and provenance |
| `schemas/app` | [app.py](../glue/schemas/app.py) | GLUE: application row contract |
| `schemas/waf` | [waf.py](../glue/schemas/waf.py) | GLUE: WAF row contract |
| `schemas/vpc` | [vpc.py](../glue/schemas/vpc.py) | GLUE: VPC row contract |
| `schemas/cloudtrail` | [cloudtrail.py](../glue/schemas/cloudtrail.py) | GLUE: CloudTrail row contract |
| `transforms/app` | [app.py](../glue/transforms/app.py) | GLUE: application field mapping and provenance |
| `transforms/waf` | [waf.py](../glue/transforms/waf.py) | GLUE: WAF field mapping and rejection |
| `transforms/vpc` | [vpc.py](../glue/transforms/vpc.py) | GLUE: whole-object VPC parsing, records and memory assumptions |
| `transforms/cloudtrail` | [cloudtrail.py](../glue/transforms/cloudtrail.py) | GLUE: prepared CloudTrail parsing, actor and resource semantics |
| `local/run-local` | [run_local.py](../glue/test/run_local.py) | GLUE: local source runner and JSONL outputs, not cloud Parquet |
| `local/compare-parquet` | [compare_parquet.py](../glue/test/compare_parquet.py) | GLUE: comparison CLI, parity definitions and limitations |
| `local/parquet-analysis` | [parquet_analysis.py](../glue/test/parquet_analysis.py) | GLUE: analysis functions and mismatch reporting |

#### Developer Scripts: prefix `reference/scripts/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `client-common` | [client_common.py](../scripts/client_common.py) | CLI: session-file/cookie transport, route guards, bounded JSON, errors and import compatibility |
| `api-client` | [api_client.py](../scripts/api_client.py) | CLI: operation/body/flag validation, account/history commands and exit behavior |
| `chat-client` | [chat_client.py](../scripts/chat_client.py) | CLI: initial/follow-up/replay inputs, public stream validation and interrupted outcomes |

#### Evaluation: prefix `reference/evaluation/`

| Module page | Canonical source | Reuse / topic requiring review |
| --- | --- | --- |
| `run` | [run.py](../evaluation/run.py) | EVAL: CLI/preflight/case selection, checkpoints and execution sequencing |
| `api` | [api.py](../evaluation/api.py) | EVAL: pinned BFF session and safe application transport |
| `common` | [common.py](../evaluation/common.py) | EVAL: shared checks, encoding/types, case/artifact utilities |
| `evidence` | [evidence.py](../evaluation/evidence.py) | EVAL: independently owned audit reads and deterministic execution/evidence validation |
| `private-records` | [private_records.py](../evaluation/private_records.py) | EVAL/THINK: exact group validation and safe projection, no private model content in judge input |
| `judge` | [judge.py](../evaluation/judge.py) | EVAL: rubric/model invocation, output validation and unscored outcomes |
| `report` | [report.py](../evaluation/report.py) | EVAL: report serialization, partial artifacts and per-file atomicity |

### Non-Module Sources and Explicit Exclusions

| Source | Destination / treatment |
| --- | --- |
| `package.json`, `infra/package.json`, `frontend/package.json`, lockfile, TypeScript/CDK/Vite/ESLint/Jest settings, `frontend/index.html` and Python requirements | P01/P03 configuration/check matrix and relevant owner pages. `frontend/vite.config.ts` configuration receives an anchored entry on P01; extract any meaningful callable definitions under its source identity rather than silently excluding them |
| `.github/workflows/{deploy-dev,deploy-demo,destroy-dev,dev-resource-policy-smoke-test,oidc-dev-smoke-test,pr-checks,security}.yml` | P03/P04/P06/P08, each with a named workflow subsection for triggers, inputs, identity, side effects and limits; no new workflow or enablement |
| Smoke-probe JSON templates | P08 describes reviewed positive/negative intent and resource side effects; no bundled templates or live execution widget |
| `playbooks/index.json` and five indexed Markdown documents | G16/C06/P07 for schema, maintenance and attribution. Runtime corpus is not automatically documentation prose or searchable site assets |
| `evaluation/cases.json`, `judge_prompt.txt`, case reference and output formats | G20/G21/C09 for reviewed case/schema/rubric explanations. Do not publish real hidden expected answers, reports, private records or diagnostic payloads |
| `frontend/src/assets/`, synthetic preview content and tracked Glue fixtures | O01/G08/W09 for manually selected, reviewed visuals/examples; existing files are not automatically safe/public or new verification evidence |
| Existing `infra/test/`, Glue/evaluation test files and smoke `test_local.py` | P03 coverage matrix explains assertions, mocks, fixtures and gaps. No individual test-function pages or claim that test presence proves browser/live correctness; tests unchanged |
| Empty Python package `__init__.py` files | Record as excluded empty ownership/container modules unless future extraction finds definitions; no empty pages |
| Anonymous callbacks/trivial wrappers | Review under owning function/component. Exclude only with a recorded reason; substantial nested functions and public callable properties remain discoverable |
| Vendor dependencies, generated output, local credentials/session files, reports, datasets and logs with private payloads | Excluded from site build/search. No recursive repository publication or unrestricted extraction |

## Security Pages

| ID / proposed path | Page and purpose | Reuse | Required updates / missing content |
| --- | --- | --- | --- |
| S01 `security/` | Threat/trust-boundary overview and responsibility map | Expand: CUR, AUTH, INF, TOOLS | New diagram and assets/principals/control/failure matrix; not a penetration-test or production sign-off |
| S02 `security/identity-ownership/` | Session-derived ownership, expected-user hint, browser generations and admission limits | Adapt: AUTH, WEB, HIST | Distinguish backend authorization from browser isolation; headerless compatibility and already-admitted work |
| S03 `security/data-tool-access/` | Least-privilege runtime, Lake Formation, controlled SQL and allowlisted retrieval | Adapt: CUR, INF, TOOLS | New permission/resource/access-path matrix; separate IAM, lake grants, workgroups and model tool policy |
| S04 `security/rendering-untrusted-input/` | Log/document/tool/model text through validation and rendering | Expand: CUR, WEB, LOOP | New source-to-sink matrix; actual renderer restrictions, prompt-injection limits and safe links |
| S05 `security/privacy-observability/` | Public vs private records, stream/history/judge projections, logs and diagnostics | Adapt: CUR, THINK, STREAM, EVAL | New observability/retention matrix; temporary dev public-answer preview exception and parser diagnostics scoped honestly |
| S06 `security/limitations-decisions/` | Accepted trust exceptions, deferred work, recovery and verification limits | Adapt: CUR, ARCH, dated WEB observations | Preserve deployment-boundary/lake authority caveats and deferred Cognito issue without reopening it; no exploit claims or unperformed QA |

## Setup and Operations Pages

Keep procedures canonical here; system guides explain mechanisms and link to these pages. Repository Markdown keeps practical warnings and remains usable without the website. Shared commands appear once when Bash and PowerShell syntax agrees; split only actual differences. Future commands need source and applicable official-documentation review before publication, not execution as part of this map.

| ID / proposed path | Page and purpose | Reuse | Required updates / missing content |
| --- | --- | --- | --- |
| P01 `operations/local-development/` | Prerequisites, install/build, disconnected preview and local configuration | Adapt: CUR, WEB, subsystem READMEs | One tool/version/config source matrix; no AWS credentials for ordinary offline checks or pretend backend in Vite |
| P02 `operations/first-deployment/` | Account/model/bootstrap/foundation/lake prerequisites -> application -> content -> bounded validation | Adapt: current Deployment.md | Preserve checkpoints, separate CDK bootstrap from local project init and do not claim clean-account deployment validation |
| P03 `operations/checks-coverage/` | Existing checks/CI, commands, what they establish and what they do not | Expand: OPS, subsystem READMEs, existing tests | New offline-vs-live matrix; pr-checks/security workflow subsections; evaluator/browser/live coverage not inferred from unrelated tests |
| P04 `operations/releases/` | Dev/demo push workflows, manual alternative, frontend publisher and coordinated formats/models | Adapt: CUR, WEB, OPS | Dev/demo workflow subsections and source/build/publication ordering; docs-only push hazard and required future trigger separation |
| P05 `operations/google-activation/` | Optional dev setup and separate login/linking prerequisites | Adapt: GOOGLE, CUR | Reconcile client/secret/redirect/permission staging; no actual credential values or automatic activation |
| P06 `operations/teardown-recreation/` | Exact deletion scope, reverse order, retained resources and reconciliation | Adapt: CUR, OPS | Destroy workflow subsection; preserve confirmations, nonempty bucket/Cognito effects and no automatic cleanup/import |
| P07 `operations/data-corpus-maintenance/` | Approved raw inputs, Glue runs, corpus validation/upload and licenses | Adapt: CUR, GLUE, TOOLS | Copy exact index keys; separate full/incremental writes and corpus nonatomic publication; no private evaluator data uploads |
| P08 `operations/manual-smoke-checks/` | Identity smoke vs resource-policy probe vs authenticated installation checks | Adapt: OPS, current Deployment.md | Each manual smoke workflow gets its own subsection; identity-only does not prove permissions; probe mutates temporary resources; no campaign restart |
| P09 `operations/recovery/` | Unknown dispatch, partial password/linking outcomes, job/publication failures and safe operator escalation | Expand: CUR, AUTH, GOOGLE, STORE, EVAL | New symptom -> evidence -> stop/recheck/escalate guide; no blind replay, state overwrite or generalized repair script |
| P10 `operations/documentation-maintenance/` | Inventory/source revision, schema/symbol review, publication allowlist and static-site constraints | New: inventory, archive manifest, this map | Record drafted/source-reviewed/published/historical separately; GitHub Pages base path, offline local preview/search, link and privacy gates; do not publish maintainer-private inputs |

## Design Decision Pages

These are retrospective explanations of current choices, not newly approved architecture changes. Cite current implementation plus dated rationale; infer alternatives only when clearly labeled as analysis. Historical specs are evidence of earlier intent, not current contracts.

| ID / proposed path | Decision | Reuse | Required updates / missing content |
| --- | --- | --- | --- |
| D01 `decisions/` | Decision register with current/superseded/deferred states | New: CUR, HISTORY | New concise index with links to current mechanisms and explicit rationale provenance |
| D02 `decisions/serverless-stacks/` | Serverless services, modular stacks and dev/demo separation | Expand: INF, ARCH, HISTORY | Explain cost/operations/retention tradeoffs without unsupported cost measurements |
| D03 `decisions/bff-sessions/` | Opaque server-side sessions rather than browser-held Cognito tokens | Adapt: AUTH, ARCH | Capture version/admission/renewal/recovery limits, not blanket instant-revocation guarantees |
| D04 `decisions/controlled-tools/` | Typed SQL templates, Lake Formation and replaceable indexed retrieval | Adapt: TOOLS, LOOP, CUR | Separate enforced limits, data semantics and model discretion; document retrieval replacement boundary |
| D05 `decisions/application-agent-loop/` | Application-owned tool orchestration and durable evidence/private groups | Adapt: LOOP, STORE, THINK, HISTORY | Current atomicity/context/recovery rationale; old pre-adaptive examples remain historical |
| D06 `decisions/account-isolation-retry-stop/` | Scoped browser generations, explicit retry and cooperative Stop | Expand: WEB, HIST, STOP, logs | Explain tradeoffs while preserving inconclusive timing and partial/unknown outcomes |
| D07 `decisions/normalization-evaluation/` | OCSF-aligned source tables, provenance/quarantine and independent evaluation | Expand: GLUE, EVAL, ARCH | New connected rationale; do not call aligned schemas full OCSF compliance or claim rubric calibration |
| D08 `decisions/accepted-limitations/` | Index of accepted/deferred decisions | Adapt: CUR | Link S06 as canonical current risk explanation rather than copy its full list; no new risk acceptance |

## Reconciliation and Publication Gates

| Gate | Affected pages | Required action before calling content current/publishable |
| --- | --- | --- |
| D06/D07 stale root HTML | W04/W05, G09/G15 | Replace old future-scope/implementation claims after tracing current code; keep originals unchanged until a separate migration is approved |
| D08 prompt/version drift | A07, G09/G11/G16, orchestrator prompt/model refs | Reconcile every copied prompt/model claim; current guide names `soc_bot_system_v10`, not historical v2/v9; model selection has its own source |
| D09 pre-adaptive trace | W04, G12/G13, C04 | Author a new current trace; do not relabel historical payloads as current |
| Foundation/Data and glue-code gaps | A02/A05/A06, G01/G17/G18, Infrastructure/Glue refs | New resource/field/caller documentation from source; archive prose alone is insufficient |
| Central reference absent | R00-R06, C00-C09, all module rows | Extract TypeScript/Python and meaningful JS/CJS definitions without importing runtime modules; review inferred/inline/internal definitions and cross-language wire counterparts |
| HTTP contract formalization | H00-H07, C08, related module/consumer pages | Author and validate the future OpenAPI description against exact methods/paths, CDK integrations, runtime validators and all response families. Confirm conditional Google availability, cookie/redirect behavior, actual NDJSON media/events and error framing; no fabricated HTTP tools or duplicate endpoint catalog |
| Diagnostics and inactive helper | G09/G10/G13, S05, orchestrator refs | Keep parser diagnostics and accepted dev preview distinctions explicit; helper remains inactive, no new fault/testing route |
| QA/known risks | O02, S06, W02/W03/W07/W08, P08 | Named operator observations retain date/scope; retry timing inconclusive, callback cancellation not proven; no comprehensive security/live claims or deferred Cognito work |
| Public artifact allowlist | Entire future build/search | Review images, names, identifiers, evidence, examples, licenses and source links; no archive/temp/report/key/session/diagnostic dumps; treat source-repository visibility separately |
| Workflow isolation | P04/P10 and future publication design | Separate docs build/publication from AWS deployment before any future push/enablement; existing dev/main push workflows have no docs-only exclusion when enabled |
| Hosting/runtime separation | Entire future site | Static documentation independent of SOC Bot frontend, sessions and AWS/model access; base-path-safe routes/assets/search; no live execution playground |

## Authoring Sequence and Completion

1. Reconcile source conflicts and define reusable page/reference/example conventions. Start with the current architecture, route/storage ownership and reference identities, not copied historical HTML.
2. Continue after review of the locally implemented O01–O03/A01–A07/G01–G21 to H00–H07 and the reference/contract indexes. Plan canonical OpenAPI operations/schemas alongside source ownership; H00–H01 now supply the approved partial OpenAPI 3.1.0 contract and local Scalar renderer; extend it to H02–H07 only after separate review. Docusaurus scaffolding is now implemented; only the three H01 operations are formalized, and full reference extraction remains planned.
3. Write the remaining canonical references while adapting the stronger authentication/orchestrator material. Build canonical module explanations alongside their guides, not after all prose is finished.
4. Review the locally implemented W01–W10 walkthrough set, linking guides -> steps -> module/symbol owners; exhaustive API/symbol coverage remains planned. Keep current source, proposed behavior, dated observations and verified behavior distinct.
5. Complete security, operational and decision pages; reconcile symbol extraction against source and record deliberate exclusions. Update the coverage inventory and logs as pages progress.
6. Before any future publication, review the explicit artifact allowlist, licenses/privacy, links/anchors/search, narrow/wide layouts, keyboard access, base-path handling and docs/AWS workflow separation. Publication requires a separate request; do not enable workflows, publish or make live API calls for this plan.

A page is ready only when its source revision, factual/prose review, linked canonical contracts, safe examples/visuals and local link checks are recorded. API pages also require specification validation and source/operation/schema reconciliation without executing requests. Generated-but-unreviewed references cannot count as fully documented. Authoring approval does not reopen stopped QA or authorize source refactors, tests, paid evaluation, operational commands or deployments. All archived originals and subsystem `.temp` files remain unchanged.

W02 Google Return is locally implemented pending user review and not published, reviewed 2026-12-05 at clean checkout `314a2fd76db4637d29fac4d814e386b2d4301ae7`. All 40 cited files match local previously reachable citation revision `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after line-ending normalization; no new remote verification is claimed. The site now has **33 authored/indexed articles**: O01–O03, A01–A07, G01–G21 and W01–W02. W02 adds 52 numbered source-derived interactions with 132 complete fictional views, separate Cognito-mediated login and direct explicit-linking timelines, a page-local external-provider lane, role-specific inline objects and fresh-result discovery. All prior article bytes/provenance, W01 data/navigation, shared viewers, safe-fragments protection, geometry and eight canonical assets remain unchanged. Historical count/future-work statements above retain their dates; current remaining walkthroughs are W03–W10. No auth/runtime execution, live provider/cancellation validation, credential loading, publication or deployment is introduced.


W03 Account Switch and W04 Chat Turn are locally implemented, pending user review and not published, reviewed **2026-12-06** at clean checkout `cbce5c3df811d45959f380d6005963b9e1c15522`. Current coverage is **35 authored/indexed articles**: O01–O03, A01–A07, G01–G21 and W01–W04; W05–W10 remain planned. W03 uses a static two-tab timeline; W04 uses an isolated numbered overlay on the unchanged canonical diagram, with complete role-local fictional objects. Current-source citations were compared locally with previously reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf`; no fresh remote verification, live account/model/provider execution or publication is claimed. Earlier dated coverage/validation entries remain historical.

## Current walkthrough coverage — 2026-12-06

W05 [Query](../website/docs/walkthroughs/query.mdx), W06 [Playbook Retrieval](../website/docs/walkthroughs/playbook-retrieval.mdx) and W07 [Retry](../website/docs/walkthroughs/retry.mdx) are locally implemented, pending user review and not published. Reviewed 2026-12-06 at clean starting checkout `b681b9679caf4051339a3677553b32b822408469`; cited source was compared locally with previously reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, with no new network reachability claim. Current coverage is **38 authored/indexed articles**, O01–O03, A01–A07, G01–G21 and W01–W07; **W08–W10 remain planned**. The three isolated canonical-image overlays have complete role-local inert objects: controlled query/checkpoint/status/bounds; a counterfactual one-document corpus with exact ordered CRLF excerpts; and read-only retry preparation followed by independent admission, evidence reuse and completed replay. Earlier article bytes/provenance, W01–W04, canonical assets/geometry and runtime remain unchanged. Historical dated counts/future-work notes above retain their context; publication/privacy/license/dependency gates, stopped QA/Cognito work, inactive retry helper and deferred sidebar behavior are preserved. No live service parity or authentic transcript is claimed.


## W08–W10 current walkthrough coverage (2026-12-07)

W08 [Stop](../website/docs/walkthroughs/stop.mdx), W09 [Normalization](../website/docs/walkthroughs/normalization.mdx) and W10 [Evaluation](../website/docs/walkthroughs/evaluation.mdx) are locally implemented, pending user review and not published. Current coverage is **41 authored/indexed articles**, O01–O03, A01–A07, G01–G21 and **W01–W10**. This completes the planned walkthrough page set, not exhaustive API/symbol/technical coverage or publication approval. Reviewed2026-12-07 at clean checkout `5e527a8c1a34d6d616e04e523ffd9d7c7df7543b`; cited owners match local previously reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, without fresh remote reachability claims. Stop separates marker-only intent, cooperative observation, remote state and durable outcome; Normalization uses two invented WAF lines and sequential partition replacements; Evaluation separates pinned-session application authority from operator evidence/judging and nontransactional artifact pairs. Complete role-local fiction is excluded from search; narrative remains indexed. All38 prior article bytes/provenance, W01–W07 corrections/objects, assets/geometry/shared viewers/configuration and runtime are preserved. Earlier dated counts and future-work notes are historical; this current status supersedes their remaining-walkthrough statements. No real data/cases/reports/sessions/captures, runtime/client execution, cloud calls, publication or deployment are introduced. Existing privacy/license/dependency/publication-trigger gates, stopped QA/Cognito work, inactive force-retry helper and deferred sidebar behavior remain unchanged.

## 2026-12-07 — H00–H01 API reference status

The local website now has **43 authored/indexed articles**. H00 API Overview and Conventions (`/api/`) and H01 Authentication and Sessions (`/api/authentication-sessions/`) are locally implemented, pending user review and not published. The hand-authored OpenAPI 3.1.0 description formalizes only **three of nineteen** mapped method/path entries: password login, current-session discovery and current-session logout. H02–H07 and full API/type/module extraction remain planned; historical dated counts and approval states above are preserved.

The canonical contract and twelve complete fictional HTTP exchanges live in `website/src/data/api/frontend.openapi.json`; its adjacent coverage/source manifest records review checkout `7bec38bd4d5070ed24fb842c01a5261f1b3044b9` and 26 cited owners equal to local previously reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after LF normalization. No fresh remote-source or deployed-parity claim is made. Cookie-bearing examples and the documentation-only password are inert public fiction, not credentials; payloads are excluded from search.

The website-only MIT dependencies are exact-pinned `@scalar/api-reference-react@0.9.95` (renderer `@scalar/api-reference@1.82.1`) and dev validator `@scalar/openapi-parser@0.29.33`. The newer renderer's unconditional localhost hosting-signup prompt is excluded by selecting the preceding compatible release. Client loading uses BrowserOnly/lazy mounting with a complete canonical-data SSR/loading/error/static contract. Vendor styles are instance-scoped and removed on unmount; global styling/configuration and earlier pages stay unchanged.

Requests are disabled: bundled content/local references, non-routable `.invalid` server, reject-all adapter `customFetch`, hidden test/client/auth consoles, no auth or client preference persistence, telemetry/default fonts/developer toolbar/editor/agent/MCP/plugins disabled, no cloud/proxy configuration. Native complete examples remain inspectable. The approved routing amendment disables Scalar's unsafe internal fragment router: the adapter owns real operation anchors derived from operation IDs, guarded decoding and native hash history. No shared guard or global history monkeypatch is added. H00 is an inventory/conventions page, not a second explorer.

This is a local documentation delivery, not a new API, login surface, live playground, complete route catalog, security certification or publication approval. Existing privacy/license/dependency/publication-trigger gates, inactive faults and stopped QA/Cognito work remain unchanged. No runtime, IAM, workflow, test, application/infra build, live API/AWS/model or deployment change is included. Review commands remain `npm --prefix website run typecheck` and `npm --prefix website run build`; the implementation log records actual checks and limitations.

## 2026-12-08 — H01 login pilot and gateway correction

H01 now defaults to a purpose-built, inert React password-login pilot: compact requirements and email/password fields beside one selected complete example, with Request/Response tabs, response-only rejection labels, contextual headers/HTTP observations and on-demand schemas. Discovery/logout retain the pinned protected Scalar presentation; the canonical three-operation download and full SSR/static/error fallback remain available. No requests, editable credentials or additional dependencies are introduced. The approved adapter owns finite operation/field/schema fragments and native history; Scalar internal routing stays disabled.

OpenAPI `0.2.0-local-review` corrects explicit error-status alternatives for all three operations, preserving strict Auth Lambda envelopes versus configured message-only API Gateway errors, conditional cookie effects and untouched success contracts. Logout's gateway-only 401 is distinct from BFF logout behavior. The source's DEFAULT_4XX/DEFAULT_5XX configuration preserves each error type's status; its class-level matrix does not claim every status has a distinct trigger or every intermediary returns this JSON. All twelve original complete exchanges remain, with additive email-normalization and login-gateway-denial pairs (fourteen total); other login rejection examples are clearly response-only. Coverage remains 43 authored/indexed articles and three of nineteen formalized operations; H02–H07 remain planned. Presentation/correction review is 2026-12-08 at `baa6a8c4da600f8d6e26d42edd7bfc95e37ba701`; earlier runtime source review/citation provenance is retained. This bounded local pilot awaits visual review before any wider redesign; no publication/deployment approval is implied.


### 2026-12-08 — H01 navigation and highlighted-panel follow-up

The login pilot now restores its default view on fragment-free Back/Forward navigation and keeps legacy field headings below the navbar. Separate, larger Request and Response panels share all nineteen scenarios. Request format has exactly cURL, JSON Body and Full HTTP Observation; cURL is derived from the selected canonical request, and response-only scenarios show no fabricated request. Login-only JSON highlighting uses the installed Docusaurus CodeBlock; cURL uses the same bundled Prism renderer/themes with an isolated grammar, without global registration or dependency changes. The canonical fourteen exchanges, corrected gateway schemas, discovery/logout Scalar presentation, full static/download fallback and no-request controls are unchanged. Coverage remains 43 articles and three of nineteen formalized operations; this local follow-up awaits visual review.


### 2026-12-09 — H01 paired prose and complete reference JSON

The password-login presentation now pairs each schema, body-example collection and response contract with its own concise prose: wider 46/54 desktop tracks, then explanation immediately before the complete object on narrow screens. Native disclosures keep each explanation and definition together; linked response-field definitions remain available in a separate nested disclosure. Header/encoding guidance is split into focused prose with links to the existing authentication, boundary and password/session guides. The separate highlighted Request/Response tools, nineteen scenarios, exact three request formats, canonical JSON, adapter navigation, static fallback and disabled-request behavior are unchanged. This local-only presentation refinement awaits visual review; coverage remains 43 articles and three of nineteen formalized operations.


### 2026-12-09 — H01 session discovery and logout presentation

All three H01 operations now use the approved local prose-left / complete JSON-right presentation, with separate highlighted Request and Response panels and JSON-only soft wrapping. Discovery and logout derive paired exchanges and distinct response-only observations from the unchanged canonical contract; missing-cookie versus clearing 401s, bodyless GET, empty-byte logout, zero-byte 204, expected-user mismatch and gateway-only logout 401 remain distinct. Login retains its nineteen scenarios and three formats. Published targets keep their existing owners, including shared EmptyObject under discovery; adapter-owned history, complete static/no-JavaScript/error coverage and the canonical download remain available.

The protected pinned Scalar safety module is retained for future separately reviewed references, but no longer mounts during ordinary H01 viewing. Requests remain disabled; there are no new dependencies, endpoints or contract changes. Presentation-only review: 2026-12-09 at `2f314027a97f55b59c15fcca25901408912806eb`; original runtime source review/citation dates above are unchanged. Coverage remains 43 articles and three of nineteen formalized operations, with H02–H07 planned. This local presentation awaits visual review; nothing is published or deployed.


### 2026-12-09 — H02 account registration and recovery API reference

H02 (`/api/account-registration-recovery/`) now documents the six existing signup, confirmation, resend, recovery, reset and authenticated password-change routes using H01's approved paired prose/complete-JSON layout, separate Request/Response panels and exactly three inert request formats. OpenAPI `0.3.0-local-review` adds those six contracts and fourteen full synthetic HTTP exchanges: total formal coverage is **nine of nineteen operations**, with **44 authored/indexed articles** and H03–H07's ten method/path entries still planned. Generic acceptance, exact message-only successes, strict authored errors, configured gateway alternatives, unknown password updates, confirmed updates with unconfirmed revocation, cookie effects and expected-user mismatch remain distinct. Standard JSON Schema code-point lengths are distinguished from the runtime's normalization/UTF-16/UTF-8 constraints.

H01 is explicitly isolated to its original three operations, component definitions, fourteen exchanges and 231 destination owners. Its original introduction metadata is preserved separately from the expanded full-contract download; login's nineteen scenarios and discovery/logout's fifteen/twenty scenarios remain unchanged. H02 has its own finite namespace, static/error/SSR coverage and page-local history/default; the full download includes all nine operations. Shared example/code tools and scoped styles are reused unchanged. The protected Scalar module and reject-all configuration remain retained and inactive during these pages' ordinary viewing. There is no live execution, authentication persistence, runtime/API change, publication or deployment.

H02's separate source review is 2026-12-09 at `954446a0dcf709ca0d54ba74137d5987c9b9305b`; nineteen cited files match previously reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` locally after LF normalization, without fresh remote verification. Original H01 review/citation dates and historical notes remain unchanged. This hand-authored local reference awaits user visual review and does not establish deployed behavior or generated-source parity.


### 2026-12-09 — H03 Google login and linking API reference

H03 (`/api/google-login-linking/`) is locally implemented, pending visual review and not published. Four optional enabled-dev-only operations extend OpenAPI `0.4.0-local-review` to **thirteen of nineteen mapped operations**, with **45 authored/indexed articles**; six H04–H07 entries remain planned. The page reuses the approved paired layout and inert three-format panels. Cognito-mediated login and direct Google linking, strict callback queries, owned cancellation, fresh native-password/session proof, zero-byte redirects, independent Set-Cookie fields, no-op/conflict/unknown/revocation-unconfirmed outcomes and configured gateway alternatives remain distinct. Full downloads expand; prior H01/H02 contracts and page registries remain scoped. Source review does not establish activation or live validation.


### 2026-12-09 — H04 chat and streaming API reference

H04 (`/api/chat-streaming/`) is locally implemented, pending visual review and not published. The existing authenticated POST /api/chat advances OpenAPI 0.5.0-local-review to fourteen of nineteen mapped operations and 46 authored/indexed articles; five H05–H07 routes remain planned. Strict preserved message/turn requests, initial/continuation/exact retry/replay, public event records, LF framing, JSON versus HTTP-200 NDJSON errors, cancellation, truncation and incomplete delivery are distinct. Raw wire copies/downloads preserve delimiters; parsed objects are inspection views. Retry preparation/Stop stay separate, private tools/provider/storage records stay excluded, and previous API page registries remain scoped. No deployed validation, live request or publication is claimed.


### 2026-12-10 — H05 local implementation

H05 at `/api/conversations-messages/` now formalizes listConversations and getConversationMessages, bringing coverage to sixteen of nineteen operations and 47 authored/indexed articles. It reuses the approved paired prose/complete JSON tools, exactly three inert request formats, bounded page-local anchors/history and complete static/download fallback. Written source review distinguishes metadata listing, immutable HIST pages, refreshed current status, distinct opaque cursors, body absence and authored versus gateway failures. H06–H07 remain planned; no browser/visual QA, live validation or publication was performed.


### 2026-12-10 — H06 local implementation

H06 (`/api/retry-cancellation/`) formalizes prepareConversationRetry and requestTurnCancellation: eighteen of nineteen operations and 48 authored/indexed articles, with H07 alone planned. The approved paired prose/complete JSON tools, exactly three inert request formats, finite page-local targets/history and full static/download fallback are reused. Source review separates read-only preparation, deliberate independent chat admission, exact-attempt durable intent, idempotency-before-live-lease classification, conditional versus unknown-commit reconciliation and worker terminal persistence. No browser/visual QA, runtime change, live validation or publication is claimed.


### 2026-12-10 — H07 health API reference and mapped inventory completion

H07 (`/api/health/`) documents the existing origin-protected API Gateway mock: fixed status:ok, no BFF session or dependency/readiness probe. OpenAPI `0.8.0-local-review` covers nineteen of nineteen currently mapped frontend operations, including optional enabled-dev-only Google routes, with 49 authored/indexed articles. The approved paired layout retains complete inert bodyless success, response-only configured gateway/media-error alternatives, separate headers, finite local navigation and static/download fallback. Zero authorizer-result caching, five-minute origin-token caching, source-supported media mapping and unconfigured success headers remain distinct from session proof and CloudFront caching. H01–H06 objects/registries and prior provenance remain unchanged. This completes the hand-authored mapped inventory, not generated-source extraction, exhaustive intermediary/private-provider coverage, remote citation availability or deployed validation. Source/offline checks only; no browser QA or publication. Pending user review; dated historical counts and planned-state descriptions above remain historical.


### 2026-12-10 — C00 contracts and types discovery

C00 at `/reference/contracts/` begins Code Reference with a cross-domain directory for nine contract families, a relationship legend and three selected source-backed examples. Backend schema inference/re-export versus independent browser requests, public NDJSON-to-browser events and stored-history-to-public-to-browser projections remain distinct. Canonical module pages retain detailed-symbol ownership but are not implemented; C01–C09 and extraction remain planned, with no dead placeholder links. HTTP schemas stay in the existing H01–H07 API Reference, covering all nineteen mapped operations including optional enabled-dev-only Google routes. The local site has 50 authored/indexed articles; this is hand-authored discovery, not exhaustive symbol coverage, runtime equivalence, remote-citation verification or deployed parity. Source/offline review only; no browser QA or publication. Previous dated provenance and historical status counts remain unchanged.


### 2026-12-10 — R00 code reference discovery index

R00 at `/reference/` adds local module/symbol discovery above the unchanged C00 Contracts and Types index. Its reconciled metadata inventory contains 171 tracked implementation/configuration entries across six domains and 58 selected source-qualified symbols, including independent backend/frontend ChatRequest and ChatEvent definitions and meaningful internals. One-off syntax inspection records 1,120 named declaration groups, with 1,062 not selected, plus 675 anonymous callable candidates requiring review; these are bounded syntax counts, not exhaustive semantic coverage or a fabricated percentage. The 167 planned entries remain present; evaluator version metadata and Vite/ESLint/Jest configurations are four explicit additions. Actual tests, docstring-only containers, documentation-site implementation, generated/private data and corpus payloads remain outside the application inventory. The local site has 51 indexed articles. Only R00 and C00 are implemented in Code Reference; R01–R06, C01–C09, detailed module/symbol pages and extraction remain planned. HTTP schemas stay in the unchanged nineteen-operation API Reference. Pending user review, not published; no browser or live validation claim. Previous dated records and provenance remain historical.


### 2026-12-12 � R01 infrastructure discovery index

R01 at `/reference/infrastructure/` groups all 36 reconciled Infrastructure modules from the unchanged R00 registry, including shared runtime contracts, query compilation and operator/configuration entries. Selected source-qualified Props and resource handoffs distinguish construction, explicit stack dependencies, cross-stack references and resource/node ordering. R00, R01 and C00 are locally implemented, pending review, not published; R02�R06, C01�C09 and detailed module pages remain planned. The local site has 52 indexed articles. Existing API/walkthrough content and historical provenance remain unchanged. Offline source/build review only; no browser or live validation.


### 2026-12-12 - Visual function reference pilot

`/reference/lambda/ai/chat-orchestrator/orchestrator/#rejected` is the one canonical, partially documented orchestrator module page. Only private `Orchestrator.rejected()` has detailed coverage: two complete synthetic legacy-call scenarios show NOT_EXECUTED and dev INVALID_TOOL_INPUT with saved validation, ordered storage/diagnostic/activity effects and the actual undefined return. R00 retains 171 modules/58 selected symbols and now distinguishes one partial module page/one detailed method from zero complete modules. R00, R01 and C00 remain implemented; R03, remaining domains/methods, C01-C09 and extraction stay planned. This supersedes only the orchestrator module's earlier route, not its source ownership. The local site has 53 indexed articles. No runtime changes, application execution or publication. Historical provenance remains historical.


### 2026-12-12 - Complete current-source Orchestrator visual reference

The existing `/reference/lambda/ai/chat-orchestrator/orchestrator/` now covers the class, its constructor and all five methods (run, hasHeadroom, prepare, rejected, context), nine declared fields plus five parameter properties, and the two local ToolCall/PreparedCall definitions. This replaces the pilot's legacy examples with complete current grouped records and canonical json_text_v1 original input; historical pilot notes remain historical. Independent method disclosures preserve old destinations and reveal nested links safely without shared-router changes. Examples include minimal/no-tool and one-RAG-round returns, mixed preparation, stipulated full-request byte thresholds, current rejection branches and eligible older-history compaction with complete ContextSummary data. R00 retains 171 modules/58 selected discovery symbols; coverage now records one reviewed current-source module, one constructor/class, five methods and no standalone symbol pages. R03/remaining domains/imported-helper modules/families and extraction remain planned. The local site still has 53 indexed articles. All values are synthetic; review remains local, with no application execution or publication.


### 2026-12-13 - Orchestrator, RAG and query compilation references

Three additional local destinations cover `/reference/infrastructure/ai/orchestrator/`, `/reference/infrastructure/ai/rag-tool/` and `/reference/infrastructure/ai/query-contract/`. Selected construct configuration covers complete Props/environment fields, exact identity permissions, boundaries, resource ordering and public references versus outputs. AiStack owns the orchestrator's additional account field; Frontend owns incoming invocation. Query compilation pairs complete event/aggregate inputs with exact SQL/typed metadata, focused private filter/time transformations and typed literal/error constraints; no compiler or constructor was executed. Coverage is twelve authored module pages (four completed treatments, eight selected/partial), eight classes/constructors, twelve selected construct references and three selected query transformations, preserving 171 modules/58 selected discovery symbols and all canonical source owners. Supporting history/grants remain supporting-only; path/small helpers and remaining Frontend/tooling module pages stay planned. Prior source pins and historical notes remain intact. Current source review uses local revision be33ae30a82b27629d3770cb46f9cd44d3b59081 with no remote/deployed-parity claim. Visual approval is pending; no publication or live validation.


### 2026-12-13 - Frontend composition, hosting and API references

Three additional local destinations cover `/reference/infrastructure/frontend/stack/`, `/reference/infrastructure/frontend/hosting/` and `/reference/infrastructure/frontend/api/`. Selected constructor responsibilities explain complete inputs/public references, nine explicit stack outputs, actual child/reference ordering, dev/demo and staged Google differences, private S3/OAC delivery, behavior routing/forwarding, distinct origin/session/TLS/timeout boundaries, managed metadata logging, gateway defaults and mock health. AuthStorage, FrontendIdentity and FrontendWaf are supporting context only; origin-access/Google/auth/chat/history module pages and excluded small helpers remain planned. Coverage is fifteen authored module destinations (four completed treatments, eleven selected/partial), eleven classes/constructors and twenty-four selected construct references; 171 modules/58 selected discovery symbols and filtering remain unchanged. Prior pins/historical provenance and existing examples are preserved. Source review uses local revision 476abdec8e71f7992f04f3815f8e66ed09c5fc52 without remote/deployed-parity claims; visual approval remains pending. No constructors/clients/workflows were executed, and nothing was deployed or published.


### 2026-12-13 - Frontend auth, chat and origin-access references

Three additional local destinations cover `/reference/infrastructure/frontend/auth/`, `/reference/infrastructure/frontend/chat/` and `/reference/infrastructure/frontend/origin-access/`. Selected class/constructor coverage explains complete Props, auth execution authority/environment/method attachment, chat model/streaming/incoming invocation, and origin-access constructor/createAuthorizer/configureChatAuthorization stages. Origin proof, browser Origin, opaque-session identity, execution IAM and incoming API permissions remain distinct. Coverage is eighteen authored module destinations (four completed treatments, fourteen selected/partial), fourteen classes/constructors, twenty-seven selected construct references and nine methods; 171 modules/58 selected discovery symbols and filtering are unchanged. Google-login, conversation-history and policy-validation references remain planned; small helpers stay excluded and storage/identity/WAF remain supporting-only. Existing uncommitted Frontend composition/hosting/API work, prior pins and historical notes are preserved, with only directly stale selected-module status wording updated. Source review uses local revision 476abdec8e71f7992f04f3815f8e66ed09c5fc52; no remote/deployed-parity, publication or live-validation claim. Visual approval remains pending.


### 2026-12-13 - Agreed Infrastructure reference treatments locally authored

The remaining local destinations are `/reference/infrastructure/frontend/history/`, `/reference/infrastructure/frontend/google/` and `/reference/infrastructure/tools/policy-validator/`. They explain reader/control permissions and route timing, staged Google resources/callbacks/supporting trigger dependency direction, and policy-validator collection/check/failure/live-mode limits without executing either validator mode. All agreed selected Infrastructure treatments are now locally authored, pending visual approval; this is not exhaustive module/helper coverage, deployment validation or publication. Twenty-one authored module destinations include twenty Infrastructure selections and the runtime Orchestrator page. Coverage records four completed and seventeen selected/partial treatments, sixteen classes/constructors and thirty-four selected construct references; discovery/filtering remains 171 modules/58 selected symbols. ChatHistory/LakeFormationGrants, storage/identity/WAF and excluded simple helpers remain supporting-only/excluded; the resource-policy probe is explicitly excluded, with its historical candidate/source retained. Prior uncommitted work, source pins and historical notes are preserved apart from directly stale current status wording. Source was reviewed at local revision 476abdec8e71f7992f04f3815f8e66ed09c5fc52 without remote/deployed-parity claims. No live calls or publication.
