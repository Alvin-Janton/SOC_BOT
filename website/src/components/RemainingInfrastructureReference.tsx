import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import {Code, Json, Pair} from './RejectedFunctionReference';
import {remainingInfrastructureExamples as e} from '../data/reference/remaining-infrastructure';
import Link from '@docusaurus/Link';
import styles from './RejectedFunctionReference.module.css';

const targets = new Set(['history-constructor', 'history-authority', 'history-configuration', 'history-routes',
  'google-constructor', 'google-provider-client', 'google-trigger', 'google-outputs',
  'policy-validator-input', 'policy-validator-checks', 'policy-validator-modes']);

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
/** Selected Frontend reader/control configuration; the supplied conversation table remains AI-owned. */
export function ConversationHistoryReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>ConversationHistory extends Construct and owns one consuming history/control Lambda plus four API integrations. The AI stack owns the supplied chat-history table. Listing, messages and retry preparation read; cancellation records a bounded intent mutation.</p>
    <ul className={styles.directory}>{[['history-constructor','Inputs / resources'],['history-authority','Authority'],['history-configuration','Lambda / environment'],['history-routes','Routes / permissions']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="history-constructor" name="ConversationHistory / constructor" access="public" signature="constructor(scope: Construct, id: string, props: ConversationHistoryProps)">
      <Code label="Complete five-field project Props" text={'interface ConversationHistoryProps {\n  readonly environment: DeploymentEnvironment;\n  readonly api: RestApi;\n  readonly authorizer: RequestAuthorizer;\n  readonly requestValidator: IRequestValidator;\n  readonly chatHistoryTable: ITable;\n}'}/>
      <p>scope/id place the child construct; environment is dev | demo. FrontendStack passes the existing API, zero-cache authorizer, shared validator and AI-owned table reference. No second table is created.</p>
      <ol><li>Create managed logs, execution role, exact table/index/log statements and the NodejsFunction.</li><li>Name the inline policy and explicitly order the function after its policy and log group.</li><li>Require the existing /api root, then attach the four methods and narrow their generated invocation permissions.</li></ol>
      <p>The missing-root failure is “The frontend API root must exist before history is attached.” It occurs after local role/function/policy configuration, not as an early atomic preflight. The public properties are function: NodejsFunction and role: Role; no explicit CfnOutputs are created here.</p>
    </Member>
    <Member id="history-authority" name="Execution authority and intent-only behavior" access="constructor responsibility" signature="application-class role; exact table and GSI1 resources">
      <p>Role: SOC_BOT_{'<ENV>'}_RUNTIME_APPLICATION_FRONTEND_CONVERSATION_HISTORY. Its trust is lambda.amazonaws.com and ceiling SOC_BOT_{'<ENV>'}_BOUNDARY_APPLICATION. SOCBOTAccessClass=application is a local role tag; Project/Environment/ManagedBy are inherited from the parent stack. A boundary limits identity permissions rather than granting them.</p>
      <table><thead><tr><th>Explicit actions</th><th>Resource</th></tr></thead><tbody>
        <tr><td>logs:CreateLogStream, logs:PutLogEvents</td><td>Only its /aws/lambda/SOC-BOT-{'<ENV>'}-FRONTEND-CONVERSATION-HISTORY:* streams</td></tr>
        <tr><td>dynamodb:Query</td><td>Exactly props.chatHistoryTable.tableArn + /index/GSI1</td></tr>
        <tr><td>dynamodb:GetItem, Query, BatchGetItem</td><td>Exactly props.chatHistoryTable.tableArn</td></tr>
        <tr><td>dynamodb:UpdateItem, ConditionCheckItem</td><td>The same exact table ARN, for conditional cancellation-intent work</td></tr>
      </tbody></table>
      <p>No PutItem, DeleteItem, Scan, broad index wildcard, invented TransactWriteItems IAM action or direct Athena/model invocation is granted. Table-level UpdateItem/ConditionCheckItem does not enforce owner/latest/live-attempt or intent-only semantics by itself; runtime conditions and the transaction own those restrictions.</p>
      <p>Retry preparation returns validated saved retry information without submitting a retry or starting a turn. Stop records intent for the targeted attempt; it is not immediate termination and does not guarantee a cancelled terminal state. Existing runtime/API guides own reconciliation and completion races.</p>
    </Member>
    <Member id="history-configuration" name="Lambda and complete application environment" access="constructor responsibility" signature="Node.js 22; 256 MiB; timeout 60 seconds">
      <Code label="Complete four-field environment; configuration expressions, not a request" text={'{\n  DEPLOYMENT_ENVIRONMENT: props.environment,\n  EXPECTED_ACCOUNT_ID: Aws.ACCOUNT_ID,\n  FRONTEND_API_ID: props.api.restApiId,\n  CHAT_HISTORY_TABLE_NAME: props.chatHistoryTable.tableName,\n}'}/>
      <p>Function name: SOC-BOT-{'<ENV>'}-FRONTEND-CONVERSATION-HISTORY. The tracked conversation-history/handler.ts export handler is found from source/compiled candidates; no separate entry-helper reference is added. Node.js 22 uses 256 MiB and a 60-second Lambda ceiling.</p>
      <p>Bundling uses bundleAwsSDK true, externalModules [], minify true, target node22 and the root package-lock.json resolved from the entry directory. The own managed log group has one-week retention, dev DESTROY / demo RETAIN.</p>
      <p>The DefaultPolicy name is SOC-BOT-{'<ENV>'}-FRONTEND-CONVERSATION-HISTORY-POLICY. function.node.addDependency(policy, logGroup) explicitly fences both. Runtime/log/route acknowledgements document reviewed decisions, not extra grants, runtime execution or effective-permission certification.</p>
    </Member>
    <Member id="history-routes" name="Four methods and exact incoming invocation scopes" access="constructor responsibility" signature="proxy integrations; CUSTOM authorizer; shared validator">
      <table><thead><tr><th>Method / API resource</th><th>Integration timeout</th><th>Required path parameters</th><th>sourceArn path pattern</th></tr></thead><tbody>
        <tr><td>GET /api/conversations</td><td>10 seconds</td><td>None</td><td>/api/conversations</td></tr>
        <tr><td>GET /api/conversations/{'{conversationId}'}/messages</td><td>50 seconds</td><td>conversationId</td><td>/api/conversations/*/messages</td></tr>
        <tr><td>GET /api/conversations/{'{conversationId}'}/turns/{'{turnId}'}/retry</td><td>50 seconds</td><td>conversationId, turnId</td><td>/api/conversations/*/turns/*/retry</td></tr>
        <tr><td>POST /api/conversations/{'{conversationId}'}/turns/{'{turnId}'}/cancel</td><td>10 seconds</td><td>conversationId, turnId</td><td>/api/conversations/*/turns/*/cancel</td></tr>
      </tbody></table>
      <p>Each LambdaIntegration is proxy true, allowTestInvoke false and scopePermissionToMethod true. All four methods use the supplied CUSTOM authorizer/shared validator. Required path parameters use method.request.path.conversationId and, for retry/cancel, method.request.path.turnId.</p>
      <p>Each method expects exactly one generated CfnPermission, then adds sourceAccount=Aws.ACCOUNT_ID and an api.arnForExecuteApi(method, pattern, environment) source ARN. The wildcard positions above remain wildcards; IAM is not checking concrete ID syntax. Authorizer/handler validate the exact concrete route and trusted owner independently.</p>
      <p>The two 50-second integrations require the Regional integration allowance described in source. That is separate from the 60-second Lambda ceiling, CloudFront's idle/read setting and runtime deadlines. Source configuration does not verify deployed allowances.</p>
      <p>Full contracts remain in <Link to="/api/conversations-messages/">conversation/messages</Link>, <Link to="/api/retry-cancellation/">retry/Stop</Link>, <Link to="/guides/frontend/chat-history/">frontend chat/history</Link> and <Link to="/guides/orchestrator/retry-stop/">orchestrator retry/Stop</Link>. The supplied table's configuration remains supporting context within <Link to="/reference/infrastructure/ai/stack/">AiStack</Link>.</p>
    </Member>
  </div>;
}

/** Staged dev Google resources; collision-trigger wiring is supporting constructor context. */
export function FrontendGoogleLoginReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>FrontendGoogleLogin extends Construct. It stages dev credentials/domain before activation, then optionally adds Google provider/client/trigger resources. Constructing it does not populate credentials, run a login or implement runtime OAuth validation.</p>
    <ul className={styles.directory}>{[['google-constructor','Inputs / stages'],['google-provider-client','Provider / callbacks'],['google-trigger','Supporting trigger wiring'],['google-outputs','References / outputs']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="google-constructor" name="FrontendGoogleLogin / constructor" access="public" signature="constructor(scope: Construct, id: string, props: FrontendGoogleLoginProps)">
      <Code label="Complete three-field Props; concrete UserPool input" text={'interface FrontendGoogleLoginProps {\n  readonly userPool: UserPool;\n  readonly browserOrigin: string;\n  readonly enabled: boolean;\n}'}/>
      <p>FrontendStack owns dev-only selection and boolean/activation validation. This construct has no environment argument or independent dev/boolean check; its resource names and guard boundary are dev-specific. The parent passes its existing concrete pool and generated browser origin.</p>
      <table><thead><tr><th>Resource / effect</th><th>Disabled</th><th>Enabled</th></tr></thead><tbody>
        <tr><td>Empty credential container + Cognito domain</td><td>Created</td><td>Created</td></tr>
        <tr><td>Callback properties + three staging outputs</td><td>Assigned/created</td><td>Assigned/created</td></tr>
        <tr><td>GoogleLinkCallbackUri output</td><td>Absent</td><td>Created</td></tr>
        <tr><td>Google provider, separate client and pre-signup guard</td><td>Not created; constructor returns first</td><td>Created/attached</td></tr>
      </tbody></table>
      <p>CfnSecret Credentials is named SOC-BOT-DEV-GOOGLE-OAUTH. Neither SecretString nor GenerateSecretString is supplied: it is an empty container for deliberate operator population. The secret explicitly uses DESTROY. No removal policy for the domain/provider/client is invented here.</p>
      <p>The domain prefix is soc-bot-dev-{'{account}'}-{'{region}'}. Updating the secret alone does not refresh provider configuration; population/rotation is operator-coordinated. Acknowledgements describe that choice, not automated rotation.</p>
    </Member>
    <Member id="google-provider-client" name="Enabled provider/client and distinct callbacks" access="constructor responsibility" signature="Google provider + secretless Google-only authorization-code client">
      <table><thead><tr><th>Meaning</th><th>Source expression / path</th></tr></thead><tbody>
        <tr><td>Browser origin</td><td>props.browserOrigin; generated CloudFront HTTPS origin supplied by parent</td></tr>
        <tr><td>Cognito hosted domain</td><td>https://{'{domain.ref}'}.auth.{'{Aws.REGION}'}.amazoncognito.com</td></tr>
        <tr><td>Google console redirect</td><td>Hosted domain + /oauth2/idpresponse; GoogleRedirectUri output</td></tr>
        <tr><td>Login application callback</td><td>Browser origin + /api/auth/google/callback; this.redirectUri; sole client callbackUrls entry</td></tr>
        <tr><td>Linking application callback</td><td>Browser origin + /api/auth/link/google/callback; this.linkRedirectUri; not this client's callbackUrls entry</td></tr>
      </tbody></table>
      <p>The enabled Google provider reads client_id/client_secret from dynamic references to the credential container's clientId/clientSecret JSON fields. Scopes are openid email profile; attribute mapping is email→email and email_verified→email_verified. No credential contents, tokens or real endpoint are shown.</p>
      <p>The separate client SOC-BOT-DEV-GOOGLE-CLIENT has generateSecret=false, supportedIdentityProviders [GOOGLE], preventUserExistenceErrors=true and enableTokenRevocation=true. Authorization-code grant is enabled; implicit and client-credentials grants are disabled. Password, SRP, custom and admin-password flows are explicitly false.</p>
      <p>client.node.addDependency(provider, domain) explicitly orders those resources. The original password client remains unchanged. State/nonce/PKCE checks, signed identity validation, linking ownership and application-session revocation belong to runtime code, not these provider/client declarations.</p>
    </Member>
    <Member id="google-trigger" name="Supporting collision-trigger configuration" access="constructor context only" signature="addCollisionGuard(pool) configures PRE_SIGN_UP; no separate function walkthrough">
      <Code language="text" label="Cycle-avoiding reference direction; no fictional function-to-policy fence" text={'Pool -- PRE_SIGN_UP trigger --> Function\nFunction -- execution identity --> GuardRole\nStandalone GuardPolicy -- references --> Pool ARN + GuardRole name\nPool-owned PreSignUpCognito permission -- scoped to --> exact pool/account\n\nNo explicit function → GuardPolicy dependency; no pool ID in function environment.\nClient explicitly depends on provider/domain, independently of this trigger pattern.'}/>
      <p>The bounded trigger is SOC-BOT-DEV-GOOGLE-PRE-SIGNUP, Node.js 22, 128 MiB and four-second Lambda timeout. It uses tracked google/pre-signup.ts export handler, bundleAwsSDK true, externalModules [], minify true, target node22 and root lockfile resolution. Its own /aws/lambda/SOC-BOT-DEV-GOOGLE-PRE-SIGNUP logs retain one week and use DESTROY.</p>
      <Code label="Complete trigger application environment; Lambda-provided variables not counted" text={'{\n  EXPECTED_ACCOUNT_ID: Aws.ACCOUNT_ID,\n}'}/>
      <p>GuardRole is SOC_BOT_DEV_RUNTIME_APPLICATION_GOOGLE_PRE_SIGNUP, trusted by lambda.amazonaws.com with the dev application boundary and SOCBOTAccessClass=application tag. The standalone GuardPolicy CfnPolicy, named SOC-BOT-DEV-GOOGLE-PRE-SIGNUP-POLICY, attaches to role.roleName. It grants only own-log CreateLogStream/PutLogEvents and AdminGetUser on pool.userPoolArn.</p>
      <p>This is not the DefaultPolicy dependency pattern used in the auth/history Lambdas. The function is configured with logs, but source adds no explicit function.node.addDependency(policy, logs) fence. The policy needs the pool ARN while the pool references the trigger function; a function→policy edge would recreate the cycle this design avoids.</p>
      <p>pool.addTrigger owns PreSignUpCognito under the pool. Source requires that child to be CfnPermission, then sets sourceAccount=Aws.ACCOUNT_ID and sourceArn=pool.userPoolArn. This incoming Cognito trigger permission differs from API Gateway invocation permissions and the guard execution role's pool-read authority.</p>
      <p>The collision decision itself remains linked runtime context. Configuration is not proof that a trigger ran or that sign-in is operational; narrow acknowledgements grant no access.</p>
    </Member>
    <Member id="google-outputs" name="Five public references and conditional outputs" access="public resources" signature="client?, domain, redirectUri, credentialSecretArn, linkRedirectUri">
      <table><thead><tr><th>Public property</th><th>Meaning</th></tr></thead><tbody>
        <tr><td>client?: UserPoolClient</td><td>Only assigned after enabled activation</td></tr>
        <tr><td>domain: string</td><td>Hosted Cognito domain URL</td></tr>
        <tr><td>redirectUri: string</td><td>Application login callback</td></tr>
        <tr><td>credentialSecretArn: string</td><td>Credential container secret.ref</td></tr>
        <tr><td>linkRedirectUri: string</td><td>Application linking callback, assigned even while disabled</td></tr>
      </tbody></table>
      <table><thead><tr><th>CfnOutput ID</th><th>Value</th><th>Activation</th></tr></thead><tbody>
        <tr><td>CognitoDomain</td><td>this.domain</td><td>Always</td></tr>
        <tr><td>GoogleRedirectUri</td><td>this.domain + /oauth2/idpresponse</td><td>Always</td></tr>
        <tr><td>CredentialSecretArn</td><td>secret.ref</td><td>Always</td></tr>
        <tr><td>GoogleLinkCallbackUri</td><td>this.linkRedirectUri</td><td>Enabled only</td></tr>
      </tbody></table>
      <p>Local secret/domain/provider/guard resources are not extra public properties. FrontendStack passes Google configuration to FrontendAuth only when client exists. See <Link to="/reference/infrastructure/frontend/stack/">parent composition</Link>, <Link to="/reference/infrastructure/frontend/auth/">auth configuration</Link>, <Link to="/reference/infrastructure/frontend/origin-access/">origin-access</Link>, <Link to="/guides/authentication/google-login/">Google login</Link>, <Link to="/guides/authentication/google-linking/">linking</Link> and <Link to="/api/google-login-linking/">the API contract</Link>.</p>
    </Member>
  </div>;
}

/** Compact source-specific validator reference; neither offline nor analyzer mode is executed here. */
export function PolicyValidatorReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>validate-policies.cjs is local operator tooling, not deployment infrastructure or a general IAM proof engine. Neither its default mode nor --analyzer was executed to author this page. The small policy below is invented documentation data.</p>
    <ul className={styles.directory}>{[['policy-validator-input','Input / collection'],['policy-validator-checks','Checks / limits'],['policy-validator-modes','Modes / effects']].map(([id,label])=><li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    <Member id="policy-validator-input" name="Input and policy collection" access="top-level tooling" signature="fixed foundation template; source-specific resolution/collection">
      <p>The fixed input is infra/cdk.out/CicdFoundationStack.template.json, resolved relative to the script's directory rather than caller cwd. A prior synthesis must provide it; the validator does not synthesize CDK. Missing/malformed input fails; stale input can validate an older design because freshness is not checked. Only this foundation template is read—not every application stack or deployed IAM state.</p>
      <p>Recursive resolution handles arrays/objects, supported Ref values and Fn::Join. The three synthetic pseudo-reference values are AWS::Partition=aws, AWS::Region=us-east-1 and AWS::AccountId=111122223333. An unknown truthy Ref throws. This is not generic CloudFormation evaluation: Fn::Sub, GetAtt and conditions are not interpreted. The resolver gets no standalone section.</p>
      <p>Collection includes AWS::IAM::ManagedPolicy documents and each embedded AWS::IAM::Role Properties.Policies document. It checks each role's ManagedPolicyArns array length and aggregate embedded inline length. Separate AWS::IAM::Policy attachments are not collected by that loop, so it does not globally account for every attachment or effective role size.</p>
      <p>Policy environment is inferred from the name containing _DEV_; every other name takes the DEMO branch. It is not discovered from AWS, tags or actual role attachment. Treat results as source-specific heuristics requiring interpretation.</p>
    </Member>
    <Member id="policy-validator-checks" name="Actual static checks and their limits" access="compact check summary" signature="JSON.stringify character accounting + selected serialized invariants">
      <table><thead><tr><th>Check</th><th>Actual rule</th></tr></thead><tbody>
        <tr><td>Managed document size</td><td>JSON.stringify(document).length ≤ 6,144</td></tr>
        <tr><td>Embedded role policies</td><td>Each ≤ 10,240; role aggregate ≤ 10,240 serialized characters</td></tr>
        <tr><td>Role attachment array</td><td>ManagedPolicyArns array length ≤ 10</td></tr>
        <tr><td>Environment strings</td><td>Reject serialized other-environment SOC_BOT_, SOC-BOT- and lowercase soc-bot- name patterns</td></tr>
        <tr><td>Forbidden namespaces</td><td>Reject _RUNTIME_BOUNDARY or cdk-hnb659fds-deploy-role anywhere in serialized policy</td></tr>
        <tr><td>Tag-selected boundary</td><td>For policy names containing _BOUNDARY_, reject serialized aws:PrincipalTag/</td></tr>
        <tr><td>Selected managed-policy mutation</td><td>Allow statements containing CreatePolicy, CreatePolicyVersion, DeletePolicy or SetDefaultPolicyVersion require every resource ARN to end with SOC_BOT_{'<inferred ENV>'}_RUNTIME_POLICY_*</td></tr>
      </tbody></table>
      <Code language="text" label="Complete allowed Lake Formation action list in this validator; six actions, not the execution-role five-action administration list" text={'lakeformation:RegisterResource\nlakeformation:DeregisterResource\nlakeformation:GrantPermissions\nlakeformation:RevokePermissions\nlakeformation:ListPermissions\nlakeformation:GetDataAccess'}/>
      <p>Every inspected lakeformation: action must be in that exact list; there is no broad lakeformation:* acceptance. The selected managed-policy check covers exactly those four iam: actions, not all possible policy mutations. These serialized checks are not exhaustive IAM semantics, effective-permission analysis or universal validation of current AWS quotas.</p>
      <p>Size accounting is JavaScript serialized string length, not UTF-8 byte length or a claim to reproduce AWS's exact quota algorithm. The individual/aggregate/attachment collection boundaries above still apply.</p>
      <Pair step="Invented ASCII example" title="One complete illustrative managed-policy document" objects={<>
        <Json label="Complete synthetic IAM policy document only; not a repository-template output or report contract" value={e.policy}/>
        <Code language="text" label="Illustrative size line from this inert document's compact serialization, not validator execution" text={e.illustrativeLine}/>
      </>}>
        <p>All values are fabricated, including the account and resource. The ASCII-only compact JSON has {e.serializedCharacters} JavaScript characters against the chosen managed-document limit of {e.limit}. Only this inert example's serialization length was calculated; the repository validator was not run.</p>
      </Pair>
    </Member>
    <Member id="policy-validator-modes" name="Offline versus optional live analyzer mode" access="operator effects" signature="default local reads; --analyzer additionally writes files and calls AWS">
      <table><thead><tr><th>Mode</th><th>Effects / failure behavior</th></tr></thead><tbody>
        <tr><td>Default</td><td>Read/resolve/collect the foundation policies; print policyName: length/limit lines. Oversize individual documents mark failed and set process.exitCode=1 at the end. Other invariant violations can throw before later checks; no uniform accumulated result or final success summary</td></tr>
        <tr><td>--analyzer</td><td>After static checks, create an OS temporary directory, write resolved JSON policy copies and invoke AWS CLI accessanalyzer validate-policy for each with region us-east-1 and policy type IDENTITY_POLICY</td></tr>
      </tbody></table>
      <p>Analyzer mode prints each finding and a final count/policy-count/resolved-directory summary. ERROR and SECURITY_WARNING mark failure; other findings are logged and counted. CLI/JSON-parse failures may throw. Source neither cleans up policy copies nor implements findings pagination; do not assume a complete paginated collection beyond the returned response.</p>
      <p>No AWS policy/resource mutation is performed by this script, but analyzer mode makes live AWS calls and writes local files. Default mode creates no normal tracked JSON report/output file. Thrown collection/invariant failures can stop execution before size lines or analyzer work finish.</p>
      <Code language="text" label="Operator commands shown only; neither was run in this slice (same Bash/PowerShell syntax)" text={'# Default: local template inspection only; NOT RUN\nnode infra/scripts/validate-policies.cjs\n\n# Optional analyzer: live AWS validation + local temporary copies; NOT RUN\nnode infra/scripts/validate-policies.cjs --analyzer'}/>
      <p>Prior synthesis, template freshness, AWS authorization and interpretation remain operator prerequisites. This reference does not approve a live run or replace <Link to="/reference/infrastructure/foundation/policies/">policy-builder review</Link> and <Link to="/guides/infrastructure/">infrastructure guidance</Link>.</p>
    </Member>
  </div>;
}
