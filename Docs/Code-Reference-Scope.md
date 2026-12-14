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

## Authoring Status

As of 2026-12-13, every agreed selected Infrastructure treatment above is locally authored, with user visual approval pending. This does not mean exhaustive module/helper coverage, deployment validation or publication. Current source must be checked again when implementing. Do not treat these selections as exhaustive function coverage or authorization to execute tooling, change application behavior or publish the site.
