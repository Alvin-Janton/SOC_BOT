# Local documentation website

An isolated Docusaurus classic / React / TypeScript / MDX site for local review. Its thirty-eight authored articles cover **O01–O03: Project Overview**, **A01–A07: Architecture** and **G01–G21: Infrastructure, Authentication, Frontend, Orchestration, Tools, Glue, Scripts and Evaluation**, including storage/access patterns, the data pipeline and model/tool controls, with W01 Password and Session, W02 Google Return, W03 Account Switch and W04 Chat Turn, W05 Query, W06 Playbook Retrieval and W07 Retry, the approved application screenshots, system diagram, source-linked component inspector and Pagefind search. O01–O03 and A02–A07 are locally implemented pending user review; A01 has been reviewed locally and retains its original content-review provenance. A02–A04 review source at `aebde9509cc65dacce1dbf486d07347b1ebd4acf` on 2026-11-28. A05–A07 review checkout `21f889723421dc0cd1cd825b736a58e65fdbaaf1` on 2026-11-28; their runtime citations use remotely verified `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, with identical relevant source. G01 reviews checkout `f63da8fffed76200d6c2bb9a4c01283527bb47d0` on 2026-11-29; its pinned links use accessible `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after confirming identical relevant implementation. G01 remains pending user review. G02–G04 add shared authentication, Cognito-mediated Google login and direct Google linking guides, locally implemented pending user review and not published. Reviewed 2026-11-29 at checkout `b9153512578b314783b3dba9da2c6a8790f1cc8a`; that revision was unavailable remotely, so new citations use accessible `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after confirming identical relevant source. They distinguish credential/session/ownership proof, browser-return hints and durable mutation/partial-outcome boundaries. Earlier page provenance, eight approved assets and the deferred sidebar reading-position limitation are preserved. Exhaustive API/symbol reference and operational website pages remain planned. Nothing is published. No Pages settings/workflow or application deployment hook is included.

G05–G08 add Frontend Implementation, Account Isolation, Chat and History, and Rendering and Accessibility, locally implemented pending user review and not published. Reviewed 2026-11-30 at checkout `b795d625d8342e8be68356f011ebb1d2e28a0291`; the connector could not resolve that revision. New citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after verifying identical relevant source. They trace composition/state ownership, verification versus invalidation, bounded streaming/history/retry/Stop and untrusted-text presentation. The retained frontend README opening still calls Stop deferred; these guides follow current source without rewriting retained material. Earlier page provenance/approval states, assets/hotspots and deferred sidebar reflow are preserved. G19 onward, full API/symbol reference and operational website pages remain planned. Per the current review instruction, validation is source/static and compilation focused; extensive browser/theme/responsive/interaction checks and new screenshots are not part of this pass. Stopped application QA and publication gates remain unchanged.

G09–G11 add Orchestrator Implementation, Request and Streaming, and Agent Loop and Tools, locally implemented pending user review and not published. Reviewed 2026-12-02 at checkout `5cc1c87f310f503bf2604b1f5f34b137ed7ef3b1`, which was unavailable through GitHub; new citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after identical relevant source checks. The guides distinguish trusted/durable admission, replay/attempt/group identities, public delivery versus persistence, complete response preparation, shared logical allowance, sequential query/RAG recovery and fresh finalization. Narrow G05/G07 wording corrections fix the session route and Stop delta-suppression timing without changing their original review provenance. Historical prompt/model/ingress descriptions remain retained inputs; current source governs. Active dev structural diagnostics and the separate accepted unredacted 100-code-point answer preview remain explicit. G19 onward, full API/symbol reference and operational website pages stay planned; stopped QA, inactive fault tooling, Cognito work and publication gates are unchanged.

G12–G14 add Persistence and Context, Private Response Groups, and Retry and Stop, locally implemented pending user review and not published. Reviewed 2026-12-02 at clean checkout `aeae22d5219d7245bad3d3f33e79ab7fd69711d7`, which now contains the committed G09–G11 work and was unavailable through GitHub. New citations use reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after identical cited-file/working-content checks. These guides distinguish audit/public/control/summary records, independent transaction boundaries, entry-only compaction, complete private groups and finite-value JSON-text encoding, advisory saved retry versus replay, and exact-attempt Stop intent versus remote termination. Only two G09/G11 handoff sentences link to the new owning pages; prior article prose, provenance and approval states are preserved. Python evaluator decoding is not claimed identical to TypeScript canonicalization. G19 onward, exhaustive API/symbol/reference and operational website work remain planned. No runtime migration, record repair, fault activation or live validation is introduced; existing diagnostic/dev-preview, sidebar reflow, stopped-QA, Cognito and publication gates remain unchanged.

G15–G18 add Query Tool, Playbook Retrieval, Glue Normalization and Source Formats and Mappings, locally implemented pending user review and not published. Reviewed 2026-12-03 at clean checkout `cd1b7750834ce29d69f9456ce4c331581132b1af`, containing the committed G12–G14 work. The checkout SHA was unavailable through GitHub; all 44 uniquely cited files match reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf` and working content. New guides connect controlled compilation/private query lifecycle/bounded evidence, fixed-index complete-section retrieval, shared ETL selection/validation/partial-write behavior, and comprehensive source/time/null/severity/provenance mappings. Only metadata and fabricated inert examples are published; no corpus procedures, real datasets or runtime captures enter site/search. Investigation Tools has two children and no generated index; Glue is the substantive linked G17 parent of G18. Prior twenty-four articles, provenance/approval states and approved asset bytes are unchanged. Retained Glue documentation overstates local/Spark App/WAF blank-line parity; the new guide follows current source and preserves retained text. G19 onward and full API/symbol/reference/operations remain planned. No client/corpus validator/normalizer/evaluator execution, cloud calls, migration or publication is introduced.

