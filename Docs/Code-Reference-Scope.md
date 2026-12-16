# Code Reference Authoring Scope

This is the working list of selected files and behaviors to document on the website. Add domains incrementally after scope discussion. This list supplements the [content map](Website-Content-Map.md) and [inventory](Documentation-Inventory.md); inclusion is an authoring decision, not an implementation or review-completion claim.

Prefer detailed visual references for meaningful transformations, state changes, boundary enforcement and coordination. Straightforward helpers do not need authored reference sections. Full references pair complete current-format synthetic inputs with numbered processing steps and complete outputs or observable effects. Supporting branches stay inside collapsible sections rather than making every detail visible at once.

## Infrastructure: infra/bin

Scope agreed: 2026-12-12. Status as of 2026-12-13: both infra/bin destinations locally authored; source/offline verification completed in this slice, visual approval pending. soc-bot is composition coverage; the validator has the selected five-function treatment below, not exhaustive function coverage.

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

## Infrastructure: infra/lib/shared

Scope agreed: 2026-12-13. No additional function-level documentation is needed for this folder. Keep searchable source links and a brief folder responsibility description; do not create visual function walkthroughs or separate helper explanations.

Retry/cancellation behavior, validation diagnostics and catalog relationships belong in the relevant existing guides, API references and consuming-module explanations. Revisit an individual helper only if it becomes a recurring source of confusion.

## Infrastructure: infra/lib/stacks/cicd-foundation

Scope agreed: 2026-12-13. Current status: foundation composition and ten selected policy-builder entries locally authored; visual approval pending. Selected helper exclusions below remain deliberate.

Treatment: inputs and concise written explanations of responsibilities, authority and restrictions. Large policy JSON output panels or synthesized resource dumps are not required. A small role-relationship diagram is useful where it clarifies composition. If an example object is included, it must still be complete for its chosen scope.

### cicd-foundation-stack.ts

Source: [cicd-foundation-stack.ts](../infra/lib/stacks/cicd-foundation/cicd-foundation-stack.ts)

| Scope | Information to document |
| --- | --- |
| CicdFoundationStack / constructor | Shared foundation resources; dev/demo composition; exposed stack outputs |
| createEnvironmentFoundation | Environment/provider inputs; deployment role versus CloudFormation execution role; policy attachments; runtime boundaries; retained asset bucket |
| createApiGatewayLogging | Shared Regional logging role/account setting; permitted log destinations; retention behavior |

Do not author separate explanations for createManagedPolicy, applyTags, acknowledgeIamWildcards or iamWildcardFindings. Explain once in the selected composition context that CDK validation acknowledgements record reviewed exceptions; they do not grant permissions.

### policy-statements.ts

Source: [policy-statements.ts](../infra/lib/stacks/cicd-foundation/policy-statements.ts)

Use grouped compact entries, not a full visual walkthrough for every builder:

| Group | Selected functions |
| --- | --- |
| Deployment authority | deploymentStatements |
| Provisioning permissions | dataAndAnalyticsStatements, aiApplicationStatements, frontendApiStatements, frontendWafStatements, frontendOriginSecretStatements, observabilityStatements |
| Runtime role management | runtimeIamStatements |
| Runtime permission ceilings | runtimeBoundaryStatements |
| API logging permissions | apiGatewayLoggingStatements |

For each selected builder, document its input and consumer, the authority described by its returned statements, important resource scopes/conditions/explicit denies, and meaningful dev/demo differences. Policy builders return statements; the stack assembles and attaches policies to roles. Do not imply that calling a builder grants access.

Give runtimeBoundaryStatements the most detail: compare application/query/Glue ceilings and explain that a permissions boundary limits permissions rather than granting them.

Explain EnvironmentResources once as the shared input shape. Do not add individual sections for environmentResources, runtimeBoundaryArn, glueCatalogResources or capitalize. Explain the internal Cognito policy restrictions within aiApplicationStatements, not as a standalone cognitoUserPoolStatements reference.

## Infrastructure: infra/lib/stacks/data

Scope agreed: 2026-12-13. Current status: DataStack class/constructor composition locally authored with supporting Athena/location configuration; visual approval pending. ApplicationGlue is locally authored; Athena/location remain supporting-only without separate module references. Focus on resource composition and configuration; actual Python normalization behavior belongs in the Glue documentation.

