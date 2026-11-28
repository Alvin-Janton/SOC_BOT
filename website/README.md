# Local documentation website

An isolated Docusaurus classic / React / TypeScript / MDX site for local review. It contains a useful project entry and **A01: Architecture Overview**, with the approved system diagram, a source-linked component inspector and Pagefind search. A01 is locally implemented pending user approval, not published. No Pages settings/workflow or application deployment hook is included.

## Install and review

Use **Node.js 22**. Run from the repository root; `website/` is intentionally outside the root npm workspace list and owns its lockfile. Application dependencies, scripts and CI are unchanged.

```sh
npm --prefix website ci
npm --prefix website run typecheck
npm --prefix website run build
npm --prefix website run serve -- --port 3187
```

Open **http://127.0.0.1:3187/SOC_BOT/** or **http://127.0.0.1:3187/SOC_BOT/architecture/**. `serve` binds to loopback. Choose another unused port if necessary; do not stop someone else's server. The optimized build is the indexed review mode: build runs asset preparation → Docusaurus static generation → Pagefind over final article HTML. Rebuild and refresh after changes.

For source hot reload:

```sh
npm --prefix website run start -- --port 3188
```

`start` also binds to loopback. Its search dialog explicitly says the index is unavailable, even if an earlier production build exists. Pagefind does not index live MDX. Do not use application Vite, credentials, session files or AWS configuration to review this site.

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

- `docs/index.mdx`: concise project/docs entry. `docs/architecture/index.mdx`: seven-part source-reviewed A01.
- `sidebars.ts`: nine destination sections registered, only the two real content groups rendered. Absent sections are planned, not empty pages or fake reference coverage.
- `src/components/`: diagram controls, inspector and keyboard modal. `src/data/components.ts`: typed 25-element component manifest, pinned source/guide links. `src/data/diagram-geometry.json`: versioned export geometry.
- `src/css/`: documentation-only tokens. CSS Modules isolate custom components. Narrow theme wrappers add article-only search indexing and the local search dialog; no application components, clients or session hooks are imported.
- `static/`: only explicitly approved public inputs. `scripts/prepare-assets.mjs` copies exactly `Docs/Diagrams/system-overview.drawio`, `.drawio.svg`, `.drawio.png` into ignored `static/generated/diagram/`. It verifies approved source/copy SHA-256 hashes, SVG viewBox and every native node's absolute geometry (including export offset). Diagram changes require a deliberate asset/geometry/provenance review; never refresh hashes merely to silence failure.

The diagram remains an external image element, never injected SVG/HTML. It has a text alternative, unchanged downloadable source/previews and an accompanying article usable without JavaScript. Native fullscreen is used when available; an accessible expanded dialog is the fallback. Component selection also has grouped, full-sized list/select controls for mobile/keyboard users. The image itself retains a white background in either theme so the approved colors are unchanged.

Search indexes only authored article bodies. Chrome, repeated inspector details and downloads are excluded; result excerpts are rendered as plain text. Bundles, index fragments and results resolve locally through the same base. There is no external search, telemetry, remote font, icon CDN, iframe or live execution widget. Source links are ordinary pinned GitHub links, not prefetched source imports.

**Public-input allowlist:** the two MDX articles; the reviewed component text/geometry; local website configuration/theme/CSS/JS and installed static framework assets; the three named diagram files. Do not point a static/content plugin at the repository root, all of `Docs/`, archives or `.temp` files. Evaluator keys/reports, private diagnostics, credentials, sessions, downloaded evidence and real application endpoints are excluded. Inspect HTML, JS, maps, downloads and search after each content change. A Git ignore rule alone is not a publication control.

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

Continue through the [content map](../Docs/Website-Content-Map.md) and [inventory](../Docs/Documentation-Inventory.md) after A01 review. Do not begin another section as part of this handoff.