G19–G21 add Developer Scripts, Evaluation Pipeline and Evidence and Judgment, locally implemented pending user review and not published. Reviewed 2026-12-03 at clean dev checkout `69a845542dfa7ad75f0f49fe9af50d545af075e1`, containing reviewed G15–G18. GitHub could not resolve the checkout; all 22 unique cited files agree with reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, HEAD and working source. Exactly 31 authored/indexed articles now complete the planned G01–G21 guide set, not exhaustive documentation. G19 traces the limited manual-client/session/transport surface; G20 separates application, operator SDK and private artifact lanes; G21 follows owned audit/private projection, causal terminal pairs, deterministic checks, strict judging and partial artifact persistence. All examples are newly fabricated; no questions with keys, real answers/evidence/reports, credentials, corpus procedures or private model content are copied into site/search. All prior 28 article bytes/provenance/approval labels remain unchanged. Walkthroughs, API/contract/symbol/security/operations/decisions remain planned. No client/evaluator/help/import, paid baseline, report generation, AWS/model/application call, deployment or publication was performed; source review is not calibration, parity or security certification. Existing dependency/privacy/license/publication-trigger gates, stopped QA/Cognito work, inactive fault helper and sidebar reflow remain unchanged.

The dated slice notes above preserve their historical future-work statements; the current guide completion status is G01–G21.