### data-stack.ts

Source: [data-stack.ts](../infra/lib/stacks/data/data-stack.ts)

Treatment: compact class/constructor composition reference. A small composition diagram is useful; synthesized JSON is not required.

| Topic | Information to document |
| --- | --- |
| Inputs and exposed resources | DataStackProps; dataBucket, database, tables and workgroup; resources passed onward to AI |
| Bucket configuration | Protection settings; seven-day Athena-result lifecycle; dev/demo removal policies |
| Composition | How ApplicationGlue, ApplicationAthena and LakeFormationLocation are assembled around the same bucket |
| Dependencies | Explicit database/table dependencies before Lake Formation location registration; distinguish construction from resource ordering |

### application-glue.ts

Current status: selected class/constructor responsibilities locally authored on 2026-12-13; visual approval pending. The source-directory helper remains excluded.

Source: [application-glue.ts](../infra/lib/stacks/data/application-glue.ts)

Treatment: class/constructor reference split into collapsible responsibility sections, not one enormous function example.

| Section | Information to document |
| --- | --- |
| Inputs and assets | Environment/bucket inputs; packaging job.py and the Python library |
| Execution permissions | Source/destination prefixes, asset reads, runtime boundary and logging |
| Catalog construction | Four source-specific tables; shared/source columns and comments; Parquet locations; projected date partitions |
| Job configuration | Asset locations and bucket prefixes mapped to Glue arguments; defaults; worker, concurrency, timeout and retry limits |
| Exposed resources | Database and tables consumed by DataStack and downstream infrastructure |

Use complete synthetic examples where they clarify job arguments and partition-location construction. Do not dump every table definition or IAM statement. If an object is shown, keep it complete for the explicitly identified example scope.

Exclude a separate reference for glueSourceDirectory. Briefly mention its source-versus-compiled path lookup under asset packaging.

### Supporting configuration within the DataStack reference

- [application-athena.ts](../infra/lib/stacks/data/application-athena.ts): explain enforced workgroup settings, scan cutoff, result location/encryption and retention. No individual function walkthrough.
- [lake-formation-location.ts](../infra/lib/stacks/data/lake-formation-location.ts): explain normalized-prefix registration, service-linked role and non-hybrid configuration. Distinguish location registration from table-access grants. No individual function walkthrough.

## Infrastructure: infra/lib/stacks/ai

Scope agreed: 2026-12-13. Current status: AiStack and AthenaQueryTool selected class/constructor references locally authored, with supporting ChatHistory/LakeFormationGrants configuration only; visual approval pending. ChatOrchestrator and RagTool selected constructor references, plus compileQuery with focused filtersSql/timeSql and inline literal behavior, are now locally authored; visual approval remains pending. Excluded helper sections remain excluded. Separate infrastructure provisioning/configuration from runtime validation and SQL compilation in query-contract.ts, despite their shared physical folder.

### Infrastructure classes and constructors

Treatment: concise inputs, responsibilities, configuration and important restrictions. Large synthesized resource/JSON outputs are not required. Constructors configure resources; they do not perform an investigation.

| File | Information to document |
| --- | --- |
| [ai-stack.ts](../infra/lib/stacks/ai/ai-stack.ts) | Data inputs composed into history, query, RAG and orchestrator constructs; resource handoffs and resources exposed to Frontend |
| [athena-query-tool.ts](../infra/lib/stacks/ai/athena-query-tool.ts) | Query Lambda configuration; workgroup/catalog inputs; result-prefix access; Lake Formation relationship; execution limits |
| [chat-orchestrator.ts](../infra/lib/stacks/ai/chat-orchestrator.ts) | History/tool inputs mapped to Lambda environment and invocation permissions; Bedrock configuration; separation from direct security-data access |
| [rag-tool.ts](../infra/lib/stacks/ai/rag-tool.ts) | Playbook bucket/index configuration; read-only prefix access; invocation boundary; runtime limits |

Supporting explanations, without separate function walkthroughs:

