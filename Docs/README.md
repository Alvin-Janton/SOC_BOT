# Documentation

Start with the [project README](../README.md), then choose a practical guide below. Repository Markdown remains useful independently of the local visual website. This documentation describes source and explicitly dated observations, not a production sign-off. For local O01–O03 Project Overview, A01–A07 Architecture and G01–G14 Infrastructure/Authentication/Frontend/Orchestrator pages, see the [website review commands](../website/README.md). O01–O03, A02–A07 and G01–G14 await user review; A01 has been reviewed locally. Nothing is published.

## Project Guides

| Guide | Purpose |
| --- | --- |
| [Architecture](Architecture.md) | Components, environments, ownership and investigation/data flows |
| [Setup](Setup.md) | Local prerequisites, disconnected preview and check commands |
| [First deployment](Deployment.md) | Administrator bootstrap/foundation, lake/GitHub prerequisites, application deployment and content preparation |
| [Operations](Operations.md) | Deployment/publication, teardown, compatibility and maintenance safeguards |
| [Security](Security.md) | Trust boundaries, accepted permission exceptions, privacy and recovery limits |

## Integration Guides

| Guide | Purpose |
| --- | --- |
| [Authentication](Guides/Authentication.md) | Cookie-backed sessions, account ownership, browser boundaries and recovery |
| [Google Login](Guides/Google-Login.md) | Optional dev activation and browser sign-in |
| [Google Linking](Guides/Google-Linking.md) | Explicit password-account linking and uncertain-outcome handling |
| [Orchestration](Guides/Orchestration.md) | Turn lifecycle, module map, retry/Stop and private model data |
| [Investigation Tools](Guides/Investigation-Tools.md) | Controlled queries, playbook retrieval and local corpus validation |

## Folder Guides

Use [infra](../infra/README.md), [frontend](../frontend/README.md), [Glue](../glue/README.md), [manual clients](../scripts/README.md) and [evaluation](../evaluation/README.md) for their setup, options and everyday usage. Exact auth/history runtime contracts remain beside [auth](../infra/lambdas/frontend/auth/README.md) and [history](../infra/lambdas/frontend/conversation-history/README.md) until their own reviewed consolidation.

## Maintainer References

- [Documentation inventory](Documentation-Inventory.md): current coverage, migration mapping, unresolved gaps and website priorities.
- [Website content map](Website-Content-Map.md): planned pages, canonical module/contract navigation and local O01–O03/A01–A07/G01–G14 status; the remaining sections are not built.
- [Dated source archive](../documentation-archive/README.md): all 27 pre-consolidation Docs files, including historical specifications, technical walkthroughs and old inventory detail. Originals are immutable authoring inputs, not current manuals or automatically publishable pages.
- [Change log](../logs.md): chronological implementation/verification history, not a single current contract.
- [Focused operator observations](../frontend/README.temp#focused-operator-validation-2026-11-24): only named checks; saved-retry timing remained inconclusive.

The local website has twenty-four authored articles: O01–O03, A01–A07 and G01–G14, with the classic theme's desktop sidebar collapse/reopen control and no category placeholder pages. New architecture pages review source at `aebde9509cc65dacce1dbf486d07347b1ebd4acf` on 2026-11-28; earlier page provenance is preserved. A05–A07 add storage/access patterns, a focused editable Data Pipeline visual and model/tool controls; new runtime citations use remotely verified `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, identical in reviewed checkout `21f889723421dc0cd1cd825b736a58e65fdbaaf1`. G01 adds App/Props/reference/configuration/authority traces, reviewed 2026-11-29 at checkout `f63da8fffed76200d6c2bb9a4c01283527bb47d0`, with identical relevant source linked at accessible `aebde9509cc65dacce1dbf486d07347b1ebd4acf`; the checkout revision was unavailable remotely. G02–G04 add authentication, Google login and Google linking, reviewed 2026-11-29 at `b9153512578b314783b3dba9da2c6a8790f1cc8a` with identical relevant citations at accessible `aebde9509cc65dacce1dbf486d07347b1ebd4acf`; the checkout revision was unavailable remotely. Only G01–G14 are implemented; later guides remain planned. Earlier page provenance and the deferred sidebar reflow limitation remain unchanged. No Pages workflow or publication is included. Detailed schemas, walkthroughs and the complete interface/type/function reference remain future work. Review content before publication; never include private evaluator keys/reports, credentials, local evidence or diagnostic payloads in site output/search. The local package has an explicit input allowlist; hosting still requires separate publication, license and trigger-isolation review.

G05–G08 add Frontend Implementation, Account Isolation, Chat and History, and Rendering and Accessibility, locally implemented pending user review and not published. Reviewed 2026-11-30 at checkout `b795d625d8342e8be68356f011ebb1d2e28a0291`; the connector could not resolve that revision. New citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after verifying identical relevant source. They trace composition/state ownership, verification versus invalidation, bounded streaming/history/retry/Stop and untrusted-text presentation. The retained frontend README opening still calls Stop deferred; these guides follow current source without rewriting retained material. Earlier page provenance/approval states, assets/hotspots and deferred sidebar reflow are preserved. G15 onward, full API/symbol reference and operational website pages remain planned. Per the current review instruction, validation is source/static and compilation focused; extensive browser/theme/responsive/interaction checks and new screenshots are not part of this pass. Stopped application QA and publication gates remain unchanged.

G09–G11 add Orchestrator Implementation, Request and Streaming, and Agent Loop and Tools, locally implemented pending user review and not published. Reviewed 2026-12-02 at checkout `5cc1c87f310f503bf2604b1f5f34b137ed7ef3b1`, which was unavailable through GitHub; new citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after identical relevant source checks. The guides distinguish trusted/durable admission, replay/attempt/group identities, public delivery versus persistence, complete response preparation, shared logical allowance, sequential query/RAG recovery and fresh finalization. Narrow G05/G07 wording corrections fix the session route and Stop delta-suppression timing without changing their original review provenance. Historical prompt/model/ingress descriptions remain retained inputs; current source governs. Active dev structural diagnostics and the separate accepted unredacted 100-code-point answer preview remain explicit. G15 onward, full API/symbol reference and operational website pages stay planned; stopped QA, inactive fault tooling, Cognito work and publication gates are unchanged.

G12–G14 add Persistence and Context, Private Response Groups, and Retry and Stop, locally implemented pending user review and not published. Reviewed 2026-12-02 at clean checkout `aeae22d5219d7245bad3d3f33e79ab7fd69711d7`, which now contains the committed G09–G11 work and was unavailable through GitHub. New citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after identical cited-file/working-content checks. These guides distinguish audit/public/control/summary records, independent transaction boundaries, entry-only compaction, complete private groups and finite-value JSON-text encoding, advisory saved retry versus replay, and exact-attempt Stop intent versus remote termination. Only two G09/G11 handoff sentences link to the new owning pages; prior article prose, provenance and approval states are preserved. Python evaluator decoding is not claimed identical to TypeScript canonicalization. G15 onward, exhaustive API/symbol/reference and operational website work remain planned. No runtime migration, record repair, fault activation or live validation is introduced; existing diagnostic/dev-preview, sidebar reflow, stopped-QA, Cognito and publication gates remain unchanged.