W01 Password and Session is locally implemented pending user review and not published, reviewed 2026-12-03 at clean dev checkout `fe67a32a0605c5591dff334b4ce8339f4e525295`. The unavailable remote checkout is distinguished from reachable citation ref `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, with all 34 referenced source files checked identical. Exactly 32 authored/indexed articles now include G01–G21 plus this first Execution Walkthrough; W02–W10 and full API/contract/symbol/security/operations/decisions remain planned. W01 adds an isolated typed 50-interaction register, 78 complete fictional boundary/state views, four phases and a page-local numbered directional overlay on the unchanged System Overview image. Its 25 hotspots/geometry, eight canonical assets/downloads, shared viewer and prior 31 article bytes/provenance/approval labels remain unchanged. Native narrative/disclosures provide full SSR/no-JavaScript content; synthetic payloads are excluded from Pagefind. The overlay is not embedded in canonical downloads. No credential/session/capture loading, auth/runtime execution, sign-in, cloud call, simulator, deployment or publication is introduced. Source-derived fictional success is not verification, deployed parity or security certification; prior publication/privacy/license/dependency/trigger-isolation, stopped-QA/Cognito, inactive-helper and sidebar-reflow gates remain.

W02 Google Return is locally implemented pending user review and not published, reviewed 2026-12-05 at clean checkout `314a2fd76db4637d29fac4d814e386b2d4301ae7`. All 40 cited files match local previously reachable citation revision `aebde9509cc65dacce1dbf486d07347b1ebd4acf` after line-ending normalization; no new remote verification is claimed. The site now has **33 authored/indexed articles**: O01–O03, A01–A07, G01–G21 and W01–W02. W02 adds 52 numbered source-derived interactions with 132 complete fictional views, separate Cognito-mediated login and direct explicit-linking timelines, a page-local external-provider lane, role-specific inline objects and fresh-result discovery. All prior article bytes/provenance, W01 data/navigation, shared viewers, safe-fragments protection, geometry and eight canonical assets remain unchanged. Historical count/future-work statements above retain their dates; current remaining walkthroughs are W03–W10. No auth/runtime execution, live provider/cancellation validation, credential loading, publication or deployment is introduced.

## Install and review

Use **Node.js 22**. Run from the repository root; `website/` is intentionally outside the root npm workspace list and owns its lockfile. Application dependencies, scripts and CI are unchanged.

```sh
npm --prefix website ci
npm --prefix website run typecheck
npm --prefix website run build
npm --prefix website run serve -- --port 3187
```

Open **http://127.0.0.1:3187/SOC_BOT/**, **http://127.0.0.1:3187/SOC_BOT/overview/capabilities/**, **http://127.0.0.1:3187/SOC_BOT/overview/repository/** or **http://127.0.0.1:3187/SOC_BOT/architecture/**. `serve` binds to loopback. Choose another unused port if necessary; do not stop someone else's server. The optimized build is the indexed review mode: build runs asset preparation → Docusaurus static generation → Pagefind over final article HTML. Rebuild and refresh after changes.

G01 review: **http://127.0.0.1:3187/SOC_BOT/guides/infrastructure/**. This System Guides article owns implementation wiring, not an exhaustive symbol reference or deployment runbook. G02–G04 review routes are **http://127.0.0.1:3187/SOC_BOT/guides/authentication/**, **http://127.0.0.1:3187/SOC_BOT/guides/authentication/google-login/** and **http://127.0.0.1:3187/SOC_BOT/guides/authentication/google-linking/**.

G05–G08 review: **http://127.0.0.1:3188/SOC_BOT/guides/frontend/**, then `account-isolation/`, `chat-history/` and `rendering/`. Use an existing intentional preview or an unused port; no application preview is required.

G09–G11 review routes: **http://127.0.0.1:3187/SOC_BOT/guides/orchestrator/**, `request-streaming/` and `agent-loop/`. Use an intentional preview or an unused port; match its build base.

G12–G14 review routes: **http://127.0.0.1:3187/SOC_BOT/guides/orchestrator/persistence-context/**, **http://127.0.0.1:3187/SOC_BOT/guides/orchestrator/private-responses/** and **http://127.0.0.1:3187/SOC_BOT/guides/orchestrator/retry-stop/**. These local pages explain current source; they do not run clients or change stored conversations.

G15–G18 review routes: **http://127.0.0.1:3187/SOC_BOT/guides/investigation/query-tool/**, **http://127.0.0.1:3187/SOC_BOT/guides/investigation/playbooks/**, **http://127.0.0.1:3187/SOC_BOT/guides/glue/** and **http://127.0.0.1:3187/SOC_BOT/guides/glue/source-formats/**. Match the preview build base; no application connection is needed.

G19–G21 review routes: **http://127.0.0.1:3187/SOC_BOT/guides/developer-scripts/**, **http://127.0.0.1:3187/SOC_BOT/guides/evaluation/** and **http://127.0.0.1:3187/SOC_BOT/guides/evaluation/evidence-judgment/**. The Evaluation category links to the substantive G20 parent; no generated category page is added.

W01 review: **http://127.0.0.1:3187/SOC_BOT/walkthroughs/password-session/**. Use `#step-commit` for the conditional session transaction or `#phase-d` for sign-out. New overlay/data files are isolated under `src/components/PasswordSessionWalkthrough*` and `src/data/password-session.ts`; original diagram downloads remain unannotated.