- [chat-history.ts](../infra/lib/stacks/ai/chat-history.ts), within AiStack: table/GSI configuration, dev/demo retention and absence of automatic expiry. Runtime record handling belongs to the runtime reference, not this construct.
- [lake-formation-grants.ts](../infra/lib/stacks/ai/lake-formation-grants.ts), within the query construct: database DESCRIBE, the four approved table SELECT/DESCRIBE grants and grant dependencies.

Exclude separate documentation for handlerEntry path-resolution helpers.

### query-contract.ts

Source: [query-contract.ts](../infra/lib/stacks/ai/query-contract.ts)

Treatment: visual inputs, processing and outputs for the meaningful runtime transformations. compileQuery produces SQL; it does not execute Athena queries. Keep its actual source ownership here and link runtime consumers rather than creating duplicate definitions.

| Function | Treatment | Information to document |
| --- | --- | --- |
| compileQuery | Full visual reference | Complete event-query and aggregate-query examples; validation and compilation steps; complete CompiledQuery outputs and SQL |
| filtersSql | Focused visual section | Typed filters mapped to SQL predicates; null/IN/string/numeric rules and rejection cases |
| timeSql | Focused visual section | UTC interval mapped to daily partition predicates and exact half-open timestamp bounds |
| literal | Compact explanation within filter compilation | Type checking, escaping and large-integer representation |

Explain request/result types, ContractError and relevant limits alongside these operations, not as a disconnected catalog.

No individual sections for object, onlyKeys, tableName, tableColumns, column, utcTime, stringLiteral, groupingFields or queryWindowDays. Their relevant constraints can be explained within the selected operations.

## Infrastructure: infra/lib/stacks/frontend

Scope agreed: 2026-12-13. Current status: FrontendStack, FrontendHosting and FrontendApi selected class/constructor references locally authored, visual approval pending. Supporting AuthStorage/FrontendIdentity/FrontendWaf remain parent context only; FrontendAuth/FrontendChat and FrontendOriginAccess constructor/createAuthorizer/configureChatAuthorization are now locally authored; FrontendGoogleLogin with supporting trigger wiring and ConversationHistory selected references are now locally authored. All agreed selected Frontend treatments are authored; visual approval remains pending. Use concise configuration references and focused wiring explanations. Authentication/chat data transformations belong under infra/lambdas, not these infrastructure constructors.

### Selected class and constructor references

Treatment: inputs, responsibilities and important configuration/permission boundaries. Complete synthesized resource outputs and repeated endpoint schemas are not required.

| File | Information to document |
| --- | --- |
| [frontend-stack.ts](../infra/lib/stacks/frontend/frontend-stack.ts) | AI inputs; construct composition and relationships; dev/demo differences; browser-origin wiring; exposed outputs |
| [frontend-hosting.ts](../infra/lib/stacks/frontend/frontend-hosting.ts) | Private S3/OAC hosting; static, asset and API routing; caching/forwarding; origin header; timeout distinctions |
| [frontend-api.ts](../infra/lib/stacks/frontend/frontend-api.ts) | API/stage configuration; logging/throttling; gateway responses; shared validator/authorizer; mock health integration |
| [frontend-auth.ts](../infra/lib/stacks/frontend/frontend-auth.ts) | Identity/storage inputs mapped to auth Lambda configuration, permissions and route attachment; optional Google wiring |
| [frontend-chat.ts](../infra/lib/stacks/frontend/frontend-chat.ts) | Existing orchestrator mapped to streaming API integration; request model; authorizer; exact invocation permission |
| [conversation-history.ts](../infra/lib/stacks/frontend/conversation-history.ts) | Existing history table mapped to Lambda configuration and routes; read permissions versus cancellation-control writes |

### Focused wiring references

| File / selected members | Information to document |
| --- | --- |
| [frontend-origin-access.ts](../infra/lib/stacks/frontend/frontend-origin-access.ts): constructor, createAuthorizer, configureChatAuthorization | Secret creation and authorizer construction, then later session/identity/browser-origin configuration; ordering that avoids dependency cycles; distinguish origin verification from user authentication |
| [frontend-google-login.ts](../infra/lib/stacks/frontend/frontend-google-login.ts): constructor, with addCollisionGuard as a supporting section | Staged versus enabled resources: credential container/domain before activation; provider/client/trigger wiring on activation; dev-only scope. Trigger runtime behavior belongs in its Lambda reference |

