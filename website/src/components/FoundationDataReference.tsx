import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import {Code, Json} from './RejectedFunctionReference';
import styles from './RejectedFunctionReference.module.css';

const targets = new Set(['foundation-constructor', 'create-environment-foundation', 'create-api-gateway-logging',
  'environment-resources', 'deployment-statements', 'data-and-analytics-statements', 'ai-application-statements',
  'frontend-api-statements', 'frontend-waf-statements', 'frontend-origin-secret-statements', 'observability-statements',
  'runtime-iam-statements', 'runtime-boundary-statements', 'api-gateway-logging-statements',
  'data-constructor', 'data-bucket', 'data-resources', 'data-athena', 'data-location']);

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
/** Selected foundation composition, without constructing resources or invoking policy builders. */
export function FoundationStackReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>CicdFoundationStack extends Stack. The entry point creates one account-level SOC-BOT-CICD-FOUNDATION in us-east-1; it is administrator-managed, separate from the environment application stacks. Construct references below are not credentials or deployed-state evidence.</p>
    <Code language="text" label="Trust, passing and policy relationships; not a deployment trace" text={'GitHub OIDC provider\n  ├─ exact dev subject → SOC_BOT_DEV_DEPLOY\n  └─ exact demo subject → SOC_BOT_DEMO_DEPLOY\n          │ deployment identity policy: stack operations + matching iam:PassRole\n          ▼\nCloudFormation service → SOC_BOT_<ENV>_CFN_EXEC\n          │ five provisioning managed-policy attachments\n          ▼\nEnvironment application resources and runtime-role configuration\n\nFoundation creates APPLICATION / QUERY / GLUE boundary policies.\nApplication constructs attach the matching boundary to their runtime roles.\nBoundaries limit grants; execution roles do not assume those runtime roles.'}/>
    <ul className={styles.directory}>
      <li><a href="#foundation-constructor">Constructor</a></li><li><a href="#create-environment-foundation">Environment foundation</a></li><li><a href="#create-api-gateway-logging">Regional logging</a></li>
    </ul>
    <Member id="foundation-constructor" name="CicdFoundationStack / constructor" access="public" signature="constructor(scope: Construct, id: string, props?: StackProps)">
      <p>scope is the containing App/construct, id identifies this construct, and optional StackProps supply account/Region, physical stack name and other inherited CDK settings. There is no project-specific FoundationProps interface.</p>
      <ol><li>Call the Stack constructor.</li><li>Create one CfnOIDCProvider for https://token.actions.githubusercontent.com with clientIdList ['sts.amazonaws.com'].</li><li>Build dev, then demo foundations; configure shared API Gateway logging.</li><li>Define the OIDC and four environment role ARN outputs.</li></ol>
      <p>The shared OIDC provider has Project=SOC_BOT and ManagedBy=CDK, with no Environment tag. Each environment's bucket and two roles are explicitly tagged Project=SOC_BOT, Environment=dev or demo, and ManagedBy=CDK. The managed policies use environment-qualified names; this module does not apply that tag set to them.</p>
      <table><caption>Actual CfnOutput construct IDs across the stack</caption><thead><tr><th>ID</th><th>Value</th></tr></thead><tbody>
        <tr><td>GitHubOidcProviderArn</td><td>Shared provider attrArn</td></tr>
        <tr><td>DevDeployRoleArn / DemoDeployRoleArn</td><td>Matching environment deployRole.roleArn</td></tr>
        <tr><td>DevCloudFormationExecutionRoleArn / DemoCloudFormationExecutionRoleArn</td><td>Matching environment executionRole.roleArn</td></tr>
        <tr><td>ApiGatewayLoggingRoleArn</td><td>Shared logging role ARN, defined inside the logging method</td></tr>
      </tbody></table>
      <p>There are six outputs. They expose identifiers, not secrets or session credentials. Their presence in source does not establish a deployed provider/role or a successful trust exchange.</p>
      <p>Resource-specific CDK validation acknowledgements record accepted findings and rationales. They neither grant IAM authority nor alter policy enforcement. The excluded construction/tagging/acknowledgement helpers remain implementation details.</p>
    </Member>
    <Member id="create-environment-foundation" name="createEnvironmentFoundation" access="private" signature="(environment: DeploymentEnvironment, oidcProvider: CfnOIDCProvider): EnvironmentFoundation">
      <p>The constructor supplies dev or demo and the already-created provider reference. The returned local EnvironmentFoundation contains exactly deployRole: Role and executionRole: Role. These are construction results, not JSON or deployed credentials.</p>
      <ol><li>Derive environment-qualified names/tags and create the private Glue-file asset bucket.</li><li>Create application, query and glue boundary managed policies.</li><li>Create five execution policies, then attach them to the CloudFormation execution role.</li><li>Create the OIDC deployment role with one inline deployment policy; tag both roles and return their references.</li></ol>
      <p>The retained bucket is soc-bot-{'<environment>'}-glue-files-{'<account>'}-{'<region>'}, with all public access blocked, S3-managed encryption and SSL enforcement. It holds file assets; it is not the DataStack data bucket. Retention leaves the bucket on stack deletion; it is not a backup or immutability guarantee.</p>
      <table><caption>Exact environment role separation</caption><thead><tr><th>Setting</th><th>Source-defined configuration</th></tr></thead><tbody>
        <tr><td>Deployment role</td><td>SOC_BOT_DEV_DEPLOY or SOC_BOT_DEMO_DEPLOY; maxSessionDuration one hour</td></tr>
        <tr><td>Trust principal</td><td>WebIdentityPrincipal using this provider ARN, not a branch-name-only trust</td></tr>
        <tr><td>Audience</td><td>StringEquals token.actions.githubusercontent.com:aud = sts.amazonaws.com</td></tr>
        <tr><td>Subject</td><td>StringEquals token.actions.githubusercontent.com:sub = repo:Alvin-Janton@197115837/SOC_BOT@1385867681:environment:dev or :environment:demo</td></tr>
        <tr><td>Execution role</td><td>SOC_BOT_DEV_CFN_EXEC or SOC_BOT_DEMO_CFN_EXEC; trusts only cloudformation.amazonaws.com; maxSessionDuration one hour</td></tr>
        <tr><td>Deployment inline policy</td><td>SOC_BOT_DEV_DEPLOY_INLINE or SOC_BOT_DEMO_DEPLOY_INLINE, built by deploymentStatements</td></tr>
        <tr><td>Boundary names</td><td>SOC_BOT_DEV_BOUNDARY_APPLICATION / QUERY / GLUE, or the matching SOC_BOT_DEMO_BOUNDARY_ names</td></tr>
      </tbody></table>
      <p>The subject uses the configured immutable owner/repository identifiers and exact environment suffix. Trust permits assumption; identity policies permit operations. iam:PassRole authorizes passing only the matching execution role to CloudFormation, not assuming it as the GitHub caller.</p>
      <table><caption>Exactly five execution-role attachments per environment; SOC_BOT_{'<ENV>'}_ prefix</caption><thead><tr><th>Managed-policy suffix</th><th>Statement composition</th></tr></thead><tbody>
        <tr><td>CFN_DATA_ANALYTICS</td><td>dataAndAnalyticsStatements + frontendWafStatements</td></tr>
        <tr><td>CFN_AI_APPLICATION</td><td>aiApplicationStatements (including its internal Cognito lifecycle statements)</td></tr>
        <tr><td>CFN_FRONTEND_API</td><td>frontendApiStatements</td></tr>
        <tr><td>CFN_OBSERVABILITY</td><td>observabilityStatements + frontendOriginSecretStatements</td></tr>
        <tr><td>CFN_RUNTIME_IAM</td><td>runtimeIamStatements</td></tr>
      </tbody></table>
      <p>The three boundary policies are separate ceilings, not three extra execution-role attachments. They are referenced later by application runtime constructs. Names do not determine attachment ownership: global frontend WAF statements use the data policy, and origin/Google secrets use observability.</p>
      <p>Deployment stack ARNs exclude SOC-BOT-CICD-FOUNDATION; runtime IAM namespaces exclude the foundation roles/policies. Automatic runtime boundary removal remains allowed for CloudFormation cleanup, so the reviewed deployment path is trusted. This does not make it a remediation capability exposed to the model.</p>
    </Member>
    <Member id="create-api-gateway-logging" name="createApiGatewayLogging" access="private" signature="(): void">
      <p>Create SOC_BOT_CICD_API_GATEWAY_LOGGING with trust only for apigateway.amazonaws.com. Two environment inline policies use apiGatewayLoggingStatements('dev') and ('demo'). A separate discovery policy grants only logs:DescribeLogGroups on '*'.</p>
      <table><caption>Environment log destinations; each scoped ARN has a :* qualifier</caption><thead><tr><th>Destination</th><th>Meaning</th></tr></thead><tbody>
        <tr><td>/aws/apigateway/SOC-BOT-DEV-CHAT-ACCESS; /aws/apigateway/SOC-BOT-DEMO-CHAT-ACCESS</td><td>Named chat access-log destinations still present in the policy</td></tr>
        <tr><td>/aws/apigateway/SOC-BOT-DEV-FRONTEND-ACCESS; /aws/apigateway/SOC-BOT-DEMO-FRONTEND-ACCESS</td><td>Frontend API access logs</td></tr>
        <tr><td>API-Gateway-Execution-Logs_*/dev; API-Gateway-Execution-Logs_*/demo</td><td>AWS-fixed execution-log naming with generated API ID</td></tr>
      </tbody></table>
      <p>These policies permit group/stream creation, stream discovery and event write/read/filter operations within those log groups. Initialization uses the same six actions only under /aws/apigateway/welcome: logs:CreateLogGroup, CreateLogStream, DescribeLogStreams, PutLogEvents, GetLogEvents and FilterLogEvents. That separate permission does not widen the application destinations.</p>
      <p>Create one CfnAccount (AWS::ApiGateway::Account) with cloudWatchRoleArn referencing the shared role. The entry uses us-east-1, so this is one shared Regional configuration, not one per application stack. Tag the role Project=SOC_BOT and ManagedBy=CDK; no single environment owns it.</p>
      <p>Both role and account resource use RETAIN. Removing an Account resource does not reset API Gateway's Regional setting. This method does not set log-event retention or create the application log groups; their owning constructs control those settings. It defines ApiGatewayLoggingRoleArn and returns undefined (void).</p>
    </Member>
  </div>;
}

