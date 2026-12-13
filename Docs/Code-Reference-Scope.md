# Code Reference Authoring Scope

This is the working list of selected files and behaviors to document on the website. Add domains incrementally after scope discussion. This list supplements the [content map](Website-Content-Map.md) and [inventory](Documentation-Inventory.md); inclusion is an authoring decision, not an implementation or review-completion claim.

Prefer detailed visual references for meaningful transformations, state changes, boundary enforcement and coordination. Straightforward helpers do not need authored reference sections. Full references pair complete current-format synthetic inputs with numbered processing steps and complete outputs or observable effects. Supporting branches stay inside collapsible sections rather than making every detail visible at once.

## Infrastructure: infra/bin

Scope agreed: 2026-12-12. Status: selected for future authoring; no website changes made by this list.

### soc-bot.ts

Source: [infra/bin/soc-bot.ts](../infra/bin/soc-bot.ts)

Treatment: one visual composition reference for the top-level entry point. There are no named functions to document separately.

| Topic | Information to document |
| --- | --- |
| Inputs | CDK_DEFAULT_ACCOUNT; devGoogleLoginEnabled, devFrontendAllowedClientCidr and queryMaxTimeSpanDays contexts; fixed us-east-1 Region; source-defined defaults/coercion/validation and defining helper links |
| Construction flow | Read/validate settings; create shared foundation; construct Data, AI and Frontend for dev/demo; attach AwsSolutionsChecks; synthesize |
| Resource handoffs | Data bucket/database/tables/workgroup passed into AI; AI orchestrator/history table passed into Frontend |
| Dependency distinctions | Explicit AI/Frontend foundation dependencies versus cross-stack resource references; construction order is not a universal deployment sequence |
| Special configuration | Data's named Glue asset bucket and glue/ prefix; caller-credential synthesizers; dev-only Google and WAF configuration |
| Output and effects | Synthesized seven-stack structure, not deployed resources. Explain synthesis/validation failures without printing a complete CloudFormation template |

Reuse Architecture/R01/G01 for broader context and Deployment.md for operational steps; avoid duplicating their full explanations. Imported validators and stack implementations retain their own source owners.

### validate-playbook-index.ts

Source: [infra/bin/validate-playbook-index.ts](../infra/bin/validate-playbook-index.ts)

| Function | Treatment | Information to document |
| --- | --- | --- |
| validateDocuments | Full visual reference | Repository/document inputs; resolve/read Markdown; extract indexed headings and match normalized titles; calculate UTF-8 bytes and Unicode code-point count; return complete ReviewSection[]; accumulate document failures and reject before preview generation |
| writePreviews | Full visual reference | Reviewed sections and output/index paths; resolve destination; preflight targets; build complete preview envelopes; write JSON files; explain overwrite behavior, retained unrelated files and partial writes on filesystem failure |
| documentPath | Compact boundary explanation | Repository/key to resolved regular Markdown file; root redirection and containment checks, including links; return actual resolved path or propagate/reject errors |
| previewDirectory | Compact boundary explanation | Requested destination to checked/created artifacts/ directory; nearest existing ancestor, physical-path containment, mkdir and final realpath check; returned directory and filesystem side effects |
| main | Short coordination flow | CLI flags/defaults/help; resolve compiled entry's repository root; read/parse index including BOM handling; validate every document; check document-id; optionally filter preview output and write files; top-level error reporting/exit status |

Data views belong beside their producing steps:

- Complete representative document/section metadata and Markdown input.
- Complete ReviewSection, explaining document metadata without sections, section metadata, extracted section and size measurements. Verify exact imported shapes before authoring.
- Complete preview envelope: preview_schema_version, document metadata, section with extracted heading_path, source_position, size and markdown.
- Explicitly labeled filesystem paths, logs, void results and error outcomes, rather than fabricated JSON return values.

Important behavior to preserve in explanations:

- document-id filters preview output, not validation; every indexed document is validated first.
- Section sizes are informational; the validator does not truncate section content.
- Preview writes are not transactional. Document-validation and target checks precede writes, but later failures can leave earlier outputs written.
- Existing regular preview files may be overwritten; unrelated files are not removed. Output links/nonregular targets and an output matching the input index are rejected.
- This is local filesystem tooling, not CDK deployment, S3 upload or a live retrieval request.

Explicitly excluded from authored reference: within and diagnostic. Do not add standalone sections or helper explanations for them. Describe relevant path-containment/error behavior only as part of the selected functions above.

## Authoring Status

This list records agreed scope only. Current source must be checked again when implementing. Do not treat these selections as exhaustive function coverage or authorization to execute tooling, change application behavior or publish the site.