A small relationship diagram may clarify these wiring sequences; large JSON output panels are unnecessary.

### Supporting coverage only

Explain within the relevant parent references, without individual function walkthroughs:

- [auth-storage.ts](../infra/lib/stacks/frontend/auth-storage.ts): table keys, TTL configuration and retention.
- [frontend-identity.ts](../infra/lib/stacks/frontend/frontend-identity.ts): user pool/password client configuration and retention.
- [frontend-waf.ts](../infra/lib/stacks/frontend/frontend-waf.ts): dev-only IPv4 allowlist and default-block behavior, distinct from authentication.

Exclude standalone explanations for handlerEntry helpers and devFrontendClientCidr. Mention relevant setup constraints only where consumed.

## Infrastructure: infra/scripts/validate-policies.cjs

Scope agreed: 2026-12-13. Current status: compact policy-validator tooling reference locally authored; visual approval pending. Neither default nor analyzer mode was executed for authoring. The resolver remains excluded as a separate reference.

Source: [validate-policies.cjs](../infra/scripts/validate-policies.cjs)

Treatment: compact tooling reference explaining how the project checks its synthesized IAM design. No separate explanation of the recursive resolve helper is needed.

| Topic | Information to document |
| --- | --- |
| Input and prerequisite | Existing infra/cdk.out/CicdFoundationStack.template.json produced by prior synthesis; supported reference resolution and synthetic account values; the script does not synthesize CDK itself |
| Static checks | Policy sizes, role attachment counts and aggregate inline-policy size; cross-environment references; forbidden namespaces; selected Lake Formation actions; managed-policy creation scopes; principal-tag-selected runtime boundaries |
| Outputs and failures | Terminal size/finding messages, thrown validation failures and unsuccessful exit behavior; no normal tracked report file |
| Modes | Default offline inspection versus optional --analyzer, which uses authorized AWS CLI calls to IAM Access Analyzer; analyzer ERROR/SECURITY_WARNING handling and resolved policy copies in an OS temporary directory |
| Limits | Source/template checks do not establish deployed parity or prove effective live permissions; no policy/resource modifications are performed by the validator |
| Example | Small complete synthetic policy-size/finding example appropriate to its mode; do not dump every policy or invent a JSON report contract |

## Infrastructure tooling exclusion

Scope agreed: 2026-12-13. [.github/smoke-tests/resource-policy/run.py](../.github/smoke-tests/resource-policy/run.py) does not need authored Code Reference coverage. Its existing operational README may remain available; do not expand the probe into website documentation as part of this scope.

## Glue: glue/routing.py

Scope agreed: 2026-12-16. Status: planned. Use one module reference for [routing.py](../glue/routing.py), with full synthetic examples for the classifiers and supporting context for the two helpers.

| Function | Treatment | Information to document |
| --- | --- | --- |
| `classify` | Full visual walkthrough | Show all call arguments and the complete `(source, disposition, record)` tuple for two synthetic application inputs: a valid record and a malformed line. Use an event date distinct from the filename date to illustrate normalized event-date partitioning versus quarantine fallback. |
| `classify_vpc_object` | Focused input/output example | Use a complete synthetic `.log` object with a blank first line and a valid second line. Show both yielded tuples in order, including the quarantined blank line, the valid row's physical line reference `"2"`, and the original line terminators. |
| `classify_cloudtrail_object` | Focused input/output example | Use a complete synthetic `.jsonl` object with a blank first line, a valid event on line 2, and a malformed event on line 3. Show the complete yielded sequence: skip the blank, use `eventID` for the valid row's reference, and use `"3"` for the rejected row's reference. |
| `source_key` | Supporting context within `classify` | Show one URI-to-key mapping and explain optional expected-bucket validation. An invalid URI raises an error rather than producing a quarantine record. No standalone panel. |
| `fallback_date` | Supporting context within the quarantine example | Explain how the dated source filename supplies the fallback partition date. A missing or invalid filename date raises an error. No standalone panel. |

