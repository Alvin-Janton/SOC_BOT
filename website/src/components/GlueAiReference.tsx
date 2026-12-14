import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import {Code, Json, Pair} from './RejectedFunctionReference';
import {glueAiExamples as e} from '../data/reference/glue-ai';
import styles from './RejectedFunctionReference.module.css';

const targets = new Set(['application-glue-constructor', 'glue-identity', 'glue-catalog', 'glue-job', 'glue-resources',
  'ai-constructor', 'ai-handoffs', 'ai-history', 'ai-resources',
  'query-constructor', 'query-access', 'query-configuration', 'query-grants', 'query-outputs']);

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
/** Selected ApplicationGlue constructor responsibilities, without asset publication or job execution. */
export function ApplicationGlueReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>ApplicationGlue extends Construct. One environment gets one shared on-demand normalization job and four separate catalog tables. The historical NORMALIZE-APP job name does not limit it to application logs.</p>
    <Code language="text" label="Composition, not execution or upload evidence" text={'Existing Data bucket → ApplicationGlue\n  ├─ local job.py asset + library asset → future file-asset publication\n  ├─ Glue role + log groups → configured CfnJob\n  └─ Glue database → application / WAF / VPC / CloudTrail tables\n\nExposed database / tables → DataStack → AiStack catalog and grants'}/>
    <ul className={styles.directory}>{[['application-glue-constructor','Inputs / assets'],['glue-identity','Execution identity'],['glue-catalog','Catalog'],['glue-job','Job'],['glue-resources','Exposed resources']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="application-glue-constructor" name="ApplicationGlue / constructor: inputs and assets" access="public" signature="constructor(scope: Construct, id: string, props: ApplicationGlueProps)">
      <Code label="Complete project Props; Bucket is a concrete CDK type" text={'interface ApplicationGlueProps {\n  readonly deploymentEnvironment: DeploymentEnvironment;\n  readonly dataBucket: Bucket;\n}'}/>
      <p>scope/id identify the child construct; deploymentEnvironment is dev | demo, and dataBucket is the bucket created by DataStack. The constructor uses these references rather than creating a second data bucket.</p>
      <p>Locate the tracked glue/ package using source/compiled-directory candidate paths that contain job.py; fail if neither exists. Package job.py as the separate JobScript file asset and the directory as JobLibrary. No standalone path-helper reference is added.</p>
      <Code language="text" label="Exact library exclusions" text={'job.py\ntest\ntest/**\n__pycache__\n__pycache__/**\n**/__pycache__\n**/__pycache__/**\n*.pyc\n**/*.pyc'}/>
      <p>The library omits the separately supplied script, all local runner/fixture/output content under test/, and Python bytecode/cache paths. This is local code-asset preparation; later publishing uploads code assets, not investigated datasets. Actual normalization runs only when Glue executes the job. None of those operations was run to author this page.</p>
    </Member>
    <Member id="glue-identity" name="Execution identity and logs" access="constructor responsibility" signature="SOC_BOT_<ENV>_RUNTIME_GLUE_APP; glue.amazonaws.com; matching BOUNDARY_GLUE">
      <p>Create the role with trust for glue.amazonaws.com, permissionsBoundary SOC_BOT_{'<ENV>'}_BOUNDARY_GLUE and inventory tag SOCBOTAccessClass=glue. The boundary limits the role; it does not grant any of its broader catalog or prefix permissions.</p>
      <table><caption>Explicit identity grants in this constructor</caption><thead><tr><th>Actions</th><th>Resource scope</th></tr></thead><tbody>
        <tr><td>s3:GetBucketLocation</td><td>The supplied data bucket ARN</td></tr>
        <tr><td>s3:ListBucket</td><td>That bucket, only prefixes raw/source, normalized/source, quarantine/source and their /* descendants, for each source app, waf, vpc and cloudtrail</td></tr>
        <tr><td>s3:GetObject</td><td>raw/app/*, raw/waf/*, raw/vpc/* and raw/cloudtrail/* in that bucket; no raw writes/deletes</td></tr>
        <tr><td>s3:GetObject / PutObject / DeleteObject</td><td>Only normalized/ and quarantine/ subprefixes for those same four sources</td></tr>
        <tr><td>s3:GetObject for code</td><td>Exact JobScript and JobLibrary asset bucket/object ARNs, derived from each asset reference</td></tr>
        <tr><td>logs:CreateLogStream / PutLogEvents</td><td>Only /aws-glue/SOC-BOT-{'<ENV>'}-NORMALIZE-APP/error:* and /output:* log-group ARNs</td></tr>
      </tbody></table>
      <p>The source adds no Glue Catalog action, Lake Formation grant, data-location grant or AWS-managed Glue service policy to this identity here. A broader boundary allow cannot fill that absence. Catalog definitions below are CloudFormation resources created under deployment authority, not runtime catalog grants.</p>
      <p>Both error/output log groups are CDK-managed with one-week event retention, dev DESTROY and demo RETAIN. Demo retention of the group does not disable its event expiration. Logs can have per-run streams; this is not a claim that a particular execution emitted logs.</p>
      <p>Tables explicitly depend on their database. The job references the role and script asset; this constructor does not add an explicit job dependency on its DefaultPolicy, log groups or catalog tables. Creating objects in that order alone is not a CloudFormation readiness fence. Resource-specific validation acknowledgements record accepted findings, not access grants.</p>
    </Member>
    <Member id="glue-catalog" name="Source-specific catalog" access="constructor responsibility" signature="CfnDatabase + four CfnTable resources; UTC date projection">
      <p>Create soc_bot_dev_security or soc_bot_demo_security with catalogId Aws.ACCOUNT_ID and createTableDefaultPermissions []. Each table is EXTERNAL_TABLE with Parquet input/output formats and ParquetHiveSerDe, under a source-specific normalized/ prefix.</p>
      <table><thead><tr><th>Raw source</th><th>Table</th><th>Table location suffix</th></tr></thead><tbody>
        <tr><td>raw/app/</td><td>application_events</td><td>normalized/app/</td></tr>
        <tr><td>raw/waf/</td><td>waf_events</td><td>normalized/waf/</td></tr>
        <tr><td>raw/vpc/</td><td>vpc_flow_events</td><td>normalized/vpc/</td></tr>
        <tr><td>raw/cloudtrail/</td><td>cloudtrail_events</td><td>normalized/cloudtrail/</td></tr>
      </tbody></table>
      <p>Each column list combines COMMON_COLUMNS with its source-specific array from shared/catalog-schema.ts. Source-specific comment maps include shared meanings and overrides; table descriptions and year/month/day comments preserve interpretation limits. Python normalization has separate schema/transform owners: catalog definition does not execute validation or prove automatic equivalence with Python output.</p>
      <Pair step="Focused mapping" title="One complete VPC table parameters object" objects={<>
        <Json label="Complete parameters only; not a full CfnTable. Resolved synthetic bucket, literal projection placeholders" value={e.partitionParameters}/>
        <Code language="text" label="Concrete illustrative date-path substitution, not a written object" text={e.partitionPath}/>
      </>}>
        <p>Integer projection covers years 2026–2036, months 1–12 and days 1–31; month/day have two digits. All three partition-key types are string. The template retains literal $&#123;year&#125;, $&#123;month&#125; and $&#123;day&#125; for Athena to substitute.</p>
        <p>Partition keys describe S3 path components rather than persisted Parquet columns. Projection does not create partitions/folder markers or guarantee that a projected date has files. It is not per-record date validation.</p>
        <p>The account and resolved bucket in this example are invented. VPC's normalized source_type is vpc_flow, while its S3 prefix remains vpc; those are separate contracts.</p>
      </Pair>
      <p>All four tables explicitly add their database as a resource dependency. DataStack separately orders the database and tables before normalized-location registration; this constructor itself does not register the location or grant a query role access.</p>
    </Member>
    <Member id="glue-job" name="Job configuration" access="constructor responsibility" signature="CfnJob NormalizeApplicationJob; local variable job, not a public property">
      <table><thead><tr><th>Setting</th><th>Value</th></tr></thead><tbody>
        <tr><td>Name / engine</td><td>SOC-BOT-DEV-NORMALIZE-APP or SOC-BOT-DEMO-NORMALIZE-APP; Glue 5.0</td></tr>
        <tr><td>Command</td><td>name glueetl; pythonVersion '3'; scriptLocation = script.s3ObjectUrl</td></tr>
        <tr><td>Workers / concurrency</td><td>G.1X, two workers; maxConcurrentRuns 1</td></tr>
        <tr><td>Retries / timeout</td><td>maxRetries 0; 30 minutes</td></tr>
      </tbody></table>
      <Pair step="Complete defaults" title="One resolved synthetic dev configuration" objects={<>
        <Code language="text" label="Chosen scriptLocation; separate from defaultArguments" text={e.assetResolution.scriptLocation}/>
        <Json label="Entire defaultArguments object: all 12 entries, exact string values/flags" value={e.defaultArguments}/>
      </>}>
        <p>The asset object keys shown are invented stand-ins for CDK-generated keys, not published artifacts. The script and library resolve to separate objects in the environment Glue-file bucket under the entry point's synthesizer contract.</p>
        <p>Input defaults to raw/, output to normalized/, quarantine to quarantine/ in one data bucket. Source selection/record handling remains in the shared Python job. mode full, schema_version 1 and maximum invalid fraction 0.05 are passed as strings; runtime parsing enforces their meaning.</p>
        <p>The exact --conf value disables legacy EMRFS folder-marker behavior. Bookmarks are disabled, job insights are false and the custom log-group prefix matches the two managed groups. No crawler, trigger or schedule is created by this constructor.</p>
        <p>The 30-minute Glue timeout is separate from query-tool Lambda timeout, Athena query deadline and bytes-scanned guardrail. Constructing this CfnJob does not run a backfill or upload raw data.</p>
      </Pair>
    </Member>
    <Member id="glue-resources" name="Exposed resources and owner handoff" access="public readonly properties" signature="database: CfnDatabase; tables: CfnTable[]">
      <p>database references the one CfnDatabase; tables preserves [application_events, waf_events, vpc_flow_events, cloudtrail_events] order. DataStack exposes them onward, and AiStack passes them to query metadata configuration and its separate Lake Formation grant construct.</p>
      <p>These are TypeScript/CDK references, not returned JSON or explicit CfnOutputs. Job, role, script/library and log groups are local constructor resources; ApplicationGlue has no public job property. Detailed Python transformation behavior stays in Glue guides and source, rather than being reimplemented here.</p>
    </Member>
  </div>;
}

/** AiStack composition with supporting table configuration, without constructing child resources. */
export function AiStackReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>AiStack extends Stack. It composes private investigation tools, conversation storage, query-role Lake Formation grants and the streaming orchestrator for one environment. Data remains the catalog/bucket/workgroup owner; this stack reuses its references.</p>
    <Code language="text" label="Resource handoffs; arrows are references, not live calls" text={'Data bucket / database / tables / workgroup\n  ├─ AthenaQueryTool ← full AiStack props\n  ├─ RagTool ← environment + data bucket\n  └─ LakeFormationGrants ← database + tables + query role ARN\n\nChatHistory.table + query/RAG functions + database.ref\n  └─ ChatOrchestrator\n\nPublic history table + orchestrator function\n  └─ entry-point FrontendStack inputs (one-way)'}/>
    <ul className={styles.directory}>{[['ai-constructor','Constructor'],['ai-handoffs','Handoffs'],['ai-history','History configuration'],['ai-resources','Public references']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="ai-constructor" name="AiStack / constructor" access="public" signature="constructor(scope: Construct, id: string, props: AiStackProps)">
      <Code label="Complete project-specific interface, separate from inherited StackProps" text={'interface AiStackProps extends StackProps {\n  readonly deploymentEnvironment: DeploymentEnvironment;\n  readonly dataBucket: IBucket;\n  readonly workgroup: CfnWorkGroup;\n  readonly database: CfnDatabase;\n  readonly tables: readonly CfnTable[];\n  readonly maxQueryWindowDays?: number;\n}'}/>
      <p>scope/id identify the Stack; inherited StackProps supplies deployment account/Region, stackName, synthesizer and description. The entry creates SOC-BOT-DEV-AI and SOC-BOT-DEMO-AI, forwarding the matching DataStack resources and configurable query window.</p>
      <ol><li>Create ChatHistory and keep its table.</li><li>Create AthenaQueryTool with props; create RagTool with environment/data bucket.</li><li>Create LakeFormationGrants for the query role, database and tables.</li><li>Create ChatOrchestrator with history, tool functions, database.ref and optional maxQueryWindowDays.</li><li>Add EXPECTED_ACCOUNT_ID to its function, then apply Project=SOC_BOT, Environment=the environment and ManagedBy=CDK stack tags.</li></ol>
      <p>This is source construction order. Resource references and explicit dependencies govern CloudFormation ordering; a line's position is not a general readiness guarantee. The entry's explicit foundation dependency and caller-credential synthesizer remain documented under Application Composition.</p>
    </Member>
    <Member id="ai-handoffs" name="Child inputs and one-way relationships" access="constructor responsibility" signature="Data references → tools/grants; tool functions + history → orchestrator">
      <table><thead><tr><th>Child</th><th>Actual handoff</th><th>Boundary</th></tr></thead><tbody>
        <tr><td>AthenaQueryTool</td><td>Receives props directly, including catalog/workgroup/bucket and optional maxQueryWindowDays</td><td>Owns the query Lambda/role configuration, not the underlying Data resources</td></tr>
        <tr><td>RagTool</td><td>deploymentEnvironment and dataBucket</td><td>Private playbook reader; its own identity has playbooks/* GetObject and own-log writes, not security-log reads</td></tr>
        <tr><td>LakeFormationGrants</td><td>database, tables, queryRoleArn = queryTool.role.roleArn</td><td>Separate AI-owned database/table grants; Data owns normalized-location registration</td></tr>
        <tr><td>ChatOrchestrator</td><td>deploymentEnvironment, this.chatHistoryTable, queryTool.function, ragTool.function, databaseName = props.database.ref, maxQueryWindowDays</td><td>Receives approved tool references and state; no direct Athena or security-log S3 access from these handoffs</td></tr>
      </tbody></table>
      <p>AiStack adds EXPECTED_ACCOUNT_ID=this.account to the orchestrator function for authenticated invocation checks. It forwards maxQueryWindowDays rather than validating it here; consuming query/orchestrator constructs apply the shared default/validation. It does not create a second orchestration API or import Frontend back into AI.</p>
      <p>Child configuration remains owned by its defining construct. Dedicated RagTool and ChatOrchestrator infrastructure module references are now available separately; existing runtime guides retain their own behavior coverage. The model has no AWS identity or direct resource access.</p>
    </Member>
    <Member id="ai-history" name="Supporting ChatHistory configuration" access="composition context, not a separate module reference" signature="{ deploymentEnvironment } → table: Table">
      <table><caption>SOC-BOT-DEV-CHAT-HISTORY or SOC-BOT-DEMO-CHAT-HISTORY</caption><thead><tr><th>Configuration</th><th>Value / interpretation</th></tr></thead><tbody>
        <tr><td>Base keys</td><td>PK and SK, both string</td></tr>
        <tr><td>Billing / encryption</td><td>PAY_PER_REQUEST; TableEncryption.DEFAULT (DynamoDB-owned default key), no customer-managed KMS key configured</td></tr>
        <tr><td>GSI1 keys</td><td>GSI1PK and GSI1SK, both string; sparse for items carrying those index keys</td></tr>
        <tr><td>GSI projection</td><td>INCLUDE conversation_id, title, created_at, updated_at; base/index keys are projected automatically</td></tr>
        <tr><td>Expiry / backups</td><td>No TTL or stream configured; PITR intentionally disabled with resource-specific acknowledgement, backup work deferred</td></tr>
        <tr><td>Removal</td><td>Dev DESTROY; demo RETAIN, which protects stack teardown only, not backup/recovery from data loss</td></tr>
      </tbody></table>
      <p>The table defines key types/index projection, not item-level semantics, ownership, sequencing, retry or cancellation validation. Those runtime mechanisms already exist in the orchestrator/history code; an older source comment calling them future implementation is not current status. This constructor neither adds runtime grants nor creates a sequence allocator.</p>
    </Member>
    <Member id="ai-resources" name="Public resource references" access="public readonly properties" signature="queryTool: AthenaQueryTool; ragTool: RagTool; chatHistoryTable: Table; chatOrchestrator: ChatOrchestrator">
      <p>These four properties are CDK objects, not four explicit CfnOutputs in AiStack. Child constructs can define their own outputs; that does not change the stack's public TypeScript surface.</p>
      <p>The entry passes chatOrchestrator.function and chatHistoryTable to FrontendStack. Data references flow into AI and AI references flow into Frontend, without a reverse Frontend-to-AI reference added here. History and tools remain environment-specific under the existing tags and naming contracts.</p>
    </Member>
  </div>;
}
/** Query Lambda provisioning and permission relationships, distinct from SQL/runtime execution. */
export function AthenaQueryToolReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>AthenaQueryTool extends Construct. It provisions a private Lambda execution identity and function around existing Data resources. The constructor does not compile SQL, start queries or produce evidence; query-contract.ts and query-tool runtime modules retain those responsibilities.</p>
    <ul className={styles.directory}>{[['query-constructor','Constructor'],['query-access','Identity grants'],['query-configuration','Lambda configuration'],['query-grants','Lake Formation relationship'],['query-outputs','Dependencies / outputs']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="query-constructor" name="AthenaQueryTool / constructor" access="public" signature="constructor(scope: Construct, id: string, props: AthenaQueryToolProps)">
      <Code label="Complete construct Props (no StackProps inheritance)" text={'interface AthenaQueryToolProps {\n  readonly deploymentEnvironment: DeploymentEnvironment;\n  readonly dataBucket: IBucket;\n  readonly workgroup: CfnWorkGroup;\n  readonly database: CfnDatabase;\n  readonly tables: readonly CfnTable[];\n  readonly maxQueryWindowDays?: number;\n}'}/>
      <p>AiStack supplies these existing references. The function is SOC-BOT-DEV-QUERY-TOOL or SOC-BOT-DEMO-QUERY-TOOL; the execution role is SOC_BOT_DEV_RUNTIME_QUERY_TOOL or SOC_BOT_DEMO_RUNTIME_QUERY_TOOL, trusted by lambda.amazonaws.com.</p>
      <p>The role's boundary is the environment BOUNDARY_QUERY policy and its inventory tag is SOCBOTAccessClass=query. The explicit identity grants below are separate from that ceiling and from Lake Formation grants.</p>
      <p>Create the own /aws/lambda/{'<functionName>'} log group with one-week event retention, dev DESTROY/demo RETAIN. Group retention on demo stack deletion does not disable the one-week event-expiration setting.</p>
    </Member>
    <Member id="query-access" name="Identity grants and imported resource scope" access="constructor responsibility" signature="Own logs + imported workgroup/catalog + bounded result-prefix S3 access">
      <table><thead><tr><th>Identity actions</th><th>Exact scope / source</th></tr></thead><tbody>
        <tr><td>logs:CreateLogStream / PutLogEvents</td><td>The function's own managed log-group ARN with :* qualifier</td></tr>
        <tr><td>athena:StartQueryExecution / GetQueryExecution / GetQueryResults / StopQueryExecution</td><td>One workgroup ARN constructed from imported workgroup.ref and this stack's account/Region</td></tr>
        <tr><td>glue:GetDatabase / GetTable / GetPartitions</td><td>This account/Region catalog ARN, imported database.ref ARN and table ARNs for the supplied tables under that database</td></tr>
        <tr><td>lakeformation:GetDataAccess</td><td>Resource '*'; separate principal/table grants restrict governed data access</td></tr>
        <tr><td>s3:GetBucketLocation</td><td>props.dataBucket.bucketArn</td></tr>
        <tr><td>s3:ListBucket</td><td>That bucket ARN, with StringLike s3:prefix = athena-results or athena-results/*</td></tr>
        <tr><td>s3:GetObject / PutObject / AbortMultipartUpload</td><td>Shared dataBucketName(environment) contract + /athena-results/*, not an arbitrary bucket-object ARN derived from props</td></tr>
      </tbody></table>
      <p>The result-object ARN uses soc-bot-{'<environment>'}-data-{'<account>'}-{'<region>'}, while bucket location/list permissions and environment settings use the supplied bucket reference. The standard DataStack wiring aligns them. Passing an arbitrary other bucket would not automatically grant its result-object permissions.</p>
      <p>The exact workgroup identity grant is narrower than the boundary's environment workgroup prefix. No direct GetObject grant on raw/, normalized/, quarantine/ or evaluation/ is added here. The boundary's evaluation-object deny and result-prefix ceiling remain separate controls; neither supplies missing identity or Lake Formation permissions.</p>
      <p>This infrastructure grants query API actions; controlled SQL and request validation are runtime contracts, not an arbitrary-SQL feature introduced by the construct. The model requests approved tool use; the orchestrator invokes the Lambda without giving the model this role's identity.</p>
    </Member>
    <Member id="query-configuration" name="Lambda configuration and environment" access="constructor responsibility" signature="NodejsFunction; handler 'handler'; five application environment fields">
      <table><thead><tr><th>Configuration</th><th>Source value</th></tr></thead><tbody>
        <tr><td>Runtime / resources</td><td>Node.js 22; memorySize 512 MiB; Lambda timeout 240 seconds</td></tr>
        <tr><td>Entry / handler</td><td>Tracked infra/lambdas/ai/query-tool/handler.ts, found from source or compiled paths; handler export name handler</td></tr>
        <tr><td>Dependency lock</td><td>Repository root package-lock.json resolved relative to the entry</td></tr>
        <tr><td>Bundling</td><td>bundleAwsSDK true; externalModules []; minify true; target node22</td></tr>
      </tbody></table>
      <Code label="Complete five-field application environment mapping; references, not serialized CDK objects" text={"{\n  DATABASE_NAME: database.ref,\n  WORKGROUP_NAME: workgroup.ref,\n  RESULTS_BUCKET_NAME: dataBucket.bucketName,\n  RESULTS_PREFIX: 'athena-results/',\n  MAX_QUERY_WINDOW_DAYS: String(queryWindowDays(props.maxQueryWindowDays ?? DEFAULT_QUERY_WINDOW_DAYS)),\n}"}/>
      <p>The shared default is 30 days. queryWindowDays requires a number that is an integer from 1 to 366; this construct does not coerce a supplied string into a valid Props number. Nullish input uses the default, then the validated number is serialized as a string for Lambda. These are the five explicitly configured application fields, not the entire AWS-managed process environment.</p>
      <p>Lambda's 240-second timeout differs from QUERY_DEADLINE_SECONDS=180 in the runtime query contract and orchestrator polling, and from Data's 128 MiB per-query scan cutoff. The handler/compiler/result conversion enforce runtime behavior; the construct itself does not poll or cancel Athena.</p>
    </Member>
    <Member id="query-grants" name="Supporting LakeFormationGrants relationship" access="AiStack-owned composition, not created inside AthenaQueryTool" signature="{ database, tables, queryRoleArn: queryTool.role.roleArn }">
      <p>AiStack constructs the grants separately after creating this query tool. One database DESCRIBE grant and four table SELECT/DESCRIBE grants use this role ARN as principal. permissionsWithGrantOption is [] for every resource.</p>
      <p>The approved table names are exactly application_events, waf_events, vpc_flow_events and cloudtrail_events. The grants construct looks up each name in the supplied tables and throws if any is missing; adding another table reference does not silently grant SELECT to it.</p>
      <p>Each table grant explicitly depends on the database DESCRIBE grant. DataStack separately owns normalized/ location registration and catalog-before-registration ordering. IAM GetDataAccess, a class boundary and location registration are not substitutes for these principal grants; no DATA_LOCATION_ACCESS grant is given to the query role here.</p>
    </Member>
    <Member id="query-outputs" name="Dependencies, private invocation and outputs" access="public readonly properties / child CfnOutputs" signature="function: NodejsFunction; role: Role">
      <p>The role's DefaultPolicy is explicitly named SOC-BOT-{'<ENV>'}-QUERY-TOOL-POLICY. The function node adds dependencies on that policy and its log group. Resource-specific Node/runtime/wildcard acknowledgements document reviewed exceptions and do not change effective permissions.</p>
      <p>Child CfnOutput IDs FunctionArn and ExecutionRoleArn expose the function ARN and role ARN. The two public TypeScript properties expose their CDK objects, a distinct representation from these outputs.</p>
      <p>This construct creates no API endpoint, Function URL or public invocation grant. The consuming ChatOrchestrator construct separately grants its own role invocation of the supplied query/RAG function ARNs. Private provisioning is not proof that no administrator or other authorized identity can invoke the function, nor a live effective-permissions certification.</p>
    </Member>
  </div>;
}