/** Explains returned statement definitions and their actual attachment consumers. */
export function FoundationPoliciesReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>Every selected exported builder below returns PolicyStatement[]. A call builds definitions; it does not attach policies, assume a role or grant effective access. CicdFoundationStack composes them into deployment inline policies, execution managed policies or runtime boundary policies. Its shared logging role is a different consumer again.</p>
    <Member id="environment-resources" name="Shared input: EnvironmentResources" access="exported interface" signature="environment; prefix; databasePrefix; dataBucketName; frontendBucketName; executionRoleArn">
      <Code label="Complete six-field defining interface" text={"interface EnvironmentResources {\n  readonly environment: DeploymentEnvironment;\n  readonly prefix: string;\n  readonly databasePrefix: string;\n  readonly dataBucketName: string;\n  readonly frontendBucketName: string;\n  readonly executionRoleArn: string;\n}"}/>
      <Json label="Complete resolved illustrative dev value, not a live account or captured helper output" value={{environment:'dev',prefix:'SOC-BOT-DEV',databasePrefix:'soc_bot_dev',dataBucketName:'soc-bot-dev-data-111122223333-us-east-1',frontendBucketName:'soc-bot-dev-frontend-111122223333-us-east-1',executionRoleArn:'arn:aws:iam::111122223333:role/SOC_BOT_DEV_CFN_EXEC'}}/>
      <p>DeploymentEnvironment is dev | demo. The input represents deterministic naming, not validation of arbitrary caller-supplied strings. The foundation supplies it from its environment naming contract. Actual source uses Aws.PARTITION, Aws.ACCOUNT_ID and Aws.REGION tokens; the invented account above is only a resolved example, not a committed configuration or literal token value.</p>
      <p>Shared ownership values are Project=SOC_BOT, Environment=the selected environment, ManagedBy=CDK. Each statement chooses its own resource/condition combination. RuntimeClass is application | query | glue. No helper outside the selected builders gets its own reference here.</p>
    </Member>
    <h2 id="deployment-authority">Deployment authority</h2>
    <Member id="deployment-statements" name="deploymentStatements" access="exported" signature="(resources: EnvironmentResources): PolicyStatement[]">
      <p><strong>Consumer:</strong> SOC_BOT_{'<ENV>'}_DEPLOY_INLINE on the GitHub deployment role. It defines CloudFormation create/update/change-set/rollback/inspection authority only for stack/SOC-BOT-{'<ENV>'}-*/* in the current account/Region. Dev includes DeleteStack; demo does not.</p>
      <p>iam:PassRole targets only resources.executionRoleArn and requires iam:PassedToService=cloudformation.amazonaws.com. It grants no sts:AssumeRole to the administrator bootstrap deployment role and no ECR publishing. The foundation stack name does not match these application stack patterns.</p>
      <table><thead><tr><th>Other returned authority</th><th>Scope</th></tr></thead><tbody>
        <tr><td>Read bootstrap version</td><td>Exact SSM parameter /cdk-bootstrap/hnb659fds/version</td></tr>
        <tr><td>Publish file assets</td><td>Exact cdk-hnb659fds-assets-{'<account>'}-{'<region>'} bucket; GetBucketLocation/ListBucket on bucket, AbortMultipartUpload/GetObject/PutObject on its objects</td></tr>
        <tr><td>Publish Glue files</td><td>Exact environment Glue-file bucket; bucket location/list, object publish only under glue/*</td></tr>
        <tr><td>Publish frontend</td><td>Exact resources.frontendBucketName; bucket location/list and object DeleteObject/GetObject/PutObject</td></tr>
        <tr><td>Invalidate CloudFront</td><td>Account distribution/* ARN with strict resource tags Project=SOC_BOT and matching Environment; this statement does not require ManagedBy</td></tr>
      </tbody></table>
      <p>These are publishing/deployment permissions, not the investigated-data access granted to tools. No general IAM role/policy administration is returned by this builder.</p>
    </Member>
    <h2 id="provisioning-permissions">Provisioning permissions</h2>
    <p>These six builders feed five CloudFormation execution policies through the documented composition, not the model's runtime identity. Prefix scoping, strict tags, request tags, tag-optional exceptions and unconditioned reads are different controls.</p>
    <Member id="data-and-analytics-statements" name="dataAndAnalyticsStatements" access="exported" signature="(resources: EnvironmentResources): PolicyStatement[]">
      <p><strong>Consumer:</strong> CFN_DATA_ANALYTICS, together with frontendWafStatements. Bucket lifecycle/configuration and object management use soc-bot-{'<environment>'}-* names, including DeleteBucketPolicy. An explicit deny protects the exact administrator-managed Glue-file bucket and its objects against the listed create/delete/configuration/tagging and object write/delete actions, overriding broader matching S3 allows.</p>
      <p>Glue catalog/database/table/job/trigger management uses the catalog ARN, database/{'<databasePrefix>'}*, table/{'<databasePrefix>'}*/* and SOC-BOT-{'<ENV>'}-* job/trigger namespaces. A separate dev-only DeleteDatabase statement authorizes userDefinedFunction/{'<databasePrefix>'}*/* for teardown; demo receives no UDF grant. Athena workgroup lifecycle is limited to workgroup/SOC-BOT-{'<ENV>'}-*.</p>
      <p>The Lake Formation service-linked role ARN is exact: role/aws-service-role/lakeformation.amazonaws.com/AWSServiceRoleForLakeFormationDataAccess in this account. Despite its read-oriented statement name, the action list is iam:GetRole, iam:GetRolePolicy <strong>and iam:PutRolePolicy</strong>, supporting location registration's inline-policy handling. No wildcard role resource is used here.</p>
      <table><caption>Accepted Lake Formation administration exception, both environments</caption><thead><tr><th>Actions on Resource '*'</th><th>Authority limit</th></tr></thead><tbody>
        <tr><td>RegisterResource, DeregisterResource, GrantPermissions, RevokePermissions, ListPermissions (all lakeformation:)</td><td>Account-wide authority for this exact action set; no PutDataLakeSettings, LF-tag/data-cell administration or lakeformation:* grant</td></tr>
      </tbody></table>
      <p>The IAM statements do not restrict those five APIs to an environment location/table/principal, nor establish the caller's separate Lake Formation grant authority. Application CDK/configuration enforces intended objects. The accepted account assumption excludes unrelated Lake Formation workloads; a separately validated provider remains a future hardening path if that changes.</p>
    </Member>
    <Member id="ai-application-statements" name="aiApplicationStatements" access="exported" signature="(resources: EnvironmentResources): PolicyStatement[]">
      <p><strong>Consumer:</strong> CFN_AI_APPLICATION. Returns lifecycle permissions for Lambda functions, DynamoDB tables and EventBridge rules under SOC-BOT-{'<ENV>'}-*, plus GetObject on the exact bootstrap asset bucket's objects. These provisioning actions do not grant a runtime role every function/table permission.</p>
      <p>Its internal Cognito statements authorize account/Region userpool/* lifecycle only with strict existing ownership tags. User-pool creation uses Resource '*' with required ownership request tags, the requested Region, and an exact tag-key allowlist. TagResource uses mandatory request ownership values and that allowlist; three separate explicit denies block retagging whenever an existing Project, Environment or ManagedBy value is present and mismatched.</p>
      <p>Absent ownership tags do not trigger those mismatch denies, preserving tag-on-create; an existing untagged pool can still be claimed. This is not complete creator-based isolation. UntagResource permits only the three exact CloudFormation system keys, requires the existing ownership tags and a present tag-key list, and denies requests including protected ownership keys, even mixed with removable keys.</p>
      <Code language="text" label="Exact additional Cognito tag keys, not an aws:* wildcard" text={'aws:cloudformation:stack-id\naws:cloudformation:stack-name\naws:cloudformation:logical-id'}/>
      <p>Dev also receives domain and identity-provider lifecycle for tagged pools, plus DescribeUserPoolDomain on '*' constrained by aws:RequestedRegion. Demo gets neither that wildcard domain lookup nor dev domain/provider lifecycle. Cognito restrictions belong to this builder's explanation, not another authored helper page.</p>
    </Member>
    <Member id="frontend-api-statements" name="frontendApiStatements" access="exported" signature="(resources: EnvironmentResources): PolicyStatement[]">
      <p><strong>Consumer:</strong> CFN_FRONTEND_API. API Gateway creation targets /restapis with all three required ownership request tags; /restapis/* management uses strict resource ownership tags; /tags/* PUT uses request tags. CloudFront CreateDistribution and its TagResource authorization use '*' with required request tags; existing distribution reads/updates/deletes use account distribution/* with strict resource tags.</p>
      <p>For these generic API/CloudFront request-tag statements, only Project, Environment and ManagedBy keys are allowed. No broad protected-tag removal permission is added. Origin Access Control create/read/update/delete remains a separate Resource '*' exception without equivalent tag conditions; do not describe it as strict-tag scoped.</p>
      <p>Dev additionally retains source-defined Regional chat IPSet/WebACL permissions on exact SOC-BOT-DEV-CHAT-CLIENTS and SOC-BOT-DEV-CHAT-ALLOWLIST names. Create/tag requests allow the ownership keys plus the three exact CloudFormation system keys; tagged mutations also authorize referenced IPSets. GetIPSet/GetWebACL/ListTagsForResource reads on these names have no resource-tag conditions, allowing absence checks after deletion.</p>
      <p>Association lookup GetWebACLForResource and dependent GetWebACL use account/Region regional/webacl/*/* without tags. SetDevChatStageWebAcl permits only apigateway:SetWebACL on /restapis/*/stages/dev with StringEqualsIfExists ownership checks: absent tags pass, present mismatches fail. This is an approved dev exception, not a rule for all API mutations. Demo receives none of these dev Regional WAF statements. Permission presence does not mean a legacy chat WAF is still instantiated.</p>
    </Member>
    <Member id="frontend-waf-statements" name="frontendWafStatements" access="exported" signature="(resources: EnvironmentResources): PolicyStatement[]">
      <p><strong>Consumer:</strong> CFN_DATA_ANALYTICS, not CFN_FRONTEND_API. Demo returns an empty PolicyStatement[] immediately. Dev scopes global CloudFront WAF resources to us-east-1 and the exact names SOC-BOT-DEV-FRONTEND-CLIENTS and SOC-BOT-DEV-FRONTEND-ALLOWLIST, with generated-ID wildcards.</p>
      <p>CreateIPSet/CreateWebACL and TagResource require the three ownership request tags and allow only those keys plus the exact CloudFormation system keys. Existing IPSet/WebACL mutation requires strict resource ownership tags; CreateWebACL against an existing IPSet and UpdateWebACL against referenced IPSets are included. GetIPSet/GetWebACL/ListTagsForResource are name-scoped reads without tag conditions. No general WAF mutation wildcard is introduced.</p>
    </Member>
    <Member id="frontend-origin-secret-statements" name="frontendOriginSecretStatements" access="exported" signature="(resources: EnvironmentResources): PolicyStatement[]">
      <p><strong>Consumer:</strong> CFN_OBSERVABILITY, combined with observabilityStatements. Secret ARNs use the exact environment FRONTEND-ORIGIN-TOKEN name and six generated suffix characters (??????); dev adds only SOC-BOT-DEV-GOOGLE-OAUTH with the same suffix constraint.</p>
      <p>CreateSecret/TagResource require ownership request values and only ownership/system tag keys. DescribeSecret/GetSecretValue are exact-ARN reads without resource-tag conditions. PutSecretValue/UpdateSecret and dev-only DeleteSecret require strict resource ownership tags. Demo receives no secret deletion and no Google secret access.</p>
      <p>UntagResource allows only present CloudFormation system keys with existing ownership tags; a separate explicit deny rejects removal of any protected ownership key. GetRandomPassword is the distinct Resource '*' operation constrained by aws:RequestedRegion. These execution-role reads support CloudFormation configuration/dynamic references; GitHub deployment roles do not inherit them, and runtime secret grants remain separately scoped.</p>
    </Member>
    <Member id="observability-statements" name="observabilityStatements" access="exported" signature="(resources: EnvironmentResources): PolicyStatement[]">
      <p><strong>Consumer:</strong> CFN_OBSERVABILITY, alongside frontendOriginSecretStatements. Environment-named log groups (log-group:*SOC-BOT-{'<ENV>'}-*) have lifecycle/retention/tag permissions without ownership-tag conditions. Environment-prefixed alarms and budgets likewise use their name-scoped ARNs, not a universal strict-tag condition.</p>
      <p>API-Gateway-Execution-Logs_*/{'<environment>'} creation/tagging requires ownership request tags and the exact ownership/system tag-key allowlist. Existing retention/tag inspection uses strict resource ownership tags. Demo DeleteLogGroup for that execution-log pattern is strict-tag scoped; dev has a separate DeleteDevApiExecutionLogs allow using StringEqualsIfExists, permitting absent tags but rejecting present mismatches.</p>
      <p>DescribeLogGroups alone uses Resource '*'. Budget actions are ModifyBudget/ViewBudget plus ListTagsForResource/TagResource/UntagResource on budget/SOC-BOT-{'<ENV>'}-*, not Budget Actions administration. These are provisioning definitions; deleting a stack is separately constrained by deployment authority and resource retention.</p>
    </Member>
    <h2 id="runtime-role-management">Runtime role management</h2>
    <Member id="runtime-iam-statements" name="runtimeIamStatements" access="exported" signature="(resources: EnvironmentResources): PolicyStatement[]">
      <p><strong>Consumer:</strong> CFN_RUNTIME_IAM on the matching execution role. Each class has its own role namespace and one permitted boundary mapping; access-class tags are inventory metadata, not principal-tag-selected authorization.</p>
      <table><thead><tr><th>Role namespace after SOC_BOT_{'<ENV>'}_</th><th>Boundary policy after SOC_BOT_{'<ENV>'}_</th><th>SOCBOTAccessClass</th></tr></thead><tbody>
        <tr><td>RUNTIME_APPLICATION_*</td><td>BOUNDARY_APPLICATION</td><td>application</td></tr>
        <tr><td>RUNTIME_QUERY_*</td><td>BOUNDARY_QUERY</td><td>query</td></tr>
        <tr><td>RUNTIME_GLUE_*</td><td>BOUNDARY_GLUE</td><td>glue</td></tr>
      </tbody></table>
      <p>CreateRole requires its class boundary ARN, complete ownership/access-class request tags and only those four tag keys. PutRolePermissionsBoundary instead requires matching existing ownership/access-class resource tags and the matching boundary ARN. An application namespace cannot receive a query/Glue boundary through those allows.</p>
      <p>TagRole explicit denies protect each already-present ownership/access-class tag on the environment's SOC_BOT roles: it must be resent unchanged. UntagRole denies any request containing a protected key. General lifecycle/read/inline-policy/trust-update operations remain restricted to the three runtime-role ARN namespaces.</p>
      <p>Managed-policy lifecycle is only policy/SOC_BOT_{'<ENV>'}_RUNTIME_POLICY_*. CreatePolicy requires ownership request tags with only those keys. AttachRolePolicy/DetachRolePolicy authorize against runtime <strong>role</strong> ARNs and require ArnLike iam:PolicyARN matching that runtime-policy namespace, excluding AWS-managed and cross-environment policies.</p>
      <p>A separate explicit deny protects policy/SOC_BOT_{'<ENV>'}_BOUNDARY_* against CreatePolicyVersion, DeletePolicy, DeletePolicyVersion, SetDefaultPolicyVersion, TagPolicy and UntagPolicy. Runtime policy and boundary namespaces do not overlap.</p>
      <p>PassRole targets only those runtime roles and only lambda.amazonaws.com, glue.amazonaws.com or apigateway.amazonaws.com. DeleteRolePermissionsBoundary is deliberately still allowed on those same namespaces for automatic rollback/deletion. The deployment path is therefore trusted to remove a ceiling; boundary enforcement is not an immutable defense against that path. Inline policies remain allowed; during normal operation the attached class boundary limits their grants.</p>
    </Member>
    <h2 id="runtime-permission-ceilings">Runtime permission ceilings</h2>
    <Member id="runtime-boundary-statements" name="runtimeBoundaryStatements" access="exported" signature="(resources: EnvironmentResources, runtimeClass: RuntimeClass): PolicyStatement[]">
      <p><strong>Consumer:</strong> the foundation creates SOC_BOT_{'<ENV>'}_BOUNDARY_APPLICATION, _QUERY and _GLUE managed policies; application constructs attach the matching policy as permissionsBoundary. A boundary limits identity grants; it does not itself grant its listed actions. No aws:PrincipalTag/SOCBOTAccessClass condition selects authority.</p>
      <p><strong>Common:</strong> CreateLogStream/PutLogEvents on log-group:*SOC-BOT-{'<ENV>'}-*:*; PutMetricData on '*' only for cloudwatch:namespace=SOC_BOT/{'<environment>'}; and the explicit evaluation object-prefix deny described below.</p>
      <table><caption>Class-specific maximums, not each role's effective grants</caption><thead><tr><th>Class</th><th>Ceiling</th><th>Important separation</th></tr></thead><tbody>
        <tr><td>application</td><td>Item/batch/query state operations on environment-prefixed DynamoDB tables; ConditionCheckItem on exact CHAT-HISTORY/AUTH-SESSIONS; approved Bedrock profile/model; invocation of environment-prefixed Lambda functions; playbooks/* reads; origin-secret read; tagged Cognito admin authentication/user lookup</td><td>No Athena or security-log S3-prefix reads. Dev additionally allows AWSCURRENT Google credential reads and AdminLinkProviderForUser on owned dev pools. Individual roles have narrower identity grants.</td></tr>
        <tr><td>query</td><td>Start/Get/Stop Athena queries on environment-prefixed workgroups; read Glue catalog metadata; GetDataAccess on '*'; exact data-bucket location; prefix-limited Athena-result list/get/put/abort</td><td>The ceiling workgroup prefix is broader than the consuming query construct's exact workgroup grant. No direct raw/normalized/quarantine object reads; normalized evidence uses Lake Formation table permissions.</td></tr>
        <tr><td>glue</td><td>Glue catalog partition/table updates and reads; glue/* code reads from the environment Glue-file bucket; exact data-bucket location; raw/normalized/quarantine prefix listing; raw/* GetObject; normalized/* and quarantine/* GetObject/PutObject/DeleteObject</td><td>No source overwrite/delete grant on raw/*. The consuming Glue construct further scopes identity grants to its four source subprefixes; this ceiling is broader.</td></tr>
      </tbody></table>
      <p>The application Bedrock configuration is us.anthropic.claude-sonnet-4-6 in source Region us-east-1, with foundation model anthropic.claude-sonnet-4-6. The account-scoped inference-profile ARN permits InvokeModel/InvokeModelWithResponseStream and GetInferenceProfile. The model ARN has a Region wildcard and no account component, with invocation conditioned on bedrock:InferenceProfileArn equal to that exact profile. This describes source configuration, not current provider availability or a fresh security certification.</p>
      <p>Query ListBucket allows only s3:prefix athena-results or athena-results/*. Glue ListBucket allows only raw/raw/*, normalized/normalized/* and quarantine/quarantine/*. Neither is an unrestricted root listing. GetBucketLocation separately targets the exact data bucket. The application class has no ListBucket allow here.</p>
      <p>Every class explicitly denies s3:* on the data bucket's evaluation object key and evaluation/* objects. This is an <strong>object-resource deny</strong>, not an explicit deny on the bucket ARN for ListBucket. The shown query/Glue list allows exclude the evaluation prefix; do not conflate that with a universal bucket-list deny. A ceiling or accepted wildcard does not prove the complete effective permissions of every deployed identity.</p>
    </Member>
    <h2 id="api-logging">API logging</h2>
    <Member id="api-gateway-logging-statements" name="apiGatewayLoggingStatements" access="exported" signature="(environment: DeploymentEnvironment): PolicyStatement[]">
      <p><strong>Consumer:</strong> shared API Gateway service role's SOC_BOT_DEV_API_GATEWAY_LOGGING and SOC_BOT_DEMO_API_GATEWAY_LOGGING inline policies. Unlike the other builders, this input is the environment string, not EnvironmentResources.</p>
      <p>Returns one statement with logs:CreateLogGroup, CreateLogStream, DescribeLogStreams, PutLogEvents, GetLogEvents and FilterLogEvents. Resources are the environment CHAT-ACCESS, FRONTEND-ACCESS and API-Gateway-Execution-Logs_*/{'<environment>'} log-group ARNs, each qualified with :*. No tag condition is added to this service-role statement.</p>
      <p>The constructor's logging method separately supplies wildcard DescribeLogGroups discovery and narrowly scoped /aws/apigateway/welcome initialization. They are not hidden outputs of this builder. Environment changes only the named destinations/stage; the action set is the same.</p>
    </Member>
  </div>;
}