W02 review: **http://127.0.0.1:3187/SOC_BOT/walkthroughs/google-return/**. Login and independent linking have separate collapsed context objects and exact role-aware inspector links. Source notes and output-size/verification limitations are in the slice log.

Architecture review pages live under **http://127.0.0.1:3187/SOC_BOT/architecture/**: `stacks/`, `environments/`, `request-boundaries/`, `storage/`, `data-pipeline/` and `model-and-tools/`.

For source hot reload:

```sh
npm --prefix website run start -- --port 3188
```

`start` also binds to loopback. Its search dialog explicitly says the index is unavailable, even if an earlier production build exists. Pagefind does not index live MDX. Do not use application Vite, credentials, session files or AWS configuration to review this site.

### Malformed fragment navigation

The pinned Docusaurus 3.10.2 anchor-scrolling code throws on invalid percent-encoded URL fragments, such as `#%E0%A4%A`, during client navigation and history changes. `plugins/safe-fragments/` uses the supported [`configureWebpack` hook](https://docusaurus.io/docs/api/plugin-methods/lifecycle-apis#configurewebpackconfig-isserver-utils-content) to guard that one decode operation in the generated bundle. A `URIError` skips anchor scrolling while route callbacks continue; valid anchors, URLs, history entries and page-specific navigation are unchanged. Installed dependencies are never edited, and no global decoder or browser-history override is installed.

The loader requires exactly one match for the affected upstream statement and fails the build if it changes. Review and remove or adapt this workaround when upgrading Docusaurus; it deliberately depends on that internal statement rather than copying the whole framework component. Existing offline typechecking/build checks plus manual W01 and Architecture navigation review verify the integration; no permanent tests are added.

### Base path

`DOCS_BASE_PATH` in `docusaurus.config.ts` is the sole input, default **`/SOC_BOT/`**. All internal navigation, assets, downloads and search use Docusaurus's resolved base. `trailingSlash: true` is consistent across routes. The future Pages hostname is metadata, not publication authorization.

To review at `/`, use the same override for build and serve:

**PowerShell**

```powershell
$env:DOCS_BASE_PATH = '/'
npm --prefix website run build
npm --prefix website run serve -- --port 3189
```

**Bash**

```bash
DOCS_BASE_PATH=/ npm --prefix website run build
DOCS_BASE_PATH=/ npm --prefix website run serve -- --port 3189
```

Open `http://127.0.0.1:3189/architecture/`. After stopping that server, clear the override (`Remove-Item Env:DOCS_BASE_PATH` in PowerShell; `unset DOCS_BASE_PATH` in Bash), rebuild, and serve the default `/SOC_BOT/` preview. Do not serve a build with a different base configuration. No build output is tracked.

## Content and assets

- `docs/index.mdx`: O01 project overview at `/`. `docs/overview/capabilities.mdx` and `repository.mdx`: O02/O03 at `/overview/capabilities/` and `/overview/repository/`. `docs/architecture/index.mdx`: seven-part source-reviewed A01; `stacks.mdx`, `environments.mdx` and `request-boundaries.mdx` add A02–A04 at their matching `/architecture/` paths. `storage.mdx`, `data-pipeline.mdx` and `model-and-tools.mdx` complete A05–A07 at their matching paths. `docs/guides/infrastructure.mdx` begins System Guides at `/guides/infrastructure/`, tracing configuration, references, authority and assets. `docs/guides/authentication.mdx` is the substantive G02 parent, with G03/G04 children in `docs/guides/authentication/`. `docs/guides/frontend.mdx` is the substantive G05 parent, with G06–G08 children in `docs/guides/frontend/`. `docs/guides/orchestrator.mdx` is the substantive G09 parent, with G10–G14 children in `docs/guides/orchestrator/`. `docs/guides/investigation/{query-tool,playbooks}.mdx` adds two Investigation Tools children without an index; `docs/guides/glue.mdx` is the substantive G17 parent with G18 `docs/guides/glue/source-formats.mdx`. `docs/guides/developer-scripts.mdx` adds G19; substantive `docs/guides/evaluation.mdx` and `docs/guides/evaluation/evidence-judgment.mdx` complete G20/G21. `docs/walkthroughs/password-session.mdx` adds W01 with isolated overlay/data components. W02 `docs/walkthroughs/google-return.mdx` adds the separate Google return/linking walkthrough. Exactly thirty-three authored articles; no separate `/index/` home or category placeholder pages.
- `sidebars.ts`: nine destination sections registered, only the three real content groups rendered. Absent sections are planned, not empty pages or fake reference coverage. The installed classic theme's `themeConfig.docs.sidebar.hideable: true` supplies the desktop whole-sidebar collapse/reopen controls. Category defaults and auto-collapse behavior are unchanged; mobile retains its existing drawer. No custom sidebar state or persistence is added.
- New architecture matrices use scoped minimum column widths and horizontal scrolling within the table wrapper on narrow screens. Whole-sidebar collapse releases article space up to the existing 960px readable width. The standard theme can shift the visible reading position during reflow at a deep section; its hash remains intact and the table-of-contents link returns to that section. No custom scroll-restoration behavior is added.
- `src/components/`: diagram controls, inspector and keyboard modal. `src/data/components.ts`: typed 25-element component manifest, pinned source/guide links. `src/data/diagram-geometry.json`: versioned export geometry.
- `src/css/`: documentation-only tokens. CSS Modules isolate custom components. Narrow theme wrappers add article-only search indexing and the local search dialog; no application components, clients or session hooks are imported.
- `static/`: only explicitly approved public inputs. `scripts/prepare-assets.mjs` copies exactly the native/SVG/PNG triples for `Docs/Diagrams/system-overview.drawio` and `Docs/Diagrams/data-pipeline.drawio` into ignored `static/generated/diagram/`. It verifies approved source/copy SHA-256 hashes, SVG viewBox and every native node's absolute geometry (including export offset), plus the two exact tracked screenshot filenames/hashes below. Missing, altered or unknown inputs fail validation. Asset changes require a deliberate provenance review; never refresh hashes merely to silence failure.

### Focused Data Pipeline artwork

A06 uses a plain local SVG image with native full-size navigation and editable/SVG/PNG downloads; there is no second viewer or hotspot map. Narrow screens scroll the image locally instead of shrinking all labels. The image/text path and legend separate preparation from investigation, one Data bucket’s logical prefixes, rejected output and metadata/governance dependencies.

New artwork provenance: **2026-11-28 · data-pipeline-v1**. The native file retains editable cells/connectors and verified AWS Architecture Icons via draw.io’s `aws4` stencils. Light SVG/PNG previews are **1035 × 1309**, include the same graph model and have no external resource requirements. They were rendered/exported with the draw.io editor; normal builds require neither that editor nor an icon service. No redistribution license is implied. These hashes freeze the locally reviewed revision pending user approval:

| Artifact | SHA-256 |
| --- | --- |
| `data-pipeline.drawio` | `be7f5e0a0ebff37b5ff60269c75ed6e68d4d133519634c7f79f6891998caeee6` |
| `data-pipeline.drawio.svg` | `070317c585fb27a38ff1a8ee489514476048a083c0ee42861e873752d66cd971` |
| `data-pipeline.drawio.png` | `77e45488f48a097374c114190a5c3781c0ac1c48525e12f3f76129f96b03404e` |

### Approved application screenshots

`static/screenshots/` holds byte-for-byte canonical JPEG inputs, captured **2026-11-28** from a disposable copy of SOC Bot's disconnected local frontend and approved by the user after visual review. Both are labeled **Disconnected application preview with synthetic content**. The conversation, answer, timestamps and evidence references are invented; no authentication/backend/model execution is established. Visible preview/synthetic labels and complete image frames remain unchanged.

| Tracked input | Intrinsic dimensions | Approved SHA-256 |
| --- | --- | --- |
| `soc-bot-desktop-1440.jpg` | 1440 × 1000 | `3d651a4974f377fad7238b08f7c00a6e8c4b35867865ccb7641be7dc54821ebe` |
| `soc-bot-mobile-390.jpg` | 390 × 1184 | `73fe61424541572fd6a7f7bae3f57a601639c673e1caf3b3dbfe1b76e874155d` |

The mobile viewport was configured as 390 × 1200, but the approved JPEG's actual frame is 390 × 1184; use those intrinsic dimensions. Both evidence references are visible; further next-step guidance continues below the captured transcript. Only basic JFIF metadata is present, without EXIF/location/comment fields. Source captures originally lived in an ignored local review directory; normal builds use only the tracked copies, never local capture tooling, fixture activation or temporary paths. No image was cropped, retouched or regenerated. The native mobile disclosure and ordinary full-resolution links use the configured documentation base; the mobile figure never exceeds its natural width.

The diagram remains an external image element, never injected SVG/HTML. It has a text alternative, unchanged downloadable source/previews and an accompanying article usable without JavaScript. Native fullscreen is used when available; an accessible expanded dialog is the fallback. Component selection also has grouped, full-sized list/select controls for mobile/keyboard users. The image itself retains a white background in either theme so the approved colors are unchanged.

Search indexes only authored article bodies. Chrome, repeated inspector details and downloads are excluded; result excerpts are rendered as plain text. Bundles, index fragments and results resolve locally through the same base. There is no external search, telemetry, remote font, icon CDN, iframe or live execution widget. Source links are ordinary pinned GitHub links, not prefetched source imports.

**Public-input allowlist:** the thirty-three MDX articles; the reviewed component text/geometry; local website configuration/theme/CSS/JS and installed static framework assets; the six named diagram files; and exactly the two canonical screenshots above. Do not point a static/content plugin at the repository root, all of `Docs/`, archives or `.temp` files. Evaluator keys/reports, private diagnostics, credentials, sessions, downloaded evidence and real application endpoints are excluded. The fabricated answer remains inside the image rather than searchable prose. Inspect HTML, JS, maps, downloads and search after each content change. A Git ignore rule alone is not a publication control.

## Dependencies and boundaries

The independent lockfile pins Docusaurus **3.10.2**, React/React DOM **19.3.1**, MDX React **3.1.1**, Lucide React **1.82.0**, Pagefind **1.6.0** and TypeScript **5.9.3**. Docusaurus supports React 18/19 and Node 20+; this package deliberately uses the project's Node 22 requirement. No forced peer resolution, application dependency change or unused reference generator is included.

The initial registry audit reports **22 findings (6 moderate, 1 high, 15 critical, including transitive propagation)** in the Docusaurus build/development dependency tree: notably `tinypool`, `serialize-javascript` and the `sockjs`/`uuid` chain. They are unresolved; the latest selected stable Docusaurus release still constrains affected major versions. The suggested forced downgrade is not applied, and warnings are not hidden. Use trusted authored MDX only and loopback review; reassess dependencies before publication or broader exposure. This is not a claim that the dependency tree is vulnerability-free or that every finding is exploitable in the emitted static site.

No application build, CDK synthesis, AWS access, paid evaluation or stopped application QA campaign is part of this package. Future hosting needs separate publication/trigger isolation and a license/content review. No repository LICENSE was found; original diagram/AWS-icon provenance is preserved, without inventing a redistribution license.

Tooling references: [Docusaurus installation](https://docusaurus.io/docs/installation), [base-path/static deployment configuration](https://docusaurus.io/docs/deployment), [SSR-safe client boundaries](https://docusaurus.io/docs/advanced/client), [Pagefind post-build indexing](https://pagefind.app/docs/running-pagefind/) and [local search API](https://pagefind.app/docs/api/).

## Later reference integrations (not implemented)

- **TypeScript:** TypeDoc JSON plus supplemental compiler extraction for meaningful internal/inferred declarations. Exports alone are not full coverage. Canonical identity is repository path + lexical scope + name, with explicit overload/merge anchors and exclusions.
- **Python:** Griffe static extraction with dynamic inspection disabled; do not import or execute application modules. Use the same canonical ownership discipline.
- **Review state:** extracted signatures and human-reviewed explanations are separate states. Counts in the content map are assignments, never coverage percentages.
- **API Reference:** a reviewed OpenAPI specification and Scalar renderer with live Try it disabled. HTTP contracts belong there; implementation types remain under their defining modules. No empty viewer/specification or generator dependencies are installed now.

Continue through the [content map](../Docs/Website-Content-Map.md) and [inventory](../Docs/Documentation-Inventory.md) after review of O01–O03, A02–A07 and G01–G21. The Architecture page set, G01–G21 and W01–W02 are locally implemented; API/code references and later sections remain planned; this handoff authorizes neither their implementation nor publication.


W03 Account Switch and W04 Chat Turn are locally implemented, pending user review and not published, reviewed **2026-12-06** at clean checkout `cbce5c3df811d45959f380d6005963b9e1c15522`. Current coverage is **35 authored/indexed articles**: O01–O03, A01–A07, G01–G21 and W01–W04; W05–W10 remain planned. W03 uses a static two-tab timeline; W04 uses an isolated numbered overlay on the unchanged canonical diagram, with complete role-local fictional objects. Current-source citations were compared locally with previously reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf`; no fresh remote verification, live account/model/provider execution or publication is claimed. Earlier dated coverage/validation entries remain historical.

## Current walkthrough coverage — 2026-12-06

W05 [Query](docs/walkthroughs/query.mdx), W06 [Playbook Retrieval](docs/walkthroughs/playbook-retrieval.mdx) and W07 [Retry](docs/walkthroughs/retry.mdx) are locally implemented, pending user review and not published. Reviewed 2026-12-06 at clean starting checkout `b681b9679caf4051339a3677553b32b822408469`; cited source was compared locally with previously reachable `aebde9509cc65dacce1dbf486d07347b1ebd4acf`, with no new network reachability claim. Current coverage is **38 authored/indexed articles**, O01–O03, A01–A07, G01–G21 and W01–W07; **W08–W10 remain planned**. The three isolated canonical-image overlays have complete role-local inert objects: controlled query/checkpoint/status/bounds; a counterfactual one-document corpus with exact ordered CRLF excerpts; and read-only retry preparation followed by independent admission, evidence reuse and completed replay. Earlier article bytes/provenance, W01–W04, canonical assets/geometry and runtime remain unchanged. Historical dated counts/future-work notes above retain their context; publication/privacy/license/dependency gates, stopped QA/Cognito work, inactive retry helper and deferred sidebar behavior are preserved. No live service parity or authentic transcript is claimed.