Distinguish quarantinable parser/normalizer `ValueError`s from invalid routing or missing required line provenance, which raise instead. Label object-reader outputs as the complete sequence yielded by an iterator, not a returned list. Keep all example fields and raw strings intact, including line terminators wherever preserved by the source. Leave field-by-field normalization to the source-specific transform references.

## Glue: glue/validation.py

Scope agreed: 2026-12-16. Status: planned. Use one module reference for [validation.py](../glue/validation.py), with one section per source parser.

| Function | Treatment | Information to document |
| --- | --- | --- |
| `parse_application_record` | Complete accepted example | Reuse the valid application record planned for routing. Use a timezone offset that crosses a date boundary when converted to UTC. Show the unchanged parsed dictionary and separate UTC `datetime`. Summarize required fields, optional field types and status-code validation in prose. |
| `parse_waf_record` | Complete accepted and rejected examples | Show an epoch-millisecond `timestamp` and a timezone-offset `event_time` representing the same instant. Show a second complete input whose `event_time` conflicts, with the exact `ValueError("conflicting_event_time")`. Cover IP validation and nested evidence shapes in prose. |
| `parse_cloudtrail_record` | Complete accepted example | Use a sparse S3 event with a `userIdentity` object and selected nested evidence. Show which fields stay absent and which pass through unchanged. Explain S3-specific field checks, the optional transfer-byte count and rejection of non-finite values even in nested JSON. Leave actor and resource derivation to the transform reference. |
| `parse_vpc_record` | Complete accepted and rejected examples | Show a full 14-field version-2 line and the full typed dictionary, including a `-` converted to `None`, a numeric-looking account ID retained as text, and the separate UTC start time. Show a second complete line whose end precedes its start, with the exact `ValueError("end_before_start")`. |
| `_vpc_integer` | Supporting context within `parse_vpc_record` | Explain optional versus required missing values, ASCII decimal digits and field-specific upper bounds. No standalone section or example panel. |

Keep examples at the parser boundary: show the exact raw input string and the complete `(dict, datetime)` result or the raised exception. Display the timestamp as a Python `datetime` or explicitly label its UTC text representation. Do not present normalized rows or quarantine envelopes as parser outputs. The JSON parsers return the parsed dictionary without rewriting fields; the VPC parser converts positional text into typed values.

## Glue: glue/severity.py

Scope agreed: 2026-12-16. Status: planned. Use one module reference for [severity.py](../glue/severity.py), with three main scoring sections and short supporting examples or explanations where they clarify a result.

| Function | Treatment | Information to document |
| --- | --- | --- |
| `application_severity` | Two complete scoring examples | Use the same synthetic request to a backup-named path such as `/catalog.bak`, with HTTP 200 in one input and HTTP 403 in the other. Show unchanged match evidence but High versus Medium severity. Summarize the no-match branches in a small rule table. A match with HTTP 200 does not prove exploitation. |
| `waf_severity` | Two complete scoring examples | Use the same invented native WAF rule evidence with `ALLOW` and `BLOCK`. Show High versus Medium and how the output retains native rule evidence rather than applying application signatures. Cover allow without a match, block without a match and unsupported actions in the rule table. An allowed match does not prove compromise. |
| `cloudtrail_severity` | Two complete scoring examples | Compare a successful synthetic S3 `GetObject` with positive bytes and a matching prepared-dataset indicator (Critical) with the same event and byte count but no match (Informational). Summarize the remaining branches in a rule table. The indicators are dataset-specific, not general threat intelligence, and bytes alone do not establish exfiltration. |
| `request_evidence`, `request_matches` | Supporting context within `application_severity` | Show the complete intermediate match list for the scoring example. Explain which request fields are inspected, why values are kept separate and how matches are deduplicated by category, signature and location. No separate walkthroughs. |
| `_safe_evidence_key` | Small complete inline examples | Show the full inputs for one accepted key and one rejected key, with the exact `True` and `False` results. Explain how the result selects a named or positional evidence path. No standalone walkthrough. |
| `_evidence_values` | Small complete inline example | Show all call arguments, including the starting location and a complete nested value. Show every yielded `(location, value)` pair in source order, including a named path and a positional fallback. No standalone walkthrough. |
| `_decoded_forms` | Brief supporting context | Explain bounded decoding where evidence matching is described. No standalone walkthrough. |
| `cloudtrail_status` | Compact decision table within `cloudtrail_severity` | Show how a nonempty `errorCode` or `errorMessage`, or `responseElements.ConsoleLogin == "Failure"`, yields `failure`; otherwise the result is `success`. No separate input/output panel. |