/** Compact DataStack composition with supporting configuration kept in its owning context. */
export function DataStackReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useMemberTargets(root);
  return <div ref={root} className={styles.root}>
    <p>DataStack extends Stack and owns the environment data bucket, shared normalization/catalog, query workgroup and normalized-location registration. It defines resources; it neither runs ETL nor submits SQL.</p>
    <Code language="text" label="Resource composition and reference handoffs, not deployment evidence" text={'DataStack\n└─ protected data bucket\n   ├─ ApplicationGlue → database + four tables\n   ├─ ApplicationAthena → workgroup + athena-results/ output\n   └─ LakeFormationLocation → normalized/ registration\n\nDatabase AND every table → explicit prerequisite for location registration\nBucket / database / tables / workgroup → entry point → AiStackProps'}/>
    <ul className={styles.directory}><li><a href="#data-constructor">Constructor</a></li><li><a href="#data-bucket">Bucket</a></li><li><a href="#data-resources">Exposed references</a></li><li><a href="#data-athena">Athena</a></li><li><a href="#data-location">Lake Formation</a></li></ul>
    <Member id="data-constructor" name="DataStack / constructor" access="public" signature="constructor(scope: Construct, id: string, props: DataStackProps)">
      <Code label="Complete project-specific Props declaration; inherited StackProps are not expanded" text={'interface DataStackProps extends StackProps {\n  readonly deploymentEnvironment: DeploymentEnvironment;\n}'}/>
      <p>scope and id identify the construct in its parent. The one project-specific input is deploymentEnvironment: dev | demo. StackProps separately supplies env, stackName, synthesizer, description and other CDK settings. The entry creates devDataStack / SOC-BOT-DEV-DATA and demoDataStack / SOC-BOT-DEMO-DATA in us-east-1.</p>
      <ol><li>Create the data bucket with environment retention and result-prefix lifecycle.</li><li>Construct ApplicationGlue, ApplicationAthena and LakeFormationLocation around that bucket.</li><li>Make location registration depend on the Glue database and all four tables.</li><li>Expose four TypeScript references and add Project=SOC_BOT, Environment=the selected environment, ManagedBy=CDK stack-level tags.</li></ol>
      <p>Calling the constructor creates local CDK definitions, not deployed resources. The bucket's access-log validation acknowledgement records the accepted scope decision; it grants no permissions and does not enable S3 access logging.</p>
      <Member id="data-bucket" name="Bucket protection and lifecycle" access="constructor responsibility" signature="Bucket → dataBucketName(deploymentEnvironment)">
        <p>The shared naming contract is soc-bot-{'<environment>'}-data-{'<account>'}-{'<region>'}. Actual account/Region values are CDK tokens until resolved; the entry supplies its target environment. This is separate from foundation's Glue-file asset bucket.</p>
        <table><thead><tr><th>Setting</th><th>Source configuration / limit</th></tr></thead><tbody>
          <tr><td>Public access</td><td>BlockPublicAccess.BLOCK_ALL</td></tr>
          <tr><td>Encryption / transport</td><td>BucketEncryption.S3_MANAGED; enforceSSL true</td></tr>
          <tr><td>Versioning</td><td>Disabled (versioned false)</td></tr>
          <tr><td>Lifecycle</td><td>Enabled ExpireAthenaResultsAfterSevenDays; only prefix athena-results/; expiration seven days; no storage-class transitions</td></tr>
          <tr><td>Dev removal</td><td>DESTROY; no autoDeleteObjects. A populated bucket must be deliberately emptied before deletion can succeed.</td></tr>
          <tr><td>Demo removal</td><td>RETAIN; bucket remains on stack deletion, not a backup guarantee</td></tr>
        </tbody></table>
        <p>Lifecycle expiration permanently deletes eligible result objects; it does not expire raw/, normalized/, quarantine/, playbooks/ or evaluation/ data. It is not a precise per-object seven-day timer, a query deadline or a cost ceiling. Demo retention does not disable this prefix lifecycle.</p>
      </Member>
      <Member id="data-resources" name="Composition and exposed resources" access="public readonly properties" signature="dataBucket: Bucket; database: CfnDatabase; tables: CfnTable[]; workgroup: CfnWorkGroup">
        <table><thead><tr><th>Exposed reference</th><th>Producer and consumer</th></tr></thead><tbody>
          <tr><td>dataBucket</td><td>The bucket created here; consumed by each child and entry-point AiStackProps.dataBucket</td></tr>
          <tr><td>database</td><td>ApplicationGlue.database, named soc_bot_dev_security or soc_bot_demo_security; passed as AiStackProps.database</td></tr>
          <tr><td>tables</td><td>ApplicationGlue.tables: application_events, waf_events, vpc_flow_events, cloudtrail_events; passed as AiStackProps.tables</td></tr>
          <tr><td>workgroup</td><td>ApplicationAthena.workgroup; passed as AiStackProps.workgroup</td></tr>
        </tbody></table>
        <p>These are TypeScript/CDK object references, not four CfnOutputs; DataStack does not define CfnOutput for them. Cross-stack consumers can cause CDK-generated exports/imports, which are distinct from explicit output declarations.</p>
        <p>ApplicationGlue owns the one shared on-demand job and source-specific normalized catalog tables around this bucket. Its detailed asset/job/catalog reference is now available separately; it remains supporting context on this DataStack page.</p>
      </Member>
      <Member id="data-athena" name="Supporting Athena configuration" access="ApplicationAthena composition context" signature="{ deploymentEnvironment, dataBucket } → workgroup: CfnWorkGroup">
        <p>Create enabled SOC-BOT-DEV-QUERY or SOC-BOT-DEMO-QUERY. enforceWorkGroupConfiguration is true; outputLocation is s3://{'<dataBucket.bucketName>'}/athena-results/, encryptionOption SSE_S3 and publishCloudWatchMetricsEnabled true.</p>
        <p>bytesScannedCutoffPerQuery is 128 × 1024 × 1024 = 134,217,728 bytes (128 MiB). This scan guardrail is not a cap on rows, serialized evidence, model context, all queries' combined costs or total project spending. No query is submitted by this construct.</p>
        <p>recursiveDeleteOption is true only in dev, with workgroup removal DESTROY for dev and RETAIN for demo. Workgroup recursive deletion is not permission to empty S3: result expiration remains the bucket's separate seven-day prefix rule.</p>
      </Member>
      <Member id="data-location" name="Supporting Lake Formation registration" access="LakeFormationLocation composition context" signature="{ dataBucket } → location: CfnResource">
        <p>Register only dataBucket.arnForObjects('normalized/'), with useServiceLinkedRole true and hybridAccessEnabled false. The existing AWSServiceRoleForLakeFormationDataAccess is a prerequisite. No raw/, quarantine/, evaluation/, playbooks/ or athena-results/ location is registered here.</p>
        <p>DataStack explicitly adds the Glue database and every table as resource dependencies of this location. The database/tables are therefore created before normalized/ is registered, even though constructing objects earlier in TypeScript would not alone enforce that CloudFormation order. ApplicationGlue also orders each table after its database.</p>
        <p>Registration is not a SELECT/DESCRIBE grant to the query principal. AI separately owns the query-role database/table grants. Location deletion deregisters the prefix; retaining a demo bucket/workgroup does not imply every other Data resource is retained. Consumer stacks must be handled before producer teardown.</p>
        <p>No Data-to-foundation resource dependency is added here. The entry's named Glue asset-bucket synthesizer is an operational prerequisite, not a foundation reference. AI/Frontend explicitly depend on foundation; separate Data-to-AI cross-stack references carry this stack's exposed resources.</p>
      </Member>
    </Member>
  </div>;
}
