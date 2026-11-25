# Investigation Tools

SOC Bot investigates through two private Lambda tools: a controlled Athena query service and an indexed playbook retriever. The orchestrator invokes them with typed requests; neither exposes an unrestricted public endpoint.

## Query and Retrieval

| Service | Operations | Boundary |
| --- | --- | --- |
| Query | Catalog description, event queries and aggregates; internal start/status/cancel lifecycle | Structured filters, approved tables/columns, bounded time/partition/result/scan controls; no arbitrary SQL |
| Retrieval | `describe_documents`, `describe_document`, `retrieve_sections` | Approved index and complete selected sections under `playbooks/`; no crawling, URL following or arbitrary S3 reads |

The model-facing query tools are `describe_table`, `query_events` and `aggregate_events`. Internal query polling/cancellation is application-owned, not an extra model tool.

Queries cover `application_events`, `waf_events`, `vpc_flow_events` and `cloudtrail_events`. The query role uses the dedicated Athena workgroup, Lake Formation table grants and results-prefix access, not direct reads of raw/normalized logs. Data owns location registration; AI owns query-role grants.

Playbook discovery metadata is not the procedure itself. Guidance must be grounded in retrieved section content; it is not incident evidence or authorization to remediate. Oversized/invalid retrieval fails explicitly rather than trimming warnings or returning partial success.

## Source Map

| Source | Purpose |
| --- | --- |
| [query-tool/](../../infra/lambdas/ai/query-tool/) | Private query handler and lifecycle |
| [query-contract.ts](../../infra/lib/stacks/ai/query-contract.ts) | Typed query acceptance and controlled SQL |
| [catalog-schema.ts](../../infra/lib/shared/catalog-schema.ts) | Approved table/field contracts |
| [rag-tool/](../../infra/lambdas/ai/rag-tool/) | Strict corpus/index loading, section extraction and response validation |
| [playbooks/index.json](../../playbooks/index.json) | Curated document/section metadata, not a detector |
| [validate-playbook-index.ts](../../infra/bin/validate-playbook-index.ts) | Local index/extraction validator and optional previews |

## Local Corpus Validation

After [workspace setup](../Setup.md), run from the repository root. This command builds infrastructure TypeScript, then validates the local corpus; it does not initialize CDK or call AWS.

**Bash**

```bash
npm run playbooks:validate -- --index playbooks/index.json
```

**PowerShell**

```powershell
npm run playbooks:validate -- --index playbooks/index.json
```

| Option | Purpose |
| --- | --- |
| `--index` | Index path; default `playbooks/index.json` |
| `--document-id` | Filter generated previews to one known document; validation still checks every indexed document |
| `--preview-dir` | Write complete local preview JSON under ignored `artifacts/`; omit to write no previews |
| `-h`, `--help` | CLI help; the npm wrapper still builds first |

Additional Markdown files are not available merely because they exist in the folder; only indexed entries are eligible. Validate exact intended revisions and preserve source attribution/licenses. Matching headings are not cryptographic proof of unchanged text.

## Deployed Use and Maintenance

Ask an investigation question through the authenticated [browser](../../frontend/README.md) or [client](../../scripts/README.md); the orchestrator chooses approved tools. Runtime roles do not grant an operator permission to invoke private Lambdas.

Deployment does not publish the playbook corpus. An authorized operator must coordinate the index and all referenced Markdown files, preserving keys/UTF-8 bytes and preventing mixed revisions. Do not upload local preview JSON. Follow [corpus maintenance](../Operations.md#playbook-corpus-maintenance) and [Lake Formation preflight](../Operations.md#lake-formation-governance-and-operator-rollout) before live changes.

Logs, returned rows and retrieved Markdown are untrusted. A successful request, source build or index validation does not prove complete evidence, live permissions or semantic correctness. Query and model use may incur charges.

The [archive](../../documentation-archive/README.md) preserves the full [query contract guide](../../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/AthenaQueryTool/README.md), [RAG contract](../../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/RAGTool/README.md) and orchestrator integration. Detailed schemas, state machines and symbol reference belong in the future website.
