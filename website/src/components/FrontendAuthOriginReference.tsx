import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import {Code, Json, Pair} from './RejectedFunctionReference';
import {frontendAuthOriginExamples as e} from '../data/reference/frontend-auth-origin';
import Link from '@docusaurus/Link';
import styles from './RejectedFunctionReference.module.css';

const targets = new Set(['frontend-auth-constructor', 'frontend-auth-identity', 'frontend-auth-environment', 'frontend-auth-routes',
  'frontend-chat-constructor', 'frontend-chat-model', 'frontend-chat-integration',
  'origin-access-constructor', 'create-authorizer', 'configure-chat-authorization']);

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
/** Selected auth provisioning, without executing the BFF or duplicating its HTTP contracts. */
export function FrontendAuthReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>FrontendAuth extends Construct. It creates the auth Lambda/role/log configuration and attaches explicit auth methods to an existing API. It does not create the input user pool, clients, table, origin authorizer or Google provider/credentials.</p>
    <ul className={styles.directory}>{[['frontend-auth-constructor','Inputs / resources'],['frontend-auth-identity','Execution authority'],['frontend-auth-environment','Lambda / environment'],['frontend-auth-routes','Method attachment']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="frontend-auth-constructor" name="FrontendAuth / constructor" access="public" signature="constructor(scope: Construct, id: string, props: FrontendAuthProps)">
      <Code label="All nine Props; complete optional five-field Google object" text={'interface FrontendAuthProps {\n  readonly environment: DeploymentEnvironment;\n  readonly api: RestApi;\n  readonly authorizer: RequestAuthorizer;\n  readonly requestValidator: IRequestValidator;\n  readonly userPool: IUserPool;\n  readonly client: IUserPoolClient;\n  readonly table: ITable;\n  readonly browserOrigin: string;\n  readonly google?: {\n    readonly client: IUserPoolClient;\n    readonly domain: string;\n    readonly redirectUri: string;\n    readonly credentialSecretArn: string;\n    readonly linkRedirectUri: string;\n  };\n}'}/>
      <p>scope/id identify the child construct. environment is dev | demo. FrontendStack supplies the API, authorizer, shared validator, existing pool/password client, session table and generated HTTPS browser origin. The optional google object supplies a different client and callbacks, not replacement password-client settings.</p>
      <ol><li>Create own logs, execution role and exact-resource identity statements; reject Google configuration outside dev.</li><li>Locate the tracked auth/handler.ts using source/compiled candidate paths and configure the Lambda. No standalone path-helper reference is added.</li><li>Name the inline policy and add explicit function dependencies on it and the managed log group.</li><li>Require the existing /api resource, then attach the auth subtree and harden each generated invocation permission.</li></ol>
      <p>The /api lookup throws “The frontend API root must exist before auth routes are attached.” if absent. This check occurs after local Lambda/policy construction; no transaction or rollback of construct creation is implied.</p>
      <p>Public properties are function: NodejsFunction and role: Role. This module creates no explicit CfnOutputs. SOCBOTAccessClass=application is tagged locally on the role; Project/Environment/ManagedBy are inherited from the parent stack.</p>
    </Member>
    <Member id="frontend-auth-identity" name="Execution identity and optional Google authority" access="constructor responsibility" signature="Lambda trust + application ceiling + explicit statements">
      <p>Role name: SOC_BOT_{'<ENV>'}_RUNTIME_APPLICATION_FRONTEND_AUTH. Trust is lambda.amazonaws.com; the imported ceiling is SOC_BOT_{'<ENV>'}_BOUNDARY_APPLICATION. Trust, permission-boundary limits and actual identity grants are separate.</p>
      <table><thead><tr><th>Identity actions</th><th>Resource / activation</th></tr></thead><tbody>
        <tr><td>logs:CreateLogStream, logs:PutLogEvents</td><td>Only its /aws/lambda/SOC-BOT-{'<ENV>'}-FRONTEND-AUTH:* streams</td></tr>
        <tr><td>dynamodb:GetItem, PutItem, DeleteItem, ConditionCheckItem, UpdateItem</td><td>Exactly props.table.tableArn</td></tr>
        <tr><td>cognito-idp:AdminGetUser</td><td>Exactly props.userPool.userPoolArn</td></tr>
        <tr><td>cognito-idp:AdminLinkProviderForUser</td><td>Same exact pool, only when props.google is present; dev-only</td></tr>
        <tr><td>secretsmanager:GetSecretValue</td><td>Exactly props.google.credentialSecretArn, only with Google; StringEquals secretsmanager:VersionStage=AWSCURRENT</td></tr>
      </tbody></table>
      <p>No Query, Scan, index ARN, broadly privileged Cognito policy or invented dynamodb:TransactWriteItems IAM action is added. Transactional item work relies on its underlying item permissions. Cognito public/password-client APIs have their own client/proof authorization; their use does not imply that corresponding IAM action grants are required here.</p>
      <p>The optional credential secret is separate from the origin-proof secret owned by FrontendOriginAccess. This construct neither creates nor populates Google credentials/provider/client. Runtime password/session/revocation/linking outcomes remain governed by their existing implementations.</p>
    </Member>
    <Member id="frontend-auth-environment" name="Lambda configuration and complete environment additions" access="constructor responsibility" signature="Node.js 22; 256 MiB; timeout 25 seconds">
      <Code label="Complete seven-field base application environment; expressions, not serialized CDK resources" text={'{\n  DEPLOYMENT_ENVIRONMENT: props.environment,\n  USER_POOL_ID: props.userPool.userPoolId,\n  USER_POOL_CLIENT_ID: props.client.userPoolClientId,\n  AUTH_SESSION_TABLE_NAME: props.table.tableName,\n  EXPECTED_ACCOUNT_ID: Aws.ACCOUNT_ID,\n  FRONTEND_API_ID: props.api.restApiId,\n  BROWSER_ORIGIN: props.browserOrigin,\n}'}/>
      <Code label="Complete six-field addition only when props.google exists; base fields remain" text={"{\n  GOOGLE_LOGIN_ENABLED: 'true',\n  GOOGLE_USER_POOL_CLIENT_ID: props.google.client.userPoolClientId,\n  GOOGLE_COGNITO_DOMAIN: props.google.domain,\n  GOOGLE_CALLBACK_URI: props.google.redirectUri,\n  GOOGLE_CREDENTIAL_SECRET_ARN: props.google.credentialSecretArn,\n  GOOGLE_LINK_CALLBACK_URI: props.google.linkRedirectUri,\n}"}/>
      <p>Seven application fields become thirteen when Google is supplied; Lambda-provided process variables are not counted. USER_POOL_CLIENT_ID is the password client, while GOOGLE_USER_POOL_CLIENT_ID is the separate Google client. GOOGLE_COGNITO_DOMAIN is the hosted Cognito domain; BROWSER_ORIGIN is the generated CloudFront browser origin. Login and linking callbacks are distinct application paths, /api/auth/google/callback and /api/auth/link/google/callback.</p>
      <p>Function name: SOC-BOT-{'<ENV>'}-FRONTEND-AUTH, handler export handler. Runtime is Node.js 22 with 256 MiB and 25-second Lambda timeout. Bundling uses bundleAwsSDK true, externalModules [], minify true, target node22 and the root package-lock.json resolved from the handler directory.</p>
      <p>The managed log group is /aws/lambda/SOC-BOT-{'<ENV>'}-FRONTEND-AUTH, with one-week retention, dev DESTROY and demo RETAIN. DefaultPolicy is named SOC-BOT-{'<ENV>'}-FRONTEND-AUTH-POLICY; function.node.addDependency(policy, logGroup) explicitly fences both resources.</p>
      <p>Lambda's timeout is distinct from the runtime request budget and remote mutation outcome: a timeout does not prove a Cognito change failed or succeeded. Specific runtime/log/route acknowledgements record reviewed decisions, not grants, emitted-log proof or completed security validation.</p>
    </Member>
    <Member id="frontend-auth-routes" name="Exact method attachment and incoming permissions" access="constructor responsibility" signature="frontendOriginRoutes(google present), excluding health">
      <table><thead><tr><th>Activation</th><th>Method</th><th>Resource path</th></tr></thead><tbody>
        <tr><td>Base</td><td>POST</td><td>/api/auth/login</td></tr><tr><td>Base</td><td>GET</td><td>/api/auth/me</td></tr><tr><td>Base</td><td>POST</td><td>/api/auth/logout</td></tr>
        <tr><td>Base</td><td>POST</td><td>/api/auth/signup</td></tr><tr><td>Base</td><td>POST</td><td>/api/auth/confirm-signup</td></tr><tr><td>Base</td><td>POST</td><td>/api/auth/resend-confirmation</td></tr>
        <tr><td>Base</td><td>POST</td><td>/api/auth/forgot-password</td></tr><tr><td>Base</td><td>POST</td><td>/api/auth/reset-password</td></tr><tr><td>Base</td><td>POST</td><td>/api/auth/change-password</td></tr>
        <tr><td>Google present</td><td>GET</td><td>/api/auth/google/start</td></tr><tr><td>Google present</td><td>GET</td><td>/api/auth/google/callback</td></tr><tr><td>Google present</td><td>POST</td><td>/api/auth/link/google/start</td></tr><tr><td>Google present</td><td>GET</td><td>/api/auth/link/google/callback</td></tr>
      </tbody></table>
      <p>These nine base/four optional methods belong to /api/auth. Health, chat and conversation-history methods are excluded. Each uses proxy LambdaIntegration with allowTestInvoke=false, scopePermissionToMethod=true and timeout 25 seconds, CUSTOM authorization with the supplied authorizer and the shared validator.</p>
      <p>No request-body models are defined here; auth Lambda validation remains authoritative for auth bodies. The shared gateway validator does not invent schemas. The source expects exactly one generated CfnPermission per method, then sets sourceAccount=Aws.ACCOUNT_ID and sourceArn=api.arnForExecuteApi(route.method, route.resource, environment).</p>
      <p>That incoming API invocation permission is distinct from the Lambda execution-role permissions above. Origin authorization on auth methods does not imply every route requires a prior session. Login/registration/recovery and session/change-password/linking operations have different runtime proof requirements.</p>
      <p>Follow the existing <Link to="/api/authentication-sessions/">session API</Link>, <Link to="/api/account-registration-recovery/">registration/recovery API</Link>, <Link to="/api/google-login-linking/">Google API</Link> and <Link to="/guides/authentication/">authentication guide</Link> for full contracts and runtime behavior.</p>
    </Member>
  </div>;
}

/** Selected incoming chat integration, reusing the AI-owned orchestrator rather than provisioning another runtime. */
export function FrontendChatReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>FrontendChat extends Construct. It attaches a model and POST /api/chat to an existing API and orchestrator function. It creates no Lambda, table, execution role, public function property or explicit CfnOutput.</p>
    <ul className={styles.directory}>{[['frontend-chat-constructor','Inputs'],['frontend-chat-model','Complete model'],['frontend-chat-integration','Streaming / invocation']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="frontend-chat-constructor" name="FrontendChat / constructor" access="public" signature="constructor(scope: Construct, id: string, props: FrontendChatProps)">
      <Code label="Complete five-field Props; all resource inputs already exist" text={'interface FrontendChatProps {\n  readonly environment: DeploymentEnvironment;\n  readonly api: RestApi;\n  readonly authorizer: RequestAuthorizer;\n  readonly requestValidator: IRequestValidator;\n  readonly orchestratorFunction: IFunction;\n}'}/>
      <ol><li>Require props.api.root.getResource('api'); throw “The frontend API root must exist before chat is attached.” if absent.</li><li>Create the AuthenticatedChatRequestModel model, then attach the streaming POST /api/chat method to the supplied function.</li><li>Require exactly one generated CfnPermission and narrow its source account and exact environment/method/path ARN.</li><li>Record the method-specific authorization acknowledgement; no extra runtime or public resource properties are added.</li></ol>
      <p>FrontendStack passes the AI-owned orchestrator function, existing API, shared authorizer and shared validator. This consumer owns incoming API integration; the AI execution role separately owns outgoing tool/model permissions.</p>
    </Member>
    <Member id="frontend-chat-model" name="Complete request model" access="constructor responsibility" signature="model ID AuthenticatedChatRequestModel; name AuthenticatedChatRequest; application/json">
      <Pair step="Gateway shape validation" title="Complete focused Draft 4 schema and invented body" objects={<>
        <Json label="Complete JSON Schema; CDK schema: JsonSchemaVersion.DRAFT4 becomes the standard $schema key" value={e.chatSchema}/>
        <Json label="Complete invented request body with optional conversationId supplied; not an API proxy event" value={e.chatRequest}/>
      </>}>
        <p>turnId and message are required; additionalProperties is false. Optional conversationId must contain 1–128 ASCII letters/digits/underscore/hyphen. turnId must match the exact hexadecimal 8-4-4-4-12 pattern shown, accepting both cases; no UUID version requirement is present in that regex.</p>
        <p>message has minimum length 1, maximum 8,192 and a non-whitespace pattern. These schema constraints are not ownership authorization, UTF-8 byte enforcement, durable admission or safe retry. Handler validation remains a separate boundary.</p>
        <p>The complete schema is displayed in standard JSON Schema spelling. Model identity/name/content type are listed separately above; this is not a fabricated serialized CDK model or CloudFormation resource.</p>
      </Pair>
    </Member>
    <Member id="frontend-chat-integration" name="Streaming integration and exact incoming permission" access="constructor responsibility" signature="proxy STREAM LambdaIntegration; CUSTOM authorizer; shared validator">
      <table><thead><tr><th>Setting</th><th>Source configuration</th></tr></thead><tbody>
        <tr><td>Integration target</td><td>props.orchestratorFunction; proxy true</td></tr>
        <tr><td>Invocation setup</td><td>allowTestInvoke false; scopePermissionToMethod true</td></tr>
        <tr><td>Streaming / timeout</td><td>ResponseTransferMode.STREAM; Duration.minutes(15)</td></tr>
        <tr><td>Method admission / validation</td><td>CUSTOM with props.authorizer; props.requestValidator; application/json requestModels points to the model above</td></tr>
        <tr><td>Permission fence</td><td>Exactly one expected permission; sourceAccount Aws.ACCOUNT_ID; sourceArn props.api.arnForExecuteApi('POST', '/api/chat', props.environment)</td></tr>
      </tbody></table>
      <p>The permission authorizes API Gateway to invoke the existing function from the supplied environment's exact POST /api/chat. It grants no browser or model AWS identity. It is distinct from the orchestrator role's two tool invocations and conditioned Bedrock model access.</p>
      <p>The zero-cache authorizer/runtime verifies origin proof, browser Origin and strongly consistent opaque session/user state, then supplies the trusted Cognito sub. This constructor itself parses no cookie and performs no DynamoDB read. The runtime independently validates trusted admission before persistence or streaming.</p>
      <p>The 15-minute API integration timeout is separate from CloudFront's 60-second idle/read setting, Lambda's configured ceiling and runtime turn/query budgets. Source configuration does not certify deployed service allowances. The resource-specific authorization acknowledgement documents the reviewed BFF design; it neither adds checks nor grants access.</p>
      <p>See <Link to="/api/chat-streaming/">Chat API Reference</Link>, <Link to="/guides/orchestrator/request-streaming/">request/streaming guide</Link> and <Link to="/reference/infrastructure/ai/orchestrator/">orchestrator infrastructure</Link> for the existing processing and execution-role owners.</p>
    </Member>
  </div>;
}

/** Staged origin-access provisioning: secret creation, API authorizer creation, then admission configuration. */
export function FrontendOriginAccessReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>FrontendOriginAccess extends Construct. Its public secret is created first; authorizer resources and session/identity configuration are added in later calls. The constructor does not run all three stages.</p>
    <Code language="text" label="Actual staged ownership; construction and references, not an HTTP request trace" text={'FrontendStack → new FrontendOriginAccess(environment, googleEnabled)\n  creates origin secret\nFrontendApi → originAccess.createAuthorizer(api)\n  creates/returns REQUEST authorizer + Lambda/role/logs\nFrontendHosting → API ID + origin-secret reference → generated hostname\nFrontendStack → configureChatAuthorization(table, pool, passwordClient, browserOrigin)\n  extends the same authorizer Lambda/role\nLater auth/chat/history integrations reuse the authorizer reference'}/>
    <ul className={styles.directory}>{[['origin-access-constructor','Constructor'],['create-authorizer','createAuthorizer'],['configure-chat-authorization','configureChatAuthorization']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="origin-access-constructor" name="FrontendOriginAccess / constructor" access="public" signature="constructor(scope: Construct, id: string, environment: DeploymentEnvironment, googleEnabled = false)">
      <p>Arguments are positional, not a Props object. environment and googleEnabled are retained as private constructor parameter properties. Public secret: Secret is created here; authorizerFunction?: NodejsFunction and authorizerRole?: Role remain private optional fields until createAuthorizer runs.</p>
      <p>The shared name contract is SOC-BOT-{'<ENV>'}-FRONTEND-ORIGIN-TOKEN. Secret generation specifies passwordLength 64, excludePunctuation true and includeSpace false. It uses the AWS-managed encryption key, with dev DESTROY / demo RETAIN. No token value is shown or copied.</p>
      <p>Rotation is manual and coordinated. Updating Secrets Manager alone does not refresh the CloudFront origin-header configuration; both consumers must be deliberately updated. The specific rotation acknowledgement records that decision and does not implement rotation.</p>
      <p>This constructor performs no independent boolean/dev validation for googleEnabled. FrontendStack validates that boundary; runtime configuration enforces its own environment rules. Do not treat a TypeScript annotation as a runtime validation step.</p>
    </Member>
    <Member id="create-authorizer" name="createAuthorizer" access="public method" signature="createAuthorizer(api: RestApi): RequestAuthorizer">
      <ol><li>Create its managed log group and Lambda-trusted application-class role.</li><li>Grant own-log stream/event writes and exact-secret GetSecretValue restricted to AWSCURRENT.</li><li>Locate the tracked origin-authorizer/handler.ts and configure the NodejsFunction with its initial environment.</li><li>Save private function/role references, name the inline policy and explicitly depend on the policy/log group.</li><li>Create/return a zero-cache RequestAuthorizer; require exactly one generated Lambda permission and add its source-account condition.</li></ol>
      <table><thead><tr><th>Identity/configuration</th><th>Scope</th></tr></thead><tbody>
        <tr><td>Role trust / ceiling</td><td>lambda.amazonaws.com; SOC_BOT_{'<ENV>'}_BOUNDARY_APPLICATION; local SOCBOTAccessClass=application tag</td></tr>
        <tr><td>Role name</td><td>SOC_BOT_{'<ENV>'}_RUNTIME_APPLICATION_FRONTEND_ORIGIN_AUTHORIZER</td></tr>
        <tr><td>logs:CreateLogStream, PutLogEvents</td><td>Only /aws/lambda/SOC-BOT-{'<ENV>'}-FRONTEND-ORIGIN-AUTHORIZER:* streams</td></tr>
        <tr><td>secretsmanager:GetSecretValue</td><td>Exactly this.secret.secretArn; StringEquals secretsmanager:VersionStage=AWSCURRENT</td></tr>
      </tbody></table>
      <Code label="Complete initial three-field application environment" text={"{\n  DEPLOYMENT_ENVIRONMENT: environment,\n  ORIGIN_SECRET_ARN: this.secret.secretArn,\n  ALLOWED_METHOD_ARN: api.arnForExecuteApi('GET', '/api/health', environment),\n}"}/>
      <Code label="Complete optional addition when this.googleEnabled is truthy; initial fields remain" text={"{\n  GOOGLE_LOGIN_ENABLED: 'true',\n}"}/>
      <p>ALLOWED_METHOD_ARN is configured from GET /api/health and establishes the expected API/account/stage context. The handler derives and classifies other exact auth/protected route ARNs from shared route definitions; the authorizer is not restricted to health alone. Enabled Google extends the allowlisted route set, not user authentication by itself.</p>
      <p>Function name is SOC-BOT-{'<ENV>'}-FRONTEND-ORIGIN-AUTHORIZER; Node.js 22, 128 MiB, ten-second timeout and handler export handler. Bundling uses bundleAwsSDK true, externalModules [], minify true, target node22 and root package-lock.json resolved from entry. The own managed log group has one-week retention, dev DESTROY / demo RETAIN. DefaultPolicy is named SOC-BOT-{'<ENV>'}-FRONTEND-ORIGIN-AUTHORIZER-POLICY; fn.node.addDependency(policy, logGroup) explicitly orders both.</p>
      <p>RequestAuthorizer uses resultsCacheTtl=0 and identity source X-Soc-Bot-Origin. This is CloudFront origin proof, distinct from the browser Origin header and opaque Cookie. It is a REQUEST Lambda authorizer, not a Cognito JWT authorizer; the origin header alone does not identify a user.</p>
      <p>Installed CDK scopes the generated API Gateway invocation permission to this API/authorizer ARN. The source expects exactly one permission and adds sourceAccount=Aws.ACCOUNT_ID; it does not replace sourceArn with a per-method ARN here. Auth/chat integration permissions are separate.</p>
      <p>Trust and the application boundary are not grants; narrow acknowledgements are not effective-permission certification. Standard Project/Environment/ManagedBy tags come from the parent stack. No standalone path-helper or runtime session-store reference is added.</p>
    </Member>
    <Member id="configure-chat-authorization" name="configureChatAuthorization" access="public method" signature="configureChatAuthorization(table: ITable, userPool: IUserPool, client: IUserPoolClient, browserOrigin: string): void">
      <ol><li>Require both private authorizerFunction and authorizerRole; otherwise throw “Create the authorizer before configuring chat authorization.”</li><li>Add dynamodb:GetItem on exactly table.tableArn to the existing authorizer role.</li><li>Add the four environment fields shown below to the existing authorizer Lambda, then return void.</li></ol>
      <Code label="Complete four-field application environment addition" text={'{\n  AUTH_SESSION_TABLE_NAME: table.tableName,\n  USER_POOL_ID: userPool.userPoolId,\n  USER_POOL_CLIENT_ID: client.userPoolClientId,\n  BROWSER_ORIGIN: browserOrigin,\n}'}/>
      <Code label="Complete final seven-field application mapping without Google; cumulative stages, not constructor output" text={"{\n  DEPLOYMENT_ENVIRONMENT: environment,\n  ORIGIN_SECRET_ARN: this.secret.secretArn,\n  ALLOWED_METHOD_ARN: api.arnForExecuteApi('GET', '/api/health', environment),\n  AUTH_SESSION_TABLE_NAME: table.tableName,\n  USER_POOL_ID: userPool.userPoolId,\n  USER_POOL_CLIENT_ID: client.userPoolClientId,\n  BROWSER_ORIGIN: browserOrigin,\n}"}/>
      <Code label="Complete final eight-field application mapping with Google; Lambda-provided variables not counted" text={"{\n  DEPLOYMENT_ENVIRONMENT: environment,\n  ORIGIN_SECRET_ARN: this.secret.secretArn,\n  ALLOWED_METHOD_ARN: api.arnForExecuteApi('GET', '/api/health', environment),\n  GOOGLE_LOGIN_ENABLED: 'true',\n  AUTH_SESSION_TABLE_NAME: table.tableName,\n  USER_POOL_ID: userPool.userPoolId,\n  USER_POOL_CLIENT_ID: client.userPoolClientId,\n  BROWSER_ORIGIN: browserOrigin,\n}"}/>
      <p>No new authorizer, function, user pool, table or route is created by this method, and no AdminGetUser is added. client is the password client, not the separate Google client. The same REQUEST authorizer reference remains attached to the API methods.</p>
      <p>FrontendStack calls this after Hosting has a generated hostname. Hosting uses only the API ID rather than its deployment/stage hostname, avoiding that specific cycle. References, explicit policy/log dependencies and construction order are different mechanisms; none is a universal readiness guarantee.</p>
      <p>The method does not fully validate browserOrigin at configuration time; the parent supplies the generated HTTPS origin and runtime validates its expected form/admission envelope. Neither public method is promised idempotent or repeat-safe. The constructor creates only the secret; final seven/eight-field configuration accumulates across the later stages.</p>
      <p>See <Link to="/reference/infrastructure/frontend/stack/">FrontendStack</Link>, <Link to="/reference/infrastructure/frontend/api/">FrontendApi</Link>, <Link to="/reference/infrastructure/frontend/hosting/">Hosting</Link>, <Link to="/architecture/request-boundaries/">request boundaries</Link> and <Link to="/guides/authentication/">authentication</Link> for existing ownership and runtime checks.</p>
    </Member>
  </div>;
}
