import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import {Code, Json, Pair} from './RejectedFunctionReference';
import {frontendConfigurationExamples as e} from '../data/reference/frontend-configuration';
import Link from '@docusaurus/Link';
import styles from './RejectedFunctionReference.module.css';

const targets = new Set(['frontend-stack-constructor', 'frontend-stack-handoffs', 'frontend-stack-support', 'frontend-stack-environments', 'frontend-stack-outputs',
  'hosting-constructor', 'hosting-routing', 'hosting-origin', 'hosting-errors', 'hosting-references',
  'frontend-api-constructor', 'frontend-api-transport', 'frontend-api-logs', 'frontend-api-defaults', 'frontend-api-health']);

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
/** Selected FrontendStack composition and supporting configuration, with no resource construction. */
export function FrontendStackReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>FrontendStack extends Stack. It composes hosting, identity/session storage and API integrations around existing AI resources. This constructor configures resources; it does not deploy files, authenticate a browser or execute a chat turn.</p>
    <Code language="text" label="Ownership and one-way handoffs" text={'AI owns orchestrator function + chat-history table\n  → FrontendStack receives both references\n  → origin/session authorizer + authenticated chat/history integrations\n\nFrontend API ID → Hosting distribution /api/* origin\nHosting hostname → browser-origin / callback configuration\nFoundation → shared Regional API Gateway logging setting\n\nBuilt frontend files → separate publishing owner → private hosting bucket'}/>
    <ul className={styles.directory}>{[['frontend-stack-constructor','Inputs / order'],['frontend-stack-handoffs','Handoffs'],['frontend-stack-support','Storage / identity'],['frontend-stack-environments','Environment branches'],['frontend-stack-outputs','References / outputs']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="frontend-stack-constructor" name="FrontendStack / constructor" access="public" signature="constructor(scope: Construct, id: string, props: FrontendStackProps)">
      <Code label="Complete five-field project Props, separately extending CDK StackProps" text={'interface FrontendStackProps extends StackProps {\n  readonly deploymentEnvironment: DeploymentEnvironment;\n  readonly devFrontendAllowedClientCidr?: string;\n  readonly devGoogleLoginEnabled?: boolean;\n  readonly orchestratorFunction: IFunction;\n  readonly chatHistoryTable: ITable;\n}'}/>
      <p>deploymentEnvironment is dev | demo. StackProps separately supplies account/Region, stack name, synthesizer and other CDK settings. The entry point selects us-east-1 and SOC-BOT-DEV-FRONTEND / SOC-BOT-DEMO-FRONTEND, passing the AI-owned function/table rather than recreating them.</p>
      <ol><li>Validate the Google flag: when supplied it must be boolean; truthy activation outside dev rejects.</li><li>Create AuthStorage, FrontendIdentity and FrontendOriginAccess, then the dev-only FrontendWaf.</li><li>Create FrontendApi and its origin authorizer; create FrontendHosting from that API ID, origin secret and optional WAF ARN.</li><li>Configure chat authorization with the sessions table, pool, password client and generated HTTPS browser origin.</li><li>Attach FrontendChat and ConversationHistory using the existing AI function/table.</li><li>In dev, construct Google staging with the generated browser origin and activation flag.</li><li>Attach FrontendAuth with API/authorizer/validator, identity/storage/browser origin and Google configuration only when a Google client exists.</li><li>Apply standard tags and create the nine stack outputs below.</li></ol>
      <p>The order makes references available. It does not prove that every resource is ready in that order at deployment time. The entry point adds an explicit foundation stack dependency; resource references and individual child dependencies provide their own ordering.</p>
    </Member>
    <Member id="frontend-stack-handoffs" name="API, hosting and runtime handoffs" access="constructor responsibility" signature="existing references → child configuration; no reverse Frontend import into AI">
      <table><thead><tr><th>Producer</th><th>Consumer and meaning</th></tr></thead><tbody>
        <tr><td>props.orchestratorFunction</td><td>FrontendChat streaming integration and scoped incoming invocation permission</td></tr>
        <tr><td>props.chatHistoryTable</td><td>ConversationHistory owner-checked history/retry/Stop integration; table remains AI-owned</td></tr>
        <tr><td>FrontendApi.api</td><td>Hosting constructs the API origin from restApiId, Region and URL suffix; it does not consume deployment hostname/stage references</td></tr>
        <tr><td>Hosting distributionDomainName</td><td>HTTPS browser origin for later authorizer/auth configuration and Google callbacks</td></tr>
        <tr><td>AuthStorage + FrontendIdentity</td><td>Session table, pool and password-client references for configureChatAuthorization and FrontendAuth</td></tr>
      </tbody></table>
      <p>Using only the API ID for the hosting origin avoids tying the distribution to the API deployment/stage that later integrations configure with the generated hostname. This breaks that specific dependency cycle; it is not a universal readiness guarantee.</p>
      <p>Origin-access owns secret/authorizer creation and later session configuration. Auth, chat and history own their route integrations; runtime code owns route classification, browser/session validation, ownership and persistence. Selected origin-access/auth/chat configuration is now available separately; Selected Google staging and conversation-history configuration references are now available separately.</p>
      <p>See <Link to="/reference/infrastructure/ai/stack/">AiStack</Link>, <Link to="/reference/infrastructure/application/">application composition</Link>, <Link to="/architecture/request-boundaries/">request boundaries</Link> and the <Link to="/api/">API Reference</Link> for those existing owners.</p>
    </Member>
    <Member id="frontend-stack-support" name="Supporting storage and password identity" access="supporting configuration only" signature="AuthStorage + FrontendIdentity; not standalone function walkthroughs">
      <table><thead><tr><th>AuthStorage table</th><th>Configuration</th></tr></thead><tbody>
        <tr><td>Name / key</td><td>SOC-BOT-{'<ENV>'}-AUTH-SESSIONS; PK string only, no sort key</td></tr>
        <tr><td>Capacity / encryption</td><td>PAY_PER_REQUEST; TableEncryption.AWS_MANAGED, distinct from the chat table's DynamoDB-owned default key</td></tr>
        <tr><td>Expiry / removal</td><td>expires_at TTL; dev DESTROY, demo RETAIN; PITR deferred</td></tr>
      </tbody></table>
      <p>USER metadata has no TTL attribute. SESSION records use expires_at, while runtime checks enforce expiry before authorization. DynamoDB TTL is eventual cleanup and does not establish that an expired session can still authorize. Demo retention protects stack teardown, not recovery from data loss.</p>
      <table><thead><tr><th>FrontendIdentity</th><th>Configuration</th></tr></thead><tbody>
        <tr><td>Pool</td><td>SOC-BOT-{'<ENV>'}-USERS; self-signup; case-insensitive email sign-in; required mutable email</td></tr>
        <tr><td>Verification / recovery</td><td>Automatic email verification; code-style verification; Cognito email delivery; EMAIL_ONLY recovery</td></tr>
        <tr><td>Password / MFA</td><td>Minimum 15 characters; no digit/lowercase/uppercase/symbol composition requirements; MFA OFF and deferred</td></tr>
        <tr><td>Password client</td><td>SOC-BOT-{'<ENV>'}-WEB; no client secret; userPassword flow; user-existence errors suppressed; COGNITO-only; OAuth disabled</td></tr>
        <tr><td>Pool/client removal</td><td>dev DESTROY, demo RETAIN</td></tr>
      </tbody></table>
      <p>Pool policy differs from BFF input validation, application session lifetime, secure-cookie issuance and revocation. The separate Google client is not this password client. MFA/advanced protection and PITR acknowledgements record deferred decisions, not implemented controls.</p>
    </Member>
    <Member id="frontend-stack-environments" name="Dev/demo and staged Google differences" access="constructor branches" signature="dev viewer gate + dev Google staging; demo neither">
      <table><thead><tr><th>Branch</th><th>dev</th><th>demo</th></tr></thead><tbody>
        <tr><td>Viewer WAF</td><td>Required valid single IPv4 /32; CloudFront-scope IP set/ACL</td><td>No viewer WAF created</td></tr>
        <tr><td>Hosting IPv6</td><td>Disabled</td><td>Enabled</td></tr>
        <tr><td>Google construct</td><td>Created even when enabled=false; staged credentials/domain</td><td>Not constructed; truthy activation rejected</td></tr>
        <tr><td>Stateful removal defaults here</td><td>Disposable storage/pool/hosting resources</td><td>Retain storage/pool/hosting bucket; no automatic data expiry implied</td></tr>
      </tbody></table>
      <p>The dev WAF allows the configured IPv4 IP set at priority zero and blocks by default. Metrics are enabled; sampled requests are disabled. This is a viewer-network gate, not user authentication and not a Regional API WAF. The consumed CIDR constraint is described here without a separate helper reference.</p>
      <p>Dev Google staging always creates an empty operator-populated credential container and Cognito domain plus staging outputs. Enabled activation adds the provider, distinct client and pre-signup collision guard. Only google?.client makes the auth Google configuration available; disabled does not mean no Google infrastructure. Callback/session/collision behavior stays with its existing runtime owners.</p>
      <p>The WAF source retains a historical comment about an independent Regional chat WAF; this composition does not create that retired resource. Current source/configuration governs the distinctions above.</p>
    </Member>
    <Member id="frontend-stack-outputs" name="Seven public references and nine explicit outputs" access="public resources" signature="CDK object properties ≠ CfnOutput values">
      <table><thead><tr><th>Public property</th><th>Type / owner</th></tr></thead><tbody>
        <tr><td>authStorage</td><td>AuthStorage</td></tr><tr><td>identity</td><td>FrontendIdentity</td></tr><tr><td>api</td><td>FrontendApi</td></tr><tr><td>hosting</td><td>FrontendHosting</td></tr><tr><td>auth</td><td>FrontendAuth</td></tr><tr><td>chat</td><td>FrontendChat</td></tr><tr><td>conversationHistory</td><td>ConversationHistory</td></tr>
      </tbody></table>
      <table><thead><tr><th>Explicit stack CfnOutput ID</th><th>Value / meaning</th></tr></thead><tbody>
        <tr><td>CloudFrontHostname</td><td>hosting.distribution.distributionDomainName; generated hostname, without scheme</td></tr>
        <tr><td>DistributionId</td><td>hosting.distribution.distributionId</td></tr>
        <tr><td>FrontendBucketName</td><td>hosting.bucket.bucketName</td></tr>
        <tr><td>FrontendApiId</td><td>api.api.restApiId</td></tr>
        <tr><td>HealthUrl</td><td>HTTPS generated hostname + /api/health</td></tr>
        <tr><td>ChatUrl</td><td>HTTPS generated hostname + /api/chat</td></tr>
        <tr><td>UserPoolId</td><td>identity.userPool.userPoolId</td></tr>
        <tr><td>UserPoolClientId</td><td>identity.client.userPoolClientId; password client</td></tr>
        <tr><td>AuthSessionsTableName</td><td>authStorage.table.tableName</td></tr>
      </tbody></table>
      <p>Child constructs can add further outputs, including dev Google staging; those are not extra entries in this nine-output list. originAccess, waf and google are local variables, not additional public stack properties.</p>
      <p>Project=SOC_BOT, Environment=dev|demo and ManagedBy=CDK are applied at stack scope. Public references/outputs identify configuration; none proves a deployed resource, published file or successful authentication.</p>
    </Member>
  </div>;
}

/** Selected hosting configuration, separating static delivery, origin proof and user authentication. */
export function FrontendHostingReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>FrontendHosting extends Construct. It configures a private static bucket and CloudFront distribution with one-way /api/* routing. Construction does not build or upload frontend files.</p>
    <ul className={styles.directory}>{[['hosting-constructor','Inputs / bucket'],['hosting-routing','Behavior table'],['hosting-origin','Origin / TLS / timing'],['hosting-errors','Errors / publication'],['hosting-references','References / decisions']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="hosting-constructor" name="FrontendHosting / constructor" access="public" signature="constructor(scope: Construct, id: string, props: FrontendHostingProps)">
      <Code label="Complete four-field project Props" text={'interface FrontendHostingProps {\n  readonly environment: DeploymentEnvironment;\n  readonly api: RestApi;\n  readonly originAccess: FrontendOriginAccess;\n  readonly webAclArn?: string;\n}'}/>
      <p>The shared frontendBucketName(environment) contract produces soc-bot-{'{environment}'}-frontend-{'{account}'}-{'{region}'}. These are symbolic components, not a deployed endpoint. The bucket blocks all public access, uses S3-managed default encryption and enforces SSL. Removal is dev DESTROY / demo RETAIN.</p>
      <p>No automatic object deletion/emptying is configured. A populated dev bucket can prevent teardown. A named S3OriginAccessControl and S3BucketOrigin.withOriginAccessControl provide private origin access; OAC authenticates CloudFront to S3, not a browser user to the application.</p>
      <p>The distribution uses index.html as default root object, PRICE_CLASS_100, a generated hostname/default certificate and an optional supplied web ACL ARN. IPv6 is disabled in dev and enabled in demo. FrontendStack supplies the dev viewer ACL and inherited resource tags.</p>
    </Member>
    <Member id="hosting-routing" name="Complete behavior configuration" access="constructor responsibility" signature="default static origin; /assets/*; /api/*">
      <table><thead><tr><th>Behavior</th><th>Origin / allowed methods</th><th>Cache / forwarding</th><th>Viewer protocol</th></tr></thead><tbody>
        <tr><td>Default</td><td>Private S3 OAC; GET/HEAD</td><td>CACHING_DISABLED; cached-method setting GET/HEAD; no explicit origin-request policy</td><td>REDIRECT_TO_HTTPS</td></tr>
        <tr><td>/assets/*</td><td>Same private S3 origin; GET/HEAD</td><td>CACHING_OPTIMIZED; cached methods GET/HEAD; no explicit origin-request policy</td><td>REDIRECT_TO_HTTPS</td></tr>
        <tr><td>/api/*</td><td>Regional API HttpOrigin; all methods (GET, HEAD, OPTIONS, PUT, POST, PATCH, DELETE)</td><td>CACHING_DISABLED; ALL_VIEWER_EXCEPT_HOST_HEADER</td><td>REDIRECT_TO_HTTPS</td></tr>
      </tbody></table>
      <p>The managed API origin-request policy forwards viewer cookies, query strings and viewer headers except Host; CloudFront uses the origin host instead. Forwarding cookies does not authenticate a session, authorize a route or supply a blanket CORS policy. API methods and authorizer/runtime checks still control accepted requests.</p>
      <Code language="text" label="Symbolic routing, not a real endpoint" text={'Viewer https://<generated-cloudfront-host>/api/health\n  behavior /api/* → HTTPS <api-id>.execute-api.<region>.<url-suffix>\n  originPath /<environment> + /api/health → /<environment>/api/health\n\nThe behavior pattern is not a new API resource or a replacement stage.'}/>
      <p>The origin host uses api.restApiId with Aws.REGION/Aws.URL_SUFFIX. It deliberately avoids deployment hostname/stage references so later integrations can use the generated browser origin without that dependency cycle.</p>
    </Member>
    <Member id="hosting-origin" name="Origin proof, three TLS layers and timeouts" access="constructor responsibility" signature="HttpOrigin HTTPS_ONLY; TLS_V1_2; readTimeout 60 seconds">
      <p>X-Soc-Bot-Origin is supplied by the distribution from originAccess.secret.secretValue.unsafeUnwrap() at the supported CloudFormation origin-custom-header sink. Synthesis retains a Secrets Manager dynamic reference; there is no copied secret value in this guide.</p>
      <p>This header is origin proof checked by the authorizer, not a browser credential or user authentication. It is not a value callers should copy. Rotation must be manual and coordinated with origin-access; updating Secrets Manager alone does not automatically refresh CloudFront configuration.</p>
      <table><thead><tr><th>Connection / setting</th><th>What this source configures</th></tr></thead><tbody>
        <tr><td>Viewer → CloudFront</td><td>HTTPS redirect; generated hostname/default certificate with fixed TLSv1 viewer policy. No custom domain/certificate or guaranteed TLS 1.2 minimum viewer policy</td></tr>
        <tr><td>CloudFront → API origin</td><td>HTTPS_ONLY; originSslProtocols [TLS_V1_2]</td></tr>
        <tr><td>API endpoint transport</td><td>FrontendApi separately sets SecurityPolicy_TLS13_1_2_2021_06 and BASIC access mode</td></tr>
      </tbody></table>
      <p>The origin's 60-second read timeout is idle/response behavior, not a total streamed-chat duration cap. Operators must verify the applicable CloudFront allowance. API integration timeout, Lambda's ceiling and runtime turn/query budgets are distinct settings; there is no single universal end-to-end timeout.</p>
    </Member>
    <Member id="hosting-errors" name="Error cache settings and static entry publication" access="constructor responsibility" signature="ten supported error statuses → ttl Duration.seconds(0)">
      <Pair step="Complete status list" title="Zero configured error-cache TTL only" objects={<Json label="Complete configured errorCacheStatuses number[]; each maps to ttl=0 seconds" value={e.errorCacheStatuses}/>}>
        <p>Each listed status maps only to httpStatus and ttl: Duration.seconds(0). No responsePagePath or responseHttpStatus is set. This avoids a configured error-cache floor for these API errors; it does not rewrite them to index.html, synthesize API bodies or mark every response no-store.</p>
        <p>There is no blanket SPA error fallback. Unknown paths are not promised to load the application successfully.</p>
      </Pair>
      <p>The current publisher copies the built index.html to the exact keys index.html, login, signup, confirm-signup, forgot-password, reset-password, account and auth/result. The browser router recognizes /, /login, /signup, /confirm-signup, /forgot-password, /reset-password, /account and /auth/result. These explicit entries, rather than a CloudFront catch-all rewrite, support the approved page paths.</p>
      <p>Vite uses base '/'. Publishing and cache invalidation are separate operator/workflow steps after deployment; this construct uploads nothing and does not add arbitrary deep links. Existing upload/deployment source and guides remain the operational owners.</p>
    </Member>
    <Member id="hosting-references" name="Public resources and deferred decisions" access="public resources" signature="bucket: Bucket; distribution: Distribution">
      <p>The two public properties expose CDK references to the bucket and distribution. This construct creates no CfnOutputs; FrontendStack exposes selected names/IDs separately.</p>
      <p>Bucket/CloudFront access logging and its retention/privacy review are deferred. Demo intentionally has no viewer WAF; public-demo rollout and abuse controls remain deferred. The dev network gate, origin checks and session authentication are separate controls.</p>
      <p>Resource-specific S1/CFR acknowledgements record these logging, geography, generated-certificate and demo-WAF decisions. They neither grant access nor prove deployed controls or completed security review. See <Link to="/reference/infrastructure/frontend/stack/">FrontendStack</Link> and <Link to="/reference/infrastructure/frontend/api/">FrontendApi</Link> for composition and API ownership.</p>
    </Member>
  </div>;
}

/** Selected API configuration and mock health behavior, without live requests or resource creation. */
export function FrontendApiReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>FrontendApi extends Construct and owns the Regional REST API, environment stage and generic mock health route. Other constructs attach auth, chat and history routes later. This page describes configuration, not an observed response or downstream health check.</p>
    <ul className={styles.directory}>{[['frontend-api-constructor','Inputs / references'],['frontend-api-transport','Transport / ownership'],['frontend-api-logs','Logs / limits'],['frontend-api-defaults','Gateway / validator'],['frontend-api-health','Health integration']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="frontend-api-constructor" name="FrontendApi / constructor" access="public" signature="constructor(scope: Construct, id: string, environment: DeploymentEnvironment, originAccess: FrontendOriginAccess)">
      <p>This constructor uses four positional arguments, not an invented Props interface. environment is dev | demo; originAccess is an existing construct. The public properties are api: RestApi, originAuthorizer: RequestAuthorizer and requestValidator: RequestValidator.</p>
      <p>originAccess.createAuthorizer(this.api) creates the authorizer under the origin-access owner. FrontendApi attaches it to health and exposes the same reference for later route integrations. Its zero-cache decisions remain route-specific; attaching it does not imply that health verifies a user/session.</p>
      <p>Only the /api/health method is attached here. Auth/chat/history route models, ownership and session behavior belong to their consumers and the existing API Reference; no deferred child module pages are created by this slice.</p>
    </Member>
    <Member id="frontend-api-transport" name="API transport and shared logging ownership" access="constructor responsibility" signature="REGIONAL endpoint; stage dev | demo; cloudWatchRole false">
      <p>The API name is SOC-BOT-{'<ENV>'}-FRONTEND-API. It is a Regional REST API, not a private endpoint. The environment becomes the stage name.</p>
      <Code label="Complete transport configuration applied to CfnRestApi" text={"const transport = {\n  securityPolicy: 'SecurityPolicy_TLS13_1_2_2021_06',\n  endpointAccessMode: 'BASIC',\n};\napiResource.securityPolicy = transport.securityPolicy;\napiResource.endpointAccessMode = transport.endpointAccessMode;\nthis.api.latestDeployment!.addToLogicalId(transport);"}/>
      <p>Adding transport to the deployment logical-ID fingerprint makes these configuration values participate in deployment identity. Endpoint transport differs from CloudFront's viewer/default-certificate policy and its HTTPS/TLS 1.2 origin connection.</p>
      <p>cloudWatchRole=false leaves the single Regional AWS::ApiGateway::Account and its logging role under CicdFoundationStack. It does not disable API logs. The entry point explicitly depends on that foundation; this construct does not recreate the shared account-level resource.</p>
      <p>No Regional WAF association is created here. Dev's viewer gate is attached to CloudFront by the parent composition; session admission and deferred public-demo abuse controls remain distinct.</p>
    </Member>
    <Member id="frontend-api-logs" name="Metadata logs, retention and stage throttling" access="constructor responsibility" signature="ERROR execution logging; dataTraceEnabled false; rate 1 / burst 2">
      <Pair step="Complete access-log mapping" title="Seven configured metadata fields" objects={<Json label="Complete accessLogFormat source object before JSON.stringify; placeholders are not observed values" value={e.accessLogFormat}/>}>
        <p>API access logs use /aws/apigateway/SOC-BOT-{'<ENV>'}-FRONTEND-ACCESS. The execution group is API-Gateway-Execution-Logs_{'<api-id>'}/{'<environment>'}. Both are CDK-managed with one-week retention and dev DESTROY / demo RETAIN.</p>
        <p>Execution logging level is ERROR and dataTraceEnabled is false. The access format contains no body, headers, cookies or tokens. This configuration is not proof that logs were emitted, that all intermediaries use this format, or that metadata has zero sensitivity.</p>
        <p>deploymentStage.node.addDependency(executionLogs) explicitly orders the stage after its managed execution log group. Constructing resources in sequence alone would not provide that fence.</p>
      </Pair>
      <p>Stage throttlingRateLimit=1 and throttlingBurstLimit=2 are shared defaults, not a per-user strict quota, guaranteed cost ceiling or complete abuse defense. They differ from the dev viewer-IP WAF and from user authentication.</p>
    </Member>
    <Member id="frontend-api-defaults" name="Gateway errors and shared validator" access="constructor responsibility" signature="SafeClientError DEFAULT_4XX; SafeServerError DEFAULT_5XX; validator">
      <Pair step="Gateway configuration" title="Same complete body and header mappings for both defaults" objects={<>
        <Json label="Complete configured application/json body; message-only, not a BFF error envelope" value={e.gatewayBody}/>
        <Json label="Complete responseHeaders mapping; embedded single quotes are CloudFormation mapping literals" value={e.gatewayResponseHeaders}/>
      </>}>
        <p>The two gateway responses are SafeClientError / DEFAULT_4XX and SafeServerError / DEFAULT_5XX. No statusCode override is supplied, preserving each underlying error type's status rather than forcing all failures to 400/500.</p>
        <p>The header mapping expressions resolve to HTTP Cache-Control: no-store and X-Content-Type-Options: nosniff. The JSON panel shows configured mapping literals, not quoted observed header values. The body is exactly one message field; it contains no BFF error/requestId envelope and makes no cookie-change promise.</p>
        <p>These API defaults do not define a universal WAF, origin, CloudFront, Lambda or intermediary error schema. They do not set the health integration's successful response headers.</p>
      </Pair>
      <p>The original this.api.addRequestValidator('validator', ...) identity is retained under the API child path, with validateRequestParameters=true and validateRequestBody=true. It is shared with later methods. Checks depend on each method's configured required parameters and models; enabling the validator does not invent schemas or replace Lambda boundary validation.</p>
    </Member>
    <Member id="frontend-api-health" name="GET /api/health" access="mock integration" signature="MockIntegration; NEVER passthrough; CUSTOM authorizer; shared validator">
      <Pair step="Complete templates" title="Generic mock success, not a Lambda or service probe" objects={<>
        <Json label="Complete application/json request template" value={e.healthRequestTemplate}/>
        <Json label="Complete application/json response template" value={e.healthResponseTemplate}/>
      </>}>
        <p>MockIntegration uses passthroughBehavior NEVER. Its integration response status is '200', and methodResponses contains only &#123;statusCode: '200'&#125;. It uses CUSTOM authorization with the existing zero-cache origin authorizer and shared validator.</p>
        <p>The source configures a generic ok body after origin verification. No health Lambda, Cognito/session check, DynamoDB query, model invocation or downstream availability check is performed by this mock. A successful health response is not proof those services work.</p>
        <p>Origin-only versus session-required route classification belongs to the authorizer/runtime. Auth endpoints perform their own browser/session rules, and protected chat/history require validated session admission. These distinctions are not replaced by health's origin-only attachment.</p>
      </Pair>
      <p>See <Link to="/api/health/">Health API Reference</Link>, <Link to="/api/authentication-sessions/">authentication/session contracts</Link>, <Link to="/api/chat-streaming/">chat streaming</Link> and <Link to="/api/conversations-messages/">conversation APIs</Link>. Existing schemas and live-validation procedures remain unchanged.</p>
    </Member>
  </div>;
}