For each scoring example, show the complete input dictionary and full `(score, label, severity_source)` tuple. Preserve the exact serialized `severity_source` string; a labeled parsed view may accompany it but must not replace it. Label iterator examples as yielded sequences, not returned lists. Leave VPC's fixed Informational rule to the VPC transform reference, where it is implemented.

## Glue: glue/config.py

Scope agreed: 2026-12-16. Status: planned. Use one module reference for [config.py](../glue/config.py), separating argument parsing, prefix validation and the resulting configuration object.

| Symbol | Treatment | Information to document |
| --- | --- | --- |
| `parse_config` | Main walkthrough with two complete examples | Show complete synthetic `sys.argv` inputs and full six-field `JobConfig` results: a full run over `raw/` with no `--dates`, and an incremental run over one source with a comma-separated date list containing a duplicate. Show trimming/deduplication and label dates as a `frozenset`, not an ordered list. Explain required arguments, schema version `1`, mode/date rules and the inclusive `0` to `1` rejection threshold. `JOB_NAME` and `schema_version` are required inputs but not stored in the result. |
| `validate_prefixes` | Complete accepted and rejected examples | Show a complete mapping of the three consumed prefixes and the full returned mapping with canonical trailing slashes. Show a second complete mapping whose individually valid prefixes use different buckets, with the exact `ValueError("all data prefixes must use the same bucket")`. Explain the approved S3 roots and URI restrictions. |
| `JobConfig` | Compact class reference | Describe all six fields and reuse the complete results from `parse_config`. The frozen dataclass holds configuration; direct construction does not run parser validation. |
| `JobConfig.sources` | Complete inline examples within `JobConfig` | Reuse the full-run and incremental objects and show the exact all-source and single-source tuples. No standalone walkthrough. |
| `JobConfig.source_input` | Complete inline examples within `JobConfig` | Identify the receiver configuration and show the source argument and exact S3 read prefix for an in-scope source. Show an out-of-scope source and the exact `ValueError("Source is outside the selected input scope")`. No standalone walkthrough. |

Keep the reference at the configuration boundary. Date discovery, partition selection, applying the rejection threshold and S3 reads/writes belong to `job.py`.

## Glue: glue/job.py

Scope agreed: 2026-12-16. Status: planned. Use one module reference for [job.py](../glue/job.py). Explain Spark calls in the job stages where they affect the data, trigger computation or write output, not in a standalone Spark glossary.

| Function | Treatment | Information to document |
| --- | --- | --- |
| `spark_schema` | Small complete input/output example | Show an ordered column tuple with one entry for each supported kind (`string`, `int`, `bigint`, `timestamp`) and the complete resulting `StructType`. Explain type mapping, preserved order and nullable fields. Building a schema does not validate record values. |
| `source_frames` | Complete classified-rows-to-DataFrames example | Reuse the planned application routing records. Identify the Spark session and input RDD by their roles; show every synthetic input tuple and the selected source. Show the valid and quarantine frames in return order, each as an ordered schema and complete row values. Explain the RDD `filter` by source and disposition, `map` into column order using `.get()` (`None` for missing keys), and `createDataFrame` with explicit schemas. Duplicates are preserved. Frame contents are an inspection view, not serialized DataFrames or a row-order guarantee. |
| `main` | Visual execution walkthrough | Show one complete small incremental run: arguments, source objects, available dates, selected dates, valid/rejected counts, exact destinations, written rows and untouched partitions. Show the log summary and distinguish effects from the `None` return. Include a focused failure case where a later source exceeds the rejection threshold and no source is written. Leave field-by-field normalization to the routing and transform references. |

Explain these calls in the `main` walkthrough:

