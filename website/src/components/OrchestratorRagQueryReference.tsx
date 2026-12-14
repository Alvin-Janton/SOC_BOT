import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import {Code, Json, Pair} from './RejectedFunctionReference';
import {queryCompilationExamples as e} from '../data/reference/query-compilation';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import styles from './RejectedFunctionReference.module.css';

const targets = new Set(['orchestrator-constructor', 'orchestrator-identity', 'orchestrator-configuration', 'orchestrator-outputs',
  'rag-constructor', 'rag-access', 'rag-configuration', 'rag-outputs', 'compile-query', 'filters-sql', 'time-sql']);

/** Reuses the page-local guarded disclosure approach without routing/history changes. */
function useMemberTargets(root: React.RefObject<HTMLDivElement | null>): void {
  const location = useLocation();
  useEffect(() => {
    let frame = 0;
    const reveal = (): void => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        let id: string;
        try {id = decodeURIComponent(window.location.hash.slice(1));} catch {return;}
        if (!targets.has(id)) return;
        const target = document.getElementById(id);
        if (!target || !root.current?.contains(target)) return;
        if (target instanceof HTMLDetailsElement) target.open = true;
        for (let parent = target.parentElement; parent && parent !== root.current; parent = parent.parentElement) {
          if (parent instanceof HTMLDetailsElement) parent.open = true;
        }
        target.tabIndex = -1; target.scrollIntoView({block: 'start'}); target.focus({preventScroll: true});
      });
    };
    const sameTargetClick = (event: MouseEvent): void => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!anchor) return;
      const url = new URL(anchor.getAttribute('href')!, window.location.href);
      if (url.origin === window.location.origin && url.pathname === window.location.pathname && url.search === window.location.search
        && url.hash && url.hash === window.location.hash) reveal();
    };
    reveal(); window.addEventListener('hashchange', reveal); window.addEventListener('popstate', reveal);
    document.addEventListener('click', sameTargetClick);
    return () => {window.cancelAnimationFrame(frame); window.removeEventListener('hashchange', reveal);
      window.removeEventListener('popstate', reveal); document.removeEventListener('click', sameTargetClick);};
  }, [location.pathname, location.hash, root]);
}
/** Native independent method disclosure, without controlled open state or exclusive accordion. */
function Member({id, name, access, signature, children}: {id: string; name: string; access: string; signature: string; children: React.ReactNode}): React.JSX.Element {
  return <details id={id} className={styles.method}><summary><strong>{name}</strong><span className={styles.access}>{access}</span><code>{signature}</code></summary>
    <div className={styles.methodBody}>{children}</div></details>;
}
/** Highlights readable SQL while retaining the existing scoped, search-excluded viewer styling. */
function Sql({label, text}: {label: string; text: string}): React.JSX.Element {
  return <div className={styles.object} data-pagefind-ignore><p className={styles.label}>{label}</p>
    <CodeBlock language="sql" showLineNumbers={false}>{text}</CodeBlock></div>;
}
/** Infrastructure provisioning reference; distinct from the runtime Orchestrator class. */
export function ChatOrchestratorInfrastructureReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>ChatOrchestrator extends Construct and configures a private streaming Lambda. Its constructor does not admit a user, run the tool loop or create an API. Frontend owns incoming API integration and invocation; the role below invokes two tools in the outgoing direction.</p>
    <Code language="text" label="Resource/configuration handoffs, not executed requests" text={'AiStack: history table + query/RAG functions + database name + maximum days\n  → ChatOrchestrator: role, logs, Lambda and eight environment fields\n  → AiStack adds EXPECTED_ACCOUNT_ID\n  → Frontend uses function reference for authenticated incoming integration\n\nRuntime handler → durable admission → Bedrock/tool loop (separate source owners)'}/>
    <ul className={styles.directory}>{[['orchestrator-constructor','Inputs'],['orchestrator-identity','Authority'],['orchestrator-configuration','Lambda / environment'],['orchestrator-outputs','References']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="orchestrator-constructor" name="ChatOrchestrator / constructor" access="public" signature="constructor(scope: Construct, id: string, props: ChatOrchestratorProps)">
      <Code label="Complete six-field project Props" text={'interface ChatOrchestratorProps {\n  readonly deploymentEnvironment: DeploymentEnvironment;\n  readonly chatHistoryTable: ITable;\n  readonly queryToolFunction: IFunction;\n  readonly ragToolFunction: IFunction;\n  readonly databaseName: string;\n  readonly maxQueryWindowDays?: number;\n}'}/>
      <p>scope/id place the child construct. deploymentEnvironment is dev | demo. AiStack passes its history table, two existing tool functions and Data database.ref, rather than creating those resources here. maxQueryWindowDays defaults to 30 when nullish; validation requires a numeric integer from 1 through 366, with no numeric-string coercion.</p>
      <ol><li>Derive names, create the managed log group and Lambda-trusted execution role.</li><li>Attach the explicit permissions described below.</li><li>Locate the tracked handler from source/compiled directory candidates; fail if absent. Configure NodejsFunction with those existing references.</li><li>Name the inline policy, add policy/log dependencies, acknowledge specific reviewed findings, tag the construct and expose outputs.</li></ol>
      <p>Path lookup is supporting configuration, not a separate handlerEntry reference. Runtime dispatch is documented in the <Link to="/guides/orchestrator/">orchestrator guide</Link> and <Link to="/reference/lambda/ai/chat-orchestrator/orchestrator/">runtime Orchestrator class reference</Link>.</p>
    </Member>
    <Member id="orchestrator-identity" name="Execution identity and exact grants" access="constructor responsibility" signature="Lambda trust + application boundary + explicit identity statements">
      <p>Role name: SOC_BOT_{'<ENV>'}_RUNTIME_APPLICATION_CHAT_ORCHESTRATOR. Its trust principal is lambda.amazonaws.com; the imported ceiling is SOC_BOT_{'<ENV>'}_BOUNDARY_APPLICATION, with SOCBOTAccessClass=application inventory metadata. Trust permits assumption; a boundary limits permissions and does not grant them.</p>
      <table><thead><tr><th>Identity actions</th><th>Resource / condition</th></tr></thead><tbody>
        <tr><td>logs:CreateLogStream, logs:PutLogEvents</td><td>Only its /aws/lambda/SOC-BOT-{'<ENV>'}-CHAT-ORCHESTRATOR:* log streams</td></tr>
        <tr><td>dynamodb:GetItem, PutItem, Query, UpdateItem</td><td>Only props.chatHistoryTable.tableArn; no index ARN or DeleteItem grant</td></tr>
        <tr><td>lambda:InvokeFunction</td><td>Exactly props.queryToolFunction.functionArn and props.ragToolFunction.functionArn</td></tr>
        <tr><td>bedrock:InvokeModelWithResponseStream</td><td>Exact account-scoped configured inference-profile ARN</td></tr>
        <tr><td>bedrock:GetInferenceProfile</td><td>That same inference-profile ARN</td></tr>
        <tr><td>bedrock:InvokeModelWithResponseStream</td><td>Approved foundation-model ARN, Region wildcard, empty account; StringEquals bedrock:InferenceProfileArn requires the exact configured profile</td></tr>
      </tbody></table>
      <p>Transactional conditional Put/Update persistence uses the underlying item permissions; there is no invented dynamodb:TransactWriteItems action. No direct Athena actions, security-log S3 reads or model AWS identity are added. Tool execution authority belongs to each tool's own role.</p>
      <Code label="Defining shared non-secret configuration" text={"BEDROCK_INFERENCE_PROFILE = {\n  profileId: 'us.anthropic.claude-sonnet-4-6',\n  foundationModelId: 'anthropic.claude-sonnet-4-6',\n  sourceRegion: 'us-east-1',\n}"}/>
      <Code language="text" label="ARN construction; symbolic CDK values, not a resolved policy dump" text={'Profile: arn:${Aws.PARTITION}:bedrock:us-east-1:${Aws.ACCOUNT_ID}:inference-profile/us.anthropic.claude-sonnet-4-6\nModel:   arn:${Aws.PARTITION}:bedrock:*::foundation-model/anthropic.claude-sonnet-4-6\nCondition: StringEquals bedrock:InferenceProfileArn = Profile above'}/>
      <p>The Region wildcard covers routing destinations for this one model, not arbitrary models/profiles. The foundation-model statement requires the profile condition; it is not direct model invocation authority. Resource-specific validation acknowledgements document reviewed log/model wildcards and the Node runtime; they add no effective permission.</p>
    </Member>
    <Member id="orchestrator-configuration" name="Lambda settings and environment ownership" access="constructor responsibility" signature="NodejsFunction Function; eight constructor environment fields">
      <table><thead><tr><th>Setting</th><th>Configured value</th></tr></thead><tbody>
        <tr><td>Function / handler</td><td>SOC-BOT-{'<ENV>'}-CHAT-ORCHESTRATOR; tracked chat-orchestrator/handler.ts export handler</td></tr>
        <tr><td>Runtime / memory / timeout</td><td>Node.js 22; 512 MiB; 15 minutes</td></tr>
        <tr><td>Bundling / dependency lock</td><td>bundleAwsSDK true, externalModules [], minify true, target node22; root package-lock.json resolved from entry directory</td></tr>
        <tr><td>Logs</td><td>/aws/lambda/SOC-BOT-{'<ENV>'}-CHAT-ORCHESTRATOR; one-week retention; dev DESTROY, demo RETAIN</td></tr>
      </tbody></table>
      <Code label="Complete constructor environment mapping; expressions retain CDK references" text={'{\n  DEPLOYMENT_ENVIRONMENT: environment,\n  CHAT_HISTORY_TABLE_NAME: props.chatHistoryTable.tableName,\n  QUERY_TOOL_FUNCTION_NAME: props.queryToolFunction.functionName,\n  RAG_TOOL_FUNCTION_NAME: props.ragToolFunction.functionName,\n  BEDROCK_MODEL_ID: BEDROCK_INFERENCE_PROFILE.profileId,\n  BEDROCK_REGION: BEDROCK_INFERENCE_PROFILE.sourceRegion,\n  DATABASE_NAME: props.databaseName,\n  MAX_QUERY_WINDOW_DAYS: String(queryWindowDays(props.maxQueryWindowDays ?? DEFAULT_QUERY_WINDOW_DAYS)),\n}'}/>
      <p>BEDROCK_MODEL_ID contains the inference profile ID, not the foundation-model ID or ARN. AiStack separately calls function.addEnvironment('EXPECTED_ACCOUNT_ID', this.account) for authenticated invocation checks; that ninth field is not supplied by this constructor.</p>
      <p>The 15-minute Lambda ceiling is separate from runtime's 10-minute acceptance-time turn budget, reserves, API integration/stream timing and the 180-second query deadline. This page does not redefine those bounds. Retaining a demo log group does not stop its one-week event expiration.</p>
    </Member>
    <Member id="orchestrator-outputs" name="Public references, dependencies and tags" access="public resources" signature="function: NodejsFunction; role: Role">
      <p>this.function and this.role are CDK object references. Child CfnOutputs FunctionArn and ExecutionRoleArn expose their respective ARNs; they are distinct from the properties and do not create a public endpoint or invocation grant.</p>
      <p>The role's DefaultPolicy is named SOC-BOT-{'<ENV>'}-CHAT-ORCHESTRATOR-POLICY. function.node.addDependency(policy, logGroup) explicitly fences those resources. Project=SOC_BOT, Environment=dev|demo and ManagedBy=CDK apply at construct scope.</p>
      <p>Frontend owns incoming API/auth integration; this role's two InvokeFunction resources authorize outgoing tool calls. Follow <Link to="/reference/infrastructure/ai/stack/">AiStack</Link> for composition and the existing runtime guides for admission, persistence, replay, cancellation and streaming.</p>
    </Member>
  </div>;
}

/** Private RAG infrastructure configuration; index loading and retrieval remain runtime-owned. */
export function RagToolInfrastructureReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>RagTool extends Construct. It configures one private read-only document Lambda around an existing bucket. It does not load the index, retrieve sections or run model calls during construction.</p>
    <ul className={styles.directory}>{[['rag-constructor','Inputs'],['rag-access','Read authority'],['rag-configuration','Lambda / environment'],['rag-outputs','References']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="rag-constructor" name="RagTool / constructor" access="public" signature="constructor(scope: Construct, id: string, props: RagToolProps)">
      <Code label="Complete two-field project Props" text={'interface RagToolProps {\n  readonly deploymentEnvironment: DeploymentEnvironment;\n  readonly dataBucket: IBucket;\n}'}/>
      <ol><li>Use dev | demo to derive names and create the managed log group and application-class execution role.</li><li>Grant own-log writes and GetObject on playbooks/* of the supplied bucket.</li><li>Locate the tracked rag-tool/handler.ts from source/compiled paths, configure the Lambda and name/fence its policy and log resources.</li><li>Record narrow validation acknowledgements, standard tags and two ARN outputs.</li></ol>
      <p>No new data bucket, index upload, corpus validation or separate path-helper reference is added. Runtime loading, strict request/index validation and retrieval are described in <Link to="/guides/investigation/playbooks/">Playbook Retrieval</Link>.</p>
    </Member>
    <Member id="rag-access" name="Read-only execution authority" access="constructor responsibility" signature="Lambda trust; application ceiling; own logs and playbooks GetObject">
      <p>Role: SOC_BOT_{'<ENV>'}_RUNTIME_APPLICATION_RAG_TOOL. Trust is lambda.amazonaws.com; the ceiling is SOC_BOT_{'<ENV>'}_BOUNDARY_APPLICATION; SOCBOTAccessClass=application is inventory metadata. The boundary is not an access grant.</p>
      <table><thead><tr><th>Identity actions</th><th>Actual scope</th></tr></thead><tbody>
        <tr><td>logs:CreateLogStream, logs:PutLogEvents</td><td>Only /aws/lambda/SOC-BOT-{'<ENV>'}-RAG-TOOL:* streams</td></tr>
        <tr><td>s3:GetObject</td><td>props.dataBucket.arnForObjects('playbooks/*'), including fixed index and indexed Markdown documents</td></tr>
      </tbody></table>
      <p>No bucket listing, writes, security-log reads, Bedrock invocation, public API or orchestrator-invocation grant is created here. ChatOrchestrator separately grants its own role outgoing invocation of this function. Incoming invocation and this role's S3 access are different boundaries.</p>
      <p>The resource-specific object-wildcard acknowledgement spells the imported Data bucket export name. That metadata must be reviewed if export spelling changes; IAM still uses the supplied bucket ARN. Neither the acknowledgement nor an imported boundary proves effective access to an arbitrary bucket.</p>
    </Member>
    <Member id="rag-configuration" name="Lambda and complete environment" access="constructor responsibility" signature="Node.js 22; 512 MiB; three-minute timeout">
      <Code label="All three environment fields; configuration expressions, not a runtime request" text={"{\n  DEPLOYMENT_ENVIRONMENT: environment,\n  PLAYBOOKS_BUCKET_NAME: props.dataBucket.bucketName,\n  PLAYBOOK_INDEX_KEY: 'playbooks/index.json',\n}"}/>
      <p>The function is SOC-BOT-{'<ENV>'}-RAG-TOOL with handler export handler, Node.js 22, 512 MiB and a three-minute Lambda timeout. Bundling uses bundleAwsSDK true, externalModules [], minify true, target node22 and the root package-lock.json resolved from the entry. Runtime deadlines and bounded responses have separate owners.</p>
      <p>Its CDK-managed log group is /aws/lambda/SOC-BOT-{'<ENV>'}-RAG-TOOL, with one-week event retention, dev DESTROY and demo RETAIN. Those settings do not establish that a run emitted logs. The specific Node runtime/log/object acknowledgements record reviewed findings only.</p>
    </Member>
    <Member id="rag-outputs" name="Public references and resource ordering" access="public resources" signature="function: NodejsFunction; role: Role">
      <p>The two public properties are CDK references. Child outputs FunctionArn and ExecutionRoleArn separately expose function/role ARNs. The inline DefaultPolicy is named SOC-BOT-{'<ENV>'}-RAG-TOOL-POLICY; function.node.addDependency(policy, logGroup) explicitly orders it after both resources.</p>
      <p>Project=SOC_BOT, Environment=dev|demo and ManagedBy=CDK tags apply at construct scope. <Link to="/reference/infrastructure/ai/stack/">AiStack</Link> supplies the bucket and passes this function to ChatOrchestrator. Runtime handlers and document loaders remain linked context, not new module references.</p>
    </Member>
  </div>;
}

/** Selected pure compilation transformations with complete inert data, never a query runner. */
export function QueryContractReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>This module lives under infra/lib/stacks/ai, so its canonical source owner remains Infrastructure. Its selected functions perform runtime validation and SQL compilation, not CDK provisioning. All objects below are invented documentation values derived from source inspection; none was submitted to Athena or evaluated by the compiler to author this page.</p>
    <Code language="text" label="Compile versus execute" text={'Logical request + configured database + maximum days\n  → compileQuery\n      → validated daily partitions / exact time bounds (timeSql)\n      → ordered typed predicates (filtersSql, including literal conversion)\n      → projection or aggregate columns, ordering and look-ahead limit\n  → CompiledQuery { operation, table, columns, limit, sql }\n\nSeparate query-tool runtime: start → execution ID → status → boundedResults\nNo execution ID, rows or service response is returned by compileQuery.'}/>
    <ul className={styles.directory}>{[['compile-query','compileQuery'],['filters-sql','filtersSql / literals'],['time-sql','timeSql']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="compile-query" name="compileQuery" access="exported" signature="compileQuery(value: unknown, database: string, maxDays: number): CompiledQuery">
      <p>Only query_events and aggregate_events compile here. The wider QueryToolRequest dispatch union also has describe_table, query_status and cancel_query, whose runtime behavior is separate. No caller-authored SQL, database override, result destination or undeclared request keys are accepted.</p>
      <Code label="Accepted data-query shapes; shared fields retained in each branch by inheritance" text={"interface DataQueryRequest {\n  readonly table: TableName;\n  readonly start_time: string;\n  readonly end_time: string;\n  readonly filters?: readonly QueryFilter[];\n  readonly limit?: number;\n}\ninterface EventQueryRequest extends DataQueryRequest {\n  readonly operation: 'query_events';\n  readonly fields?: readonly string[];\n  readonly sort?: { readonly field: string; readonly direction: 'asc' | 'desc' };\n}\ninterface AggregateQueryRequest extends DataQueryRequest {\n  readonly operation: 'aggregate_events';\n  readonly metrics?: readonly (\n    { readonly function: 'count' } |\n    { readonly function: 'sum' | 'avg' | 'min' | 'max'; readonly field: string }\n  )[];\n  readonly group_by?: readonly string[];\n}"}/>
      <p>TableName is exactly application_events | waf_events | vpc_flow_events | cloudtrail_events. Allowed columns come from the committed source-specific catalog plus string year/month/day partitions. Identifiers are resolved by exact name, not accepted as SQL fragments.</p>
      <ol><li>Require a plain JSON map (no null, arrays or class instances); reject UTF-8 JSON.stringify(request) size above 16,384 bytes. Validate the two data operations and their exact allowed keys.</li><li>Require configured database soc_bot_dev_security or soc_bot_demo_security. Resolve the allowlisted table; default nullish limit to 25, otherwise require numeric integer 1–100.</li><li>Validate maxDays as numeric integer 1–366; construct time predicates before filters. Join them using AND.</li><li>Build either a deduplicated event projection or approved groups/metrics, with typed output columns and deterministic ordering expressions.</li><li>Return complete compilation metadata and SQL LIMIT limit+1. No query is started, and the returned limit is unchanged.</li></ol>
      <Pair step="Event SELECT" title="Requested order, deduplication and appended provenance" objects={<>
        <Json label="All three call arguments; sort deliberately omitted to demonstrate its default" value={e.event.input}/>
        <Json label="Complete CompiledQuery; sql is the exact unformatted output string" value={e.event.output}/>
      </>}>
        <p>The request supplies action, path, action. The first occurrence of each field survives, then the five provenance names are appended with Set deduplication: event_uid, event_time, source_type, source_s3_key and source_record_ref. Already-requested provenance keeps its original position. The twenty-field input cap is checked before deduplication and before provenance is appended.</p>
        <p>Omitted sort defaults to event_time asc. A supplied sort must be an object containing only field/direction, with an allowed column and exact asc or desc. SQL appends event_uid, source_s3_key and source_record_ref ascending tie-breakers, even if a chosen sort repeats one. The sort field need not be projected.</p>
        <p>The SQL asks for three rows while the returned limit stays two. The later result converter uses this look-ahead, page metadata and its byte cap to report truncation. Compilation does not truncate evidence itself.</p>
      </Pair>
      <Sql label="Same event SQL, whitespace formatted only for reading" text={e.event.output.sql.replace(' FROM ', '\nFROM ').replace(' WHERE ', '\nWHERE ').replace(' ORDER BY ', '\nORDER BY ').replace(' LIMIT ', '\nLIMIT ')}/>
      <p>If fields is nullish, DEFAULT_FIELDS supplies event_uid, event_time, source_type, source_s3_key, source_record_ref, activity_name, status, severity_id, severity, src_ip, actor and resource. Explicit fields must be an array of one to twenty valid column names.</p>
      <Pair step="Aggregate SELECT" title="Count plus integer-column sum with approved groups" objects={<>
        <Json label="Complete aggregate call arguments; large bigint stays a JSON string" value={e.aggregate.input}/>
        <Json label="Complete CompiledQuery; no automatic per-event provenance columns" value={e.aggregate.output}/>
      </>}>
        <p>Approved action and dstport become the first columns. count produces count_rows:bigint; sum(bytes) produces sum_bytes:bigint. GROUP BY preserves the supplied group order. ORDER BY uses the first metric descending NULLS LAST, then each group ascending NULLS LAST. Returned limit 3 means SQL LIMIT 4.</p>
        <p>At most three distinct source-approved groups and one to five metrics are accepted. Nullish group_by defaults to []; nullish metrics defaults to a single count with no field. No groups means no GROUP BY clause. Arbitrary allowlisted projection columns are not automatically valid grouping fields.</p>
        <p>count accepts no field. sum/avg/min/max require int or bigint columns; avg returns decimal, sum bigint, min/max the input integer type. Duplicate output names are rejected, including repeated count or repeated same function/field. There is no implicit event provenance in aggregate outputs.</p>
      </Pair>
      <Sql label="Same aggregate SQL, whitespace formatted only for reading" text={e.aggregate.output.sql.replace(' FROM ', '\nFROM ').replace(' WHERE ', '\nWHERE ').replace(' GROUP BY ', '\nGROUP BY ').replace(' ORDER BY ', '\nORDER BY ').replace(' LIMIT ', '\nLIMIT ')}/>
      <Code label="Complete output contract; not an execution result" text={"type ResultType = CatalogColumnType | 'decimal';\ninterface ResultColumn { readonly name: string; readonly type: ResultType }\ninterface CompiledQuery {\n  readonly operation: 'query_events' | 'aggregate_events';\n  readonly table: TableName;\n  readonly sql: string;\n  readonly limit: number;\n  readonly columns: readonly ResultColumn[];\n}"}/>
      <p>CatalogColumnType is string | timestamp | int | bigint; decimal is an aggregate result type. Later conversion preserves bigint/decimal values as strings, separately from this compilation step.</p>
      <p>ContractError is caller-correctable and has name/message plus an optional ValidationSeed hint containing path and code. Examples below show only present error fields, not undefined values or invented stacks. An invalid configured database instead throws the generic Error with message “Unexpected configured database.” This distinction remains with the runtime caller's error handling.</p>
      <p>MAX_RESPONSE_BYTES=65,536 and QUERY_DEADLINE_SECONDS=180 are exported for other consumers; compileQuery does not enforce response bytes, query elapsed time, workgroup scan bytes or execution ownership. Those belong to the <Link to="/reference/infrastructure/ai/query-tool/">query construct</Link> and <Link to="/guides/investigation/query-tool/">query runtime guide</Link>.</p>
    </Member>
    <Member id="filters-sql" name="filtersSql, including typed literal conversion" access="private internal step" signature="filtersSql(table: TableName, value: unknown): string[]">
      <p>This private function is called by compileQuery after time validation. The input panel names its two arguments; it is not an exported request API. An omitted value produces [], while an explicit list may contain zero to eight filters. Each item must be a plain object with only field, operator and optional value.</p>
      <Code label="QueryFilter at the request boundary" text={"interface QueryFilter {\n  readonly field: string;\n  readonly operator: 'eq' | 'ne' | 'in' | 'is_null' | 'is_not_null'\n    | 'gt' | 'gte' | 'lt' | 'lte' | 'contains' | 'starts_with';\n  readonly value?: string | number | readonly (string | number)[];\n}"}/>
      <Pair step="Ordered predicates" title="Eight complete filters, eight ordered output strings" objects={<>
        <Json label="Complete filtersSql arguments" value={e.filters.input}/>
        <Json label="Complete returned string[]; caller joins it with AND" value={e.filters.output}/>
      </>}>
        <ol><li>Resolve each column and retain array order. Numeric/timestamp comparisons allow eq, ne, gt, gte, lt and lte; string comparisons allow only eq/ne.</li><li>IN requires one to ten values, each checked against the same column type. No OR/nested expression language is introduced.</li><li>is_null and is_not_null emit SQL null predicates and reject any supplied value, including null. They do not compare to the string “null”.</li><li>contains uses strpos(...) &gt; 0 and starts_with uses starts_with(...). Percent/underscore remain literal characters, not LIKE wildcards.</li></ol>
        <p>Apostrophes double inside quoted SQL strings, as shown in the complete predicate output; caller data never becomes identifier or SQL syntax.</p>
      </Pair>
      <table><thead><tr><th>Literal type</th><th>Checks and resulting SQL</th></tr></thead><tbody>
        <tr><td>string</td><td>Must be a string, at most 1,024 JavaScript string code units; rejects characters below U+0020 and U+007F. Quote as a SQL string and double apostrophes. Empty strings are allowed.</td></tr>
        <tr><td>timestamp</td><td>Real UTC ISO instant ending Z, seconds plus optional one–three fractional digits; canonical millisecond validation rejects rollover. Emit TIMESTAMP 'YYYY-MM-DD HH:mm:ss.SSS'.</td></tr>
        <tr><td>int</td><td>Safe integer JavaScript number within −2,147,483,648 through 2,147,483,647. Numeric strings and fractional/nonfinite/unsafe numbers are rejected.</td></tr>
        <tr><td>bigint</td><td>Safe integer number, or signed decimal string matching an optional minus and 1–19 digits within signed 64-bit range. String form is required beyond JS safe precision. BigInt canonicalization removes leading zeroes and negative zero; no quoted numeric SQL.</td></tr>
      </tbody></table>
      <p>The complete signed 64-bit string range is -9223372036854775808 through 9223372036854775807. A plus sign or whitespace is not accepted. An unsafe JS number is not made safe by this converter. ResultType also includes decimal, but current catalog filter columns are not decimal; decimal is produced by avg results.</p>
      {e.rejections.map((example,index)=><Pair key={index} step={`Rejection ${index+1}`} title={example.error.hint.code} objects={<>
        <Json label="Complete private-function arguments that reject" value={example.input}/>
        <Json label="Actual present error properties; no return value" value={example.error}/>
      </>}><p>{['Ordered string comparisons are disallowed even though the column itself exists.','A null operator requires the value field to be absent; JSON null is still a supplied value.','An int column accepts an in-range number, not a numeric string.','The timestamp matches the spelling pattern but is not a real calendar date.'][index]}</p></Pair>)}
      <p>Unsupported columns/operators, more than eight filters, empty/oversized IN lists and unknown keys reject instead of being ignored. Hints identify schema-owned filter indices/fields and fixed codes; they are correction metadata, not evidence.</p>
    </Member>
    <Member id="time-sql" name="timeSql" access="private internal step" signature="timeSql(request: Record&lt;string, unknown&gt;, maxDays: number): string[]">
      <p>compileQuery supplies a validated numeric maximum day count; consumers normally default it to 30. timeSql itself does not choose the default or perform the 1–366 configuration validation. It returns three predicate strings, not dates, partitions written to S3 or query results.</p>
      <Pair step="Cross midnight" title="Two daily UTC partitions with precise half-open timestamps" objects={<>
        <Json label="Complete focused timeSql arguments; only the two consumed request fields" value={e.time.input}/>
        <Json label="All three returned strings, exact source order" value={e.time.output}/>
      </>}>
        <ol><li>Parse real UTC start/end instants with exact seconds and optional one–three fractional digits. Reject offsets, non-Z times, invalid calendar dates and extra precision.</li><li>Require end−start &gt; 0 and no more than maxDays×86,400,000 milliseconds. Require start year at least 2026 and the instant end−1 ms no later than 2036.</li><li>Start from the UTC midnight containing start, adding one day while the midnight is before end. Join daily year/month/day clauses using OR inside parentheses.</li><li>Return the partition clause, event_time &gt;= start, then event_time &lt; end. The caller joins those with AND, then filters.</li></ol>
        <p>Only dates covered by the range are considered; the timestamp bounds still exclude earlier/later events within those partitions. Month/day use two digits matching catalog projection. This does not create partition markers or ensure data exists.</p>
      </Pair>
      <Pair step="Exclusive midnight end" title="Do not scan an extra end-day partition" objects={<>
        <Json label="Complete focused arguments ending exactly at midnight" value={e.midnight.input}/>
        <Json label="Complete result; September 12 is not a partition candidate" value={e.midnight.output}/>
      </>}>
        <p>The end instant is excluded. The iteration condition midnight &lt; end and the end−1 ms catalog check keep this example in September 11 only. A range ending exactly 2037-01-01T00:00:00Z may still cover the last supported day; extending beyond that end would reject.</p>
      </Pair>
      <p>Nonpositive or oversized windows raise ContractError “Query window must be positive and at most 30 days.” for maxDays=30, with hint &#123;path: [], code: 'TIME_WINDOW'&#125;. Out-of-projection dates raise “Query dates are outside the catalog projection range.” with code CATALOG_DATES and empty path. Incorrect UTC spelling/rollover use TIME_FORMAT at start_time/end_time.</p>
    </Member>
  </div>;
}