1. **Read and classify.** Cover selected-prefix existence checks, `spark.read.text` with `recursiveFileLookup` and `pathGlobFilter`, and `select` with `input_file_name()` to retain the source URI. App/WAF read lines and use RDD `map`; VPC/CloudTrail use `wholetext=True` and RDD `flatMap` to preserve physical line references. Each whole object must fit in executor memory. `sparkContext.union` combines the classified outputs without deduplicating them.
2. **Select and validate.** Explain `select("year", "month", "day").distinct().collect()` on both valid and quarantine frames: it brings distinct date keys, not evidence rows, to the driver. Show full-mode selection versus incremental intersection and the 366-day limit per source. Explain `concat_ws(...).isin(...)`, `filter` and `count` for the selected-date rejection fraction. Cover `persist(StorageLevel.MEMORY_AND_DISK)` for reuse of classified rows and frames and `unpersist` in `finally` for cleanup.
3. **Write partitions.** Explain the date predicate built from `col` comparisons, the final `select` that excludes partition fields from the Parquet payload, and `write.mode("overwrite").option("compression", "snappy").parquet(...)` at exact normalized and quarantine source/date paths. All selected batches pass validation before writing starts, but writes are sequential and non-atomic. A write failure can leave a partially updated run.

## Glue: glue/transforms/

Scope agreed: 2026-12-16. Status: planned. Put all four normalizers on one `reference/glue/transforms/` page. Use an independent disclosure and stable anchor per normalizer; link each existing module entry directly to its section and keep links to the individual defining files. The package `__init__.py` needs no authored coverage.

| Defining file and function | One complete synthetic input/output example |
| --- | --- |
| [app.py](../glue/transforms/app.py): `normalize_application` | Reuse the parsed application record from Validation. Show HTTP activity and status mapping, request-ID provenance, nested values serialized as JSON strings, and the selected fields retained in `raw_event`. |
| [waf.py](../glue/transforms/waf.py): `normalize_waf` | Reuse a validated WAF rule-match example. Show how `httpRequest` and native evidence map to columns and how `action` maps to status separately from severity. Explain `WAF_EVIDENCE_FIELDS` (source-to-column mapping) and `JSON_FIELDS` (evidence columns serialized as JSON strings) inline, not as standalone sections. |
| [vpc.py](../glue/transforms/vpc.py): `normalize_vpc` | Reuse the parsed VPC row, physical line number and exact raw line with its terminator. Show how provenance and the raw line contribute to `event_uid`, why `source_type` is `vpc_flow`, and why severity remains Informational even for `REJECT`. |
| [cloudtrail.py](../glue/transforms/cloudtrail.py): `normalize_cloudtrail` | Reuse the sparse validated S3 event. Explain the actor fallback, preference for a resource ARN over the S3 URI fallback, and `requestID` versus `eventID`. Show that `raw_event` reserializes the full parsed record rather than preserving the original line formatting. |

Show every call argument and the full returned row for each example, including `None` fields, all partition keys, the full `event_uid`, and exact `raw_event` and `severity_source` strings. Use compact mapping tables for fallback branches rather than adding duplicate full-row examples. Parser rejection behavior belongs in Validation; scoring-rule comparisons belong in Severity.

## Glue: glue/schemas/

Scope agreed: 2026-12-16. Supporting context only. Keep schema files discoverable in the Code Reference index and link to their source definitions. Do not add standalone pages, separate examples for the constants, or duplicate column lists in prose.

- **Transforms:** Explain once that the App, WAF, VPC and CloudTrail schemas extend [COMMON_COLUMNS](../glue/schemas/common.py). Link each normalizer to its source-specific schema. Use the complete normalizer outputs already planned to show fields in context.
- **Job:** Explain how `source_frames` uses the ordered column definitions to build Spark schemas. [PARTITION_COLUMNS](../glue/schemas/app.py) is defined in the App schema module but used for every source, including quarantine frames. The date fields select the output partition path and are omitted from the Parquet payload.

## Authoring Status

As of 2026-12-13, every agreed selected Infrastructure treatment above is locally authored, with user visual approval pending. This does not mean exhaustive module/helper coverage, deployment validation or publication. Current source must be checked again when implementing. Do not treat these selections as exhaustive function coverage or authorization to execute tooling, change application behavior or publish the site.
