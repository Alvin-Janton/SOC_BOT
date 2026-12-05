import type {ComponentId} from './components';

export const AUTH_REVIEW = {date: '2026-12-03', checkout: 'fe67a32a0605c5591dff334b4ce8339f4e525295',
  citation: 'aebde9509cc65dacce1dbf486d07347b1ebd4acf'} as const;
export const authSource = (path: string): string => `https://github.com/Alvin-Janton/SOC_BOT/blob/${AUTH_REVIEW.citation}/${path}`;
export const sources = {
  browser: 'frontend/src/api/auth.ts', httpClient: 'frontend/src/api/http.ts', sessionHook: 'frontend/src/auth/useSession.ts',
  action: 'frontend/src/auth/useAuthAction.ts', scope: 'frontend/src/auth/accountScope.ts', listClient: 'frontend/src/api/conversations.ts',
  loginPage: 'frontend/src/pages/LoginPage.tsx', handler: 'infra/lambdas/frontend/auth/handler.ts',
  http: 'infra/lambdas/frontend/auth/http.ts', contracts: 'infra/lambdas/frontend/auth/contracts.ts',
  login: 'infra/lambdas/frontend/auth/login.ts', bff: 'infra/lambdas/frontend/auth/bff.ts',
  cognito: 'infra/lambdas/frontend/auth/cognito.ts', sessions: 'infra/lambdas/frontend/auth/sessions.ts',
  users: 'infra/lambdas/frontend/auth/user-state.ts', cookies: 'infra/lambdas/frontend/auth/cookies.ts',
  config: 'infra/lambdas/frontend/auth/config.ts', errors: 'infra/lambdas/frontend/auth/errors.ts',
  authorizer: 'infra/lambdas/frontend/origin-authorizer/handler.ts', guard: 'infra/lambdas/frontend/shared/origin-guard.ts',
  browserRules: 'infra/lambdas/frontend/shared/browser-request.ts', expected: 'infra/lambdas/frontend/shared/expected-user.ts',
  routes: 'infra/lambdas/frontend/shared/origin-routes.ts', history: 'infra/lambdas/frontend/conversation-history/handler.ts',
  historyContract: 'infra/lambdas/frontend/conversation-history/contracts.ts', index: 'infra/lambdas/frontend/conversation-history/index-read.ts',
  cursor: 'infra/lambdas/frontend/conversation-history/cursor.ts', hosting: 'infra/lib/stacks/frontend/frontend-hosting.ts',
  api: 'infra/lib/stacks/frontend/frontend-api.ts', originAccess: 'infra/lib/stacks/frontend/frontend-origin-access.ts',
  authConstruct: 'infra/lib/stacks/frontend/frontend-auth.ts', storage: 'infra/lib/stacks/frontend/auth-storage.ts',
  identity: 'infra/lib/stacks/frontend/frontend-identity.ts', historyConstruct: 'infra/lib/stacks/frontend/conversation-history.ts',
} as const;
export type SourceId = keyof typeof sources;
export type PhaseId = 'a' | 'b' | 'c' | 'd';
export const phases: readonly {id: PhaseId; title: string; summary: string}[] = [
  {id: 'a', title: 'Password proof', summary: 'Origin-only admission, canonical lookup and pre-password version snapshot, then request-local ID-token proof.'},
  {id: 'b', title: 'Session and restoration', summary: 'Conditional fixed-expiry session commit, cookie-only bearer delivery, then read-only /me restoration.'},
  {id: 'c', title: 'Protected conversation list', summary: 'Strong session admission, trusted owner context and one eventually consistent GSI page.'},
  {id: 'd', title: 'Sign-out and rejection', summary: 'Delete this session, confirm empty 204, then reject a protected request before history access.'},
];

/** One predetermined fictional timeline; no credentials, configuration or traffic are read. */
export const scenario = {
  account: '000000000000', region: 'us-east-1', environment: 'dev', apiId: 'docapi1234',
  origin: 'https://dexample.cloudfront.net', pool: 'us-east-1_DocOnly123', client: 'DocOnlyClient1234567890',
  authTable: 'SOC-BOT-DEV-AUTH-SESSIONS', chatTable: 'SOC-BOT-DEV-CHAT-HISTORY',
  email: 'analyst@example.invalid', password: 'DocumentationOnlyPassword!000',
  sub: '11111111-2222-4333-8444-555555555555', username: '22222222-3333-4444-8555-666666666666', version: 7,
  conversation: 'doc-conversation-001', login: 1796299200, providerExpiry: 1796302800, expires: 1796342400,
  me: 1796299500, list: 1796299560, logout: 1796299800, after: 1796299860,
  token: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
  hash: '0f007385b6f9d4b7eeb2748605afe1a984a0a3bfa3f014d09e2a784ce9e5cd1a',
  originProof: 'DocumentationOnlyOriginProof000000000000000000000000000000000000',
  secretArn: 'arn:aws:secretsmanager:us-east-1:000000000000:secret:SOC-BOT-DEV-FRONTEND-ORIGIN-TOKEN-AbCd12',
  transactionId: '33333333-4444-4555-8666-777777777777',
} as const;
const c = scenario;
const iso = (seconds: number): string => new Date(seconds * 1000).toISOString();
const methodArn = (method: string, path: string): string => `arn:aws:execute-api:${c.region}:${c.account}:${c.apiId}/dev/${method}${path}`;
const cookieHeader = `__Host-soc_bot_session=${c.token}`;
const sessionKey = `SESSION#${c.hash}`;
const authConfig = {userPoolId: c.pool, clientId: c.client, sessionTableName: c.authTable, sessionLifetimeSeconds: 43200, sameSite: 'Lax'};
const httpConfig = {auth: authConfig, account: c.account, apiId: c.apiId, stage: 'dev', browserOrigin: c.origin};
const userState = {PK: `USER#${c.sub}`, entity_type: 'USER_AUTH_STATE', sub: c.sub, session_version: c.version, disabled: false};
const sessionRecord = {PK: sessionKey, entity_type: 'AUTH_SESSION', sub: c.sub, session_version: c.version, created_at: c.login, expires_at: c.expires};
const authSession = {sub: c.sub, expiresAt: c.expires};
const publicSession = {userId: c.sub, expiresAt: iso(c.expires)};
const proof = {sub: c.sub, expiresAt: c.expires, sessionKey, sessionVersion: c.version, createdAt: c.login};
const setCookie = `${cookieHeader}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=43200; Expires=Fri, 04 Dec 2026 00:00:00 GMT`;
const deletionCookie = '__Host-soc_bot_session=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT';
const projectedConversation = {PK: `CONV#${c.conversation}`, SK: 'META', GSI1PK: `USER#${c.sub}`,
  GSI1SK: `CONV#2026-12-03T11:30:00.000Z#${c.conversation}`, conversation_id: c.conversation,
  title: 'Documentation conversation', created_at: '2026-12-03T11:00:00.000Z', updated_at: '2026-12-03T11:30:00.000Z'};
const publicConversation = {conversationId: c.conversation, title: projectedConversation.title,
  createdAt: projectedConversation.created_at, updatedAt: projectedConversation.updated_at};
const page = {conversations: [publicConversation], nextCursor: null};
const json = (value: unknown): string => JSON.stringify(value, null, 2);
const compact = (value: unknown): string => JSON.stringify(value);
const requestId = (ordinal: number): string => `44444444-5555-4666-8777-${String(ordinal).padStart(12, '0')}`;

/** Authored wire/domain examples, not a universal inventory of AWS/browser-added fields. */
function headers(method: string, hasCookie: boolean, bound = false): Record<string, string> {
  const result: Record<string, string> = {Accept: 'application/json', 'Sec-Fetch-Site': 'same-origin', 'Sec-Fetch-Mode': 'cors', 'Sec-Fetch-Dest': 'empty'};
  if (method === 'POST') {result['Content-Type'] = 'application/json'; result.Origin = c.origin;}
  if (hasCookie) result.Cookie = cookieHeader;
  if (bound) result['X-Soc-Bot-Expected-User'] = c.sub;
  return result;
}
function originPolicy(path: string, method = 'POST') {
  return {principalId: 'cloudfront-origin', policyDocument: {Version: '2012-10-17',
    Statement: [{Action: 'execute-api:Invoke', Effect: 'Allow', Resource: methodArn(method, path)}]}};
}
const protectedPolicy = {principalId: c.sub, context: {authenticationType: 'bff-session', userId: c.sub, apiId: c.apiId, stage: 'dev'},
  policyDocument: {Version: '2012-10-17', Statement: [{Action: 'execute-api:Invoke', Effect: 'Allow', Resource: methodArn('GET', '/api/conversations')}]}};
function authorizerEvent(path: string, method: string, seconds: number, ordinal: number, hasCookie: boolean, bound = false) {
  return {type: 'REQUEST', methodArn: methodArn(method, path), resource: path, path, httpMethod: method,
    headers: {...headers(method, hasCookie, bound), 'X-Soc-Bot-Origin': c.originProof}, multiValueHeaders: null,
    pathParameters: null, queryStringParameters: null, multiValueQueryStringParameters: null, stageVariables: null,
    requestContext: {accountId: c.account, apiId: c.apiId, stage: 'dev', httpMethod: method, resourcePath: path,
      requestId: requestId(ordinal), requestTimeEpoch: seconds * 1000}};
}
function integrationEvent(event: ReturnType<typeof authorizerEvent>, body: string | null, authorization: object) {
  const {type: _type, methodArn: _arn, ...rest} = event;
  return {...rest, requestContext: {...event.requestContext, authorizer: authorization}, body, isBase64Encoded: false};
}
function proxy(statusCode: number, value?: unknown, cookie?: string) {
  return {statusCode, headers: {'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
    ...(statusCode === 204 ? {} : {'Content-Type': 'application/json; charset=utf-8'}), ...(cookie ? {'Set-Cookie': cookie} : {})},
  body: statusCode === 204 ? '' : compact(value), isBase64Encoded: false};
}
function get(key: string) {return {TableName: c.authTable, Key: {PK: key}, ConsistentRead: true};}
const loginEvent = authorizerEvent('/api/auth/login', 'POST', c.login, 1, false);
const meEvent = authorizerEvent('/api/auth/me', 'GET', c.me, 2, true);
const listEvent = authorizerEvent('/api/conversations', 'GET', c.list, 3, true, true);
const logoutEvent = authorizerEvent('/api/auth/logout', 'POST', c.logout, 4, true, true);
const afterEvent = authorizerEvent('/api/conversations', 'GET', c.after, 5, false);

export interface DataView {readonly title: string; readonly boundary: string; readonly format: 'json' | 'typescript' | 'text'; readonly text: string}
const examples: Record<string, DataView> = {};
/** Keeps every displayed concrete value complete; nothing fetches, signs or verifies a credential. */
function view(id: string, title: string, boundary: string, value: unknown, format: DataView['format'] = 'json'): void {
  examples[id] = {title, boundary, format, text: format === 'json' ? json(value) : String(value)};
}
view('scenario', 'Fictional clock and identifiers', 'Documentation facts, not an application request or actual configuration.', c);
view('configuration', 'AuthHttpConfiguration', 'Complete selected dev-shaped domain configuration; optional Google configuration is absent.', httpConfig);
view('origin-configuration', 'OriginConfiguration', 'Complete authorizer domain configuration, not viewer-controlled.', {secretArn: c.secretArn,
  methodArn: methodArn('GET', '/api/health'), account: c.account, apiId: c.apiId, stage: 'dev', googleEnabled: false});
view('origin-get', 'GetSecretValueCommand input', 'Cold/expired cache substep at authorizer; not a new canonical diagram node.', {SecretId: c.secretArn, VersionStage: 'AWSCURRENT'});
view('origin-secret', 'Selected origin-secret validation input', 'Complete authored validation input for the chosen text-secret variant; nonverifying documentation value.',
  {SecretString: c.originProof, VersionStages: ['AWSCURRENT']});
view('origin-ok', 'Origin comparison result', 'Complete boolean return of the guard for this narrated matching branch.', true);
view('credentials', 'EmailCredentials / login body', 'Complete JSON body; the UI trims/lowercases email before login and the BFF validates it again. Password unchanged.', {email: c.email, password: c.password});
view('form', 'Selected form values', 'Complete documentation-owned input pair before email normalization; not an HTML form or a usable account.', {email: ' Analyst@Example.Invalid ', password: c.password});
view('login-fetch', 'Fetch configuration: login', 'Complete authored RequestInit after shared request defaults; Headers/signal are displayed as expressions, not wire JSON or executed calls.',
  `{\n  method: "POST",\n  signal: AbortSignal.timeout(30000),\n  headers: new Headers({"Accept":"application/json","Content-Type":"application/json"}),\n  body: ${JSON.stringify(compact({email: c.email, password: c.password}))},\n  credentials: "same-origin",\n  cache: "no-store",\n  redirect: "error"\n}`, 'typescript');
view('login-viewer', 'Viewer HTTP fixture: login', 'Full authored method/path/header/body fixture. Platform-added headers are not claimed; Origin is browser-generated, Cookie absent on this initial request.',
  {method: 'POST', url: c.origin + '/api/auth/login', headers: headers('POST', false), body: compact({email: c.email, password: c.password})});
view('login-authorizer', 'REQUEST-authorizer invocation fixture: login', 'Complete authored fixture for the consumed REST boundary. requestContext is deliberately the complete narrower application-context shape, not a full AWS capture.', loginEvent);
view('login-policy', 'Origin-only AuthorizerPolicy: login', 'Complete policy return. No user principal/session lookup on this route.', originPolicy('/api/auth/login'));
view('login-integration', 'REST integration fixture: login', 'Complete authored application-envelope fixture; context carries the origin-only principal. No methodArn/type on proxy integration.',
  integrationEvent(loginEvent, compact({email: c.email, password: c.password}), {principalId: 'cloudfront-origin'}));
view('parsed-login', 'AuthHttpRequest: login', 'Complete parsed selected union variant; no cookie, user hint or extra credentials fields.', {route: 'login', credentials: {email: c.email, password: c.password}});
view('lookup-command', 'AdminGetUserCommand input', 'Canonical account lookup happens before password proof; this does not validate the password.', {UserPoolId: c.pool, Username: c.email});
view('canonical', 'lookupAccount return', 'Complete narrowed domain result after enabled, CONFIRMED, no unsupported challenge/MFA, exactly one valid sub and valid username checks. Not a full AdminGetUser SDK response.', {username: c.username, sub: c.sub});
view('user-get', 'GetCommand input: USER_AUTH_STATE', 'Used once for provisioning classification, then again for the strong authentication snapshot. Main path record already exists.', get(`USER#${c.sub}`));
view('user-state', 'UserAuthState', 'Complete strict stored record. No expires_at or password/provider tokens.', userState);
view('snapshot', 'TrustedAuthenticationContext', 'Complete TypeScript representation using the existing private process-local Symbol marker. JSON cannot manufacture this capability.',
  `{\n  sub: "${c.sub}",\n  sessionVersion: ${c.version},\n  [trustedSnapshot]: true\n}`, 'typescript');
view('login-credentials', 'LoginCredentials', 'Complete canonical username/password object passed with the separate trusted snapshot.', {username: c.username, password: c.password});
view('initiate', 'InitiateAuthCommand input', 'USER_PASSWORD_AUTH checks the canonical username/password; no arbitrary auth flow or client chosen by viewer.',
  {AuthFlow: 'USER_PASSWORD_AUTH', ClientId: c.client, AuthParameters: {USERNAME: c.username, PASSWORD: c.password}});
view('jwt-header', 'Fictional ID-token header', 'Complete decoded documentation header. No real signing key exists for this kid.', {alg: 'RS256', kid: 'documentation-only-no-key'});
view('jwt-payload', 'Fictional ID-token payload', 'Complete selected claim set, no omitted values; matches narrated identity and shorter provider expiry. Not a verified payload.',
  {sub: c.sub, iss: `https://cognito-idp.us-east-1.amazonaws.com/${c.pool}`, aud: c.client, token_use: 'id', auth_time: c.login, iat: c.login, exp: c.providerExpiry});
// The complete unsigned fixture is inserted below from independently encoded static JSON segments.
const fictionalIdToken = 'eyJhbGciOiJSUzI1NiIsImtpZCI6ImRvY3VtZW50YXRpb24tb25seS1uby1rZXkifQ.eyJzdWIiOiIxMTExMTExMS0yMjIyLTQzMzMtODQ0NC01NTU1NTU1NTU1NTUiLCJpc3MiOiJodHRwczovL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tL3VzLWVhc3QtMV9Eb2NPbmx5MTIzIiwiYXVkIjoiRG9jT25seUNsaWVudDEyMzQ1Njc4OTAiLCJ0b2tlbl91c2UiOiJpZCIsImF1dGhfdGltZSI6MTc5NjI5OTIwMCwiaWF0IjoxNzk2Mjk5MjAwLCJleHAiOjE3OTYzMDI4MDB9.ZG9jdW1lbnRhdGlvbi1vbmx5LW5vdC1hLXNpZ25hdHVyZQ';
view('jwt-string', 'Complete intentionally non-verifying ID-token string', 'All three base64url segments are present. Signature decodes to documentation-only-not-a-signature; production verification would reject it. This narrative does not execute verification.', fictionalIdToken, 'text');
view('jwt-signature', 'Fictional signature bytes as text', 'Complete decoded third segment, not an RSA signature or private key.', 'documentation-only-not-a-signature', 'text');
view('initiate-result', 'Selected InitiateAuth response payload', 'Full authored SDK payload for the chosen optional-field variant; no challenge, Session, access token or refresh token is supplied. SDK transport metadata is outside this named payload.',
  {AuthenticationResult: {IdToken: fictionalIdToken, ExpiresIn: 3600, TokenType: 'Bearer'}});
view('verifier', 'CognitoJwtVerifier configuration', 'Complete ID-token verifier configuration; JWKS fetch/cache belongs inside the BFF, not a Cognito VerifyToken command.', {userPoolId: c.pool, clientId: c.client, tokenUse: 'id'});
view('identity', 'VerifiedCognitoIdentity', 'Complete narrowed return on the real source success branch. Fictional JWT above is not capable of producing this return through actual verification.', {sub: c.sub, tokenExpiresAt: c.providerExpiry});
view('mint', 'Mint/hash transformation facts', 'Documentation facts: production randomBytes(32); fixture is 32 zero bytes. SHA-256 hashes UTF-8 token characters, not decoded random bytes.',
  {randomByteCount: 32, fixtureByteValue: 0, base64urlToken: c.token, characterCount: 43, sha256Utf8Token: c.hash, storageKey: sessionKey});
view('transaction', 'TransactWriteCommand input', 'Complete command input, including both conditions and nested expression maps. Same command/client request token reused by SDK retries.',
  {ClientRequestToken: c.transactionId, TransactItems: [{ConditionCheck: {TableName: c.authTable, Key: {PK: `USER#${c.sub}`},
    ConditionExpression: '#type = :type AND #sub = :sub AND #version = :version AND #disabled = :disabled AND attribute_not_exists(expires_at)',
    ExpressionAttributeNames: {'#type': 'entity_type', '#sub': 'sub', '#version': 'session_version', '#disabled': 'disabled'},
    ExpressionAttributeValues: {':type': 'USER_AUTH_STATE', ':sub': c.sub, ':version': c.version, ':disabled': false}}},
  {Put: {TableName: c.authTable, Item: sessionRecord, ConditionExpression: 'attribute_not_exists(PK)'}}]});
view('session-record', 'Stored AUTH_SESSION', 'Complete strict item after confirmed transaction; no raw bearer/provider token.', sessionRecord);
view('created', 'CreatedAuthSession', 'Complete internal create return. token is only for Set-Cookie, not DynamoDB/logs/public JSON.', {token: c.token, sub: c.sub, createdAt: c.login, expiresAt: c.expires});
view('login-result', 'LoginResult', 'Complete BFF return; session has only sub/expiry, cookie string is isolated.', {session: authSession, setCookie});
view('set-cookie', 'Login Set-Cookie', 'Complete header value; header-only, not a JSON public response field. Here mint and response share the documented login second.', setCookie, 'text');
view('public-session', 'publicSession / frontend Session', 'Complete public JSON and validated browser identity; fixed expiry, no token/hash/version.', publicSession);
view('login-proxy', 'AuthHttpResponse: login', 'Complete Lambda proxy return. body is a serialized JSON string, not an embedded object.', proxy(200, publicSession, setCookie));
view('login-response', 'Viewer response contract: login', 'Complete authored application HTTP fixture, excluding platform-added transport headers.', {status: 200, headers: proxy(200, publicSession, setCookie).headers, body: compact(publicSession)});
view('browser-session', 'Browser account scope and public session', 'Complete selected TypeScript representation, not stored JSON. HttpOnly cookie is managed separately by the browser; AbortSignal is display-only.',
  `{\n  session: ${json(publicSession)},\n  scope: {\n    userId: "${c.sub}",\n    generation: 1,\n    signal: AbortSignal\n  }\n}`, 'typescript');
view('me-fetch', 'Fetch configuration: /me', 'Complete authored request defaults. checkSession does not set method; Fetch defaults to GET. Signal expression is display-only.',
  '{\n  headers: new Headers({"Accept":"application/json"}),\n  signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30000)]),\n  credentials: "same-origin",\n  cache: "no-store",\n  redirect: "error"\n}', 'typescript');
view('me-authorizer', 'REQUEST fixture: /me', 'Complete authored consumed-envelope fixture. Same-origin GET may omit browser Origin; cookie still arrives. Origin proof is separate.', meEvent);
view('me-policy', 'Origin-only AuthorizerPolicy: /me', 'Complete exact-method return; session resolution is in auth Lambda, not authorizer for /me.', originPolicy('/api/auth/me', 'GET'));
view('me-integration', 'REST integration fixture: /me', 'Complete authored application-envelope fixture, no request body or expected-user hint.', integrationEvent(meEvent, null, {principalId: 'cloudfront-origin'}));
view('parsed-me', 'AuthHttpRequest: /me', 'Complete JSON-visible parsed variant. expectedUser is undefined and therefore absent, not null.', {route: 'me', cookieHeader, invalidCookie: false});
view('session-get', 'GetCommand input: SESSION', 'Complete strong read command; logical expiry/version validation does not wait for TTL cleanup.', get(sessionKey));
view('proof', 'AuthSessionProof', 'Complete internal resolveProof return after separate strong SESSION and USER reads.', proof);
view('resolved', 'AuthSession', 'Complete resolve/requireSession return; internal proof/key/version stripped.', authSession);
view('me-proxy', 'AuthHttpResponse: /me', 'Complete 200 proxy return without Set-Cookie; no renewal.', proxy(200, publicSession));
view('list-fetch', 'Fetch configuration: conversation list', 'Complete authored RequestInit; request inserts expected-user from captured verified scope. Signals/Headers are display-only.',
  `{\n  method: "GET",\n  signal: AbortSignal.any([scope.signal, AbortSignal.any([signal, AbortSignal.timeout(30000)])]),\n  headers: new Headers({"Accept":"application/json","X-Soc-Bot-Expected-User":"${c.sub}"}),\n  credentials: "same-origin",\n  cache: "no-store",\n  redirect: "error"\n}`, 'typescript');
view('list-authorizer', 'REQUEST fixture: protected list', 'Complete authored consumed-envelope fixture. Expected-user is only a hint; authorizer authenticates the cookie independently.', listEvent);
view('list-policy', 'Session AuthorizerPolicy', 'Complete exact-method Allow policy with authenticated user and small trusted context.', protectedPolicy);
view('list-integration', 'REST integration fixture: list', 'Complete authored application envelope. Gateway supplies principalId plus authorizer context; history does not reread sessions.',
  integrationEvent(listEvent, null, {principalId: c.sub, ...protectedPolicy.context}));
view('history-config', 'HistoryConfiguration', 'Complete server-owned selected environment configuration.', {environment: 'dev', account: c.account, apiId: c.apiId, table: c.chatTable});
view('list-input', 'History request return', 'Complete JSON-visible parsed return. cursor undefined is absent; owner derives from authorizer context.', {owner: c.sub});
view('query', 'QueryCommand input', 'Complete JSON-visible index query input. ExclusiveStartKey is undefined and absent; ConsistentRead absent means eventually consistent, not a base-table audit.',
  {TableName: c.chatTable, IndexName: 'GSI1', Limit: 20, ScanIndexForward: false,
    KeyConditionExpression: '#owner = :owner AND begins_with(#order, :prefix)',
    ExpressionAttributeNames: {'#owner': 'GSI1PK', '#order': 'GSI1SK', '#pk': 'PK', '#sk': 'SK', '#id': 'conversation_id', '#title': 'title', '#created': 'created_at', '#updated': 'updated_at'},
    ExpressionAttributeValues: {':owner': `USER#${c.sub}`, ':prefix': 'CONV#'}, ProjectionExpression: '#pk, #sk, #owner, #order, #id, #title, #created, #updated'});
view('projected', 'Complete projected Query item', 'Exactly the requested eight metadata fields, NOT the whole stored META record. Pre-existing neutral conversation, never created here.', projectedConversation);
view('query-result', 'Selected Query response payload', 'Complete authored chosen result payload; no continuation key. SDK transport metadata outside this named payload.', {Items: [projectedConversation], Count: 1, ScannedCount: 1});
view('conversation', 'Public Conversation', 'Complete four-field mapper output; no table keys/owner field/tool/evidence data.', publicConversation);
view('page', 'ConversationPage', 'Complete one-page response with one fictional item and null continuation.', page);
view('list-proxy', 'History Lambda proxy response', 'Complete HTTP 200 proxy return.', proxy(200, page));
view('logout-fetch', 'Fetch configuration: logout', 'Complete authored RequestInit; scoped expected-user hint, empty-object body. Expressions are display-only.',
  `{\n  method: "POST",\n  signal: AbortSignal.any([scope.signal, AbortSignal.timeout(30000)]),\n  headers: new Headers({"Accept":"application/json","Content-Type":"application/json","X-Soc-Bot-Expected-User":"${c.sub}"}),\n  body: "{}",\n  credentials: "same-origin",\n  cache: "no-store",\n  redirect: "error"\n}`, 'typescript');
view('logout-body', 'Logout body', 'Complete two-byte JSON object; not the later zero-byte HTTP 204 response.', {});
view('logout-authorizer', 'REQUEST fixture: logout', 'Complete authored consumed-envelope fixture; origin-only route, no session lookup here.', logoutEvent);
view('logout-policy', 'Origin-only AuthorizerPolicy: logout', 'Complete exact-method return.', originPolicy('/api/auth/logout'));
view('logout-integration', 'REST integration fixture: logout', 'Complete authored application-envelope fixture, current cookie and expected-user hint.', integrationEvent(logoutEvent, '{}', {principalId: 'cloudfront-origin'}));
view('parsed-logout', 'AuthHttpRequest: logout', 'Complete parsed selected variant.', {route: 'logout', expectedUser: c.sub, cookieHeader, invalidCookie: false});
view('delete', 'DeleteCommand input', 'Complete current-session deletion only; no transaction, version update or return value requested.', {TableName: c.authTable, Key: {PK: sessionKey}});
view('logout-result', 'LogoutResult', 'Complete BFF return after delete confirmation; revoke itself returns void, with no JSON value.', {setCookie: deletionCookie});
view('logout-proxy', 'AuthHttpResponse: logout', 'Complete proxy return. body empty string encodes ZERO response body bytes; no Content-Type.', proxy(204, undefined, deletionCookie));
view('logout-response', 'Viewer response contract: logout', 'Complete authored application HTTP fixture. bodyBytes explicitly represents zero bytes; it is documentation notation, not a response JSON body.', {status: 204, headers: proxy(204, undefined, deletionCookie).headers, bodyBytes: []});
view('browser-signed-out', 'Confirmed useSession state', 'Complete selected React AuthState variant; browser removed the cookie, account generation advanced to 2 and old scope is aborted separately.', {status: 'signedOut', notice: 'You have been signed out.'});
view('after-authorizer', 'REQUEST fixture: protected GET after logout', 'Complete authored consumed-envelope fixture with NO Cookie or expected-user hint. This is a deliberate subsequent request, not an automatic React call.', afterEvent);
view('unauthorized', 'Authorizer failure', 'Complete authored Error message, not a policy or auth-Lambda JSON response. Stops before history Lambda/GSI.', 'Error("Unauthorized")', 'text');
view('gateway', 'Configured gateway rejection contract', 'Complete authored application HTTP fixture for this Unauthorized branch. Default gateway status 401; platform-added headers are outside this contract.',
  {status: 401, headers: {'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Content-Type': 'application/json'}, body: '{"message":"Request could not be authorized or processed."}'});
view('me-missing-input', 'AuthHttpRequest: absent-cookie /me', 'Complete JSON-visible variant; both cookieHeader and expectedUser undefined/absent.', {route: 'me', invalidCookie: false});
view('me-missing-response', 'Absent-cookie /me proxy response', 'Complete BFF 401; no deletion cookie when no cookie header was supplied. This is different from gateway rejection.',
  proxy(401, {error: {code: 'AUTHENTICATION_REQUIRED', message: 'Authentication required.'}, requestId: requestId(6)}));
view('state-before', 'Selected state before login', 'Documentation ledger, not a wire schema. null means no SESSION record; conversation is explicitly only the unchanged eight-field projection.',
  {userAuthState: userState, sessionRecord: null, conversationProjection: projectedConversation});
view('state-active', 'Selected state after commit / during reads', 'Same complete selected-state ledger; USER version and pre-existing conversation unchanged by login, /me or list.',
  {userAuthState: userState, sessionRecord, conversationProjection: projectedConversation});
view('state-after', 'Selected state after confirmed logout', 'Same ledger with current SESSION absent. USER version still 7, conversation projection unchanged; no claim of global sign-out.',
  {userAuthState: userState, sessionRecord: null, conversationProjection: projectedConversation});
export const views: Readonly<Record<string, DataView>> = examples;

export interface WalkStep {readonly id: string; readonly number: number; readonly phase: PhaseId; readonly title: string;
  readonly from: ComponentId; readonly to: ComponentId; readonly kind: 'request' | 'response' | 'logical';
  readonly producer: string; readonly consumer: string; readonly description: string; readonly input: readonly string[];
  readonly output: readonly string[]; readonly before: string; readonly after: string; readonly state: string; readonly sources: readonly SourceId[]}
const register: WalkStep[] = [];
/** Freezes source-reviewed chronological interactions before the page renders either view. */
function step(phase: PhaseId, id: string, title: string, from: ComponentId, to: ComponentId, kind: WalkStep['kind'],
  producer: string, consumer: string, description: string, input: string[], output: string[], state: string, refs: SourceId[],
  before = 'state-before', after = before): void {
  register.push({id, number: register.length + 1, phase, title, from, to, kind, producer, consumer, description, input, output, before, after, state, sources: refs});
}
step('a','login-submit','Submit the normalized login','browser','browser','logical','LoginPage.submit → useAuthAction.run','useSession.signIn → login',
  'The form trims/lowercases the email, preserves the password and deliberately submits once. This is an already-confirmed enabled native password account.', ['form'],['credentials','login-fetch'],'No auth-table mutation.', ['loginPage','action','sessionHook','browser']);
step('a','login-forward','Forward uncached login with origin proof','browser','cloudfront','request','request → browser Fetch','CloudFront /api/* behavior',
  'Browser supplies Origin for POST. CloudFront forwards uncached API traffic, excludes viewer Host and adds its configured origin-only proof. This proof is not the password or a user identity.', ['login-viewer'],['login-authorizer'],'No user/session read.', ['httpClient','hosting']);
step('a','login-authorize','Invoke origin-only REQUEST authorizer','api','authorizer','request','API Gateway REQUEST authorizer','origin-authorizer.handler → configuration',
  'Validate exact method ARN, API/account/stage and route. Login is origin-only, not a session-authenticated route. Dev viewer WAF precedes this path; no new WAF node is drawn.', ['login-authorizer'],['origin-configuration'],'Authorizer result cache TTL is zero.', ['authorizer','originAccess']);
step('a','origin-proof','Read and compare origin proof','authorizer','authorizer','logical','handler → createOriginGuard → originHeader','GetSecretValue then timingSafeEqual',
  'Chosen cold-cache substep: read AWSCURRENT using a bounded Secrets Manager call, require a 64-character alphanumeric text secret, then compare. The five-minute local secret cache differs from uncached authorizer policies. Secrets Manager is a callout, not a new canonical node.', ['login-authorizer','origin-get','origin-secret'],['origin-ok'],'Only a process-local cache changes, not USER or SESSION.', ['guard','authorizer']);
step('a','login-policy','Return exact-method origin Allow','authorizer','api','response','policy(methodArn, true)','API Gateway authorization',
  'The returned cloudfront-origin principal authorizes this one method only and does not claim a logged-in user.', ['origin-ok'],['login-policy'],'No authentication state changed.', ['authorizer']);
step('a','login-integration','Invoke the auth integration','api','auth','request','API Gateway Lambda proxy integration','auth.handler → createAuthRequestBudget → authHttpConfiguration',
  'Gateway supplies the origin-only principal to the independent auth parser. A 20-second work budget reserves response time from the 25-second Lambda/integration limit.', ['login-policy','login-authorizer'],['login-integration','configuration'],'No password proof or session commit yet.', ['authConstruct','handler','http','config']);
step('a','parse-login','Validate and normalize the login body','auth','auth','logical','parseAuthHttpRequest → browserRequest/header → decodedBody','parseEmailCredentials → createBffAuth.loginWithEmail',
  'Independently check REST context, exact route, POST browser Origin/Fetch Metadata, JSON media/body bounds and no query/path parameters. Parsed credentials contain only normalized email and unchanged password.', ['login-integration','configuration'],['parsed-login','credentials'],'No state mutation.', ['http','contracts','browserRules','bff']);
step('a','canonical-lookup','Look up the canonical account','auth','cognito','request','createEmailPasswordLogin → lookupAccount','AdminGetUser',
  'Resolve the email alias before password proof. This is an account lookup, not successful authentication.', ['credentials'],['lookup-command'],'Cognito account read only.', ['login','cognito']);
step('a','canonical-return','Return the eligible canonical identity','cognito','auth','response','AdminGetUser → lookupAccount validation','createEmailPasswordLogin',
  'Narrated branch: enabled CONFIRMED account, no unsupported challenge/MFA, valid username and exactly one sub. Only the complete narrowed return is shown, not a partial SDK account envelope.', ['lookup-command'],['canonical'],'Account unchanged.', ['cognito','login']);
step('a','provisioning-read','Read existing user-state metadata','auth','sessions','request','users.readForProvisioning → read(sub, true)','GetCommand ConsistentRead',
  'Main scenario already has strict USER_AUTH_STATE version 7. Only genuine absence permits conditional initialize; a malformed existing record is not replaced. A conditional initialization loser proceeds to the strong snapshot read.', ['canonical','user-get'],['user-state'],'Read only here; missing-state branch is not executed.', ['login','users']);
step('a','snapshot','Capture the enabled version before password proof','sessions','auth','response','users.readForAuthentication → strong read','TrustedAuthenticationContext → completeLogin',
  'A second strong USER read captures enabled version 7 with the private Symbol marker. This snapshot precedes authenticate and is not client JSON.', ['user-get','user-state'],['snapshot','login-credentials'],'No reset or version increment.', ['users','login','bff']);
step('a','password-auth','Request password authentication','auth','cognito','request','bff.login → requireTrustedAuthenticationContext → authenticate','InitiateAuth USER_PASSWORD_AUTH',
  'Validate the trusted process-local snapshot, then use canonical username/password with the configured client. Challenges and missing ID tokens do not create sessions.', ['snapshot','login-credentials'],['initiate'],'No SESSION yet.', ['bff','cognito']);
step('a','provider-return','Receive request-local provider result','cognito','auth','response','InitiateAuth','authenticate',
  'The complete selected payload contains the illustrative ID token. It is intentionally non-verifying and never returned to the browser or stored. Omitted optional access/refresh tokens are absent in this chosen fixture.', ['initiate'],['initiate-result','jwt-string'],'No provider tokens persisted.', ['cognito']);
step('a','verify-id','Verify ID token inside the BFF','auth','auth','logical','authenticate → CognitoJwtVerifier.verify','aws-jwt-verify and bounded JWKS cache/fetch',
  'Production verifies signature, issuer, audience/client, token_use and expiry using Cognito JWKS as needed. There is no Cognito VerifyToken SDK operation. This page only narrates success; its fictional signature would be rejected. Login verifies ID token, not password-change access-token proof.', ['verifier','jwt-header','jwt-payload','jwt-signature','jwt-string'],['identity'],'Request-local proof only.', ['cognito']);
step('a','identity','Return the verified domain identity','auth','auth','logical','authenticate identitySchema','sessions.create(identity, original snapshot)',
  'The real success path narrows to sub/tokenExpiresAt. Session creation checks same subject and still-valid provider expiry against the original trusted snapshot.', ['identity','snapshot'],['identity'],'No session write yet.', ['cognito','sessions']);
step('b','mint','Mint one opaque session and hash its key','auth','auth','logical','sessions.create → randomBytes(32) → sessionKey','recordSchema',
  'Production generates random bytes once. This fixed all-zero fixture gives a full 43-character base64url example. Hash UTF-8 token text for the SESSION key; do not confuse token/hash/sub/version.', ['identity','snapshot'],['mint','session-record'],'Record prepared locally, not yet persisted.', ['sessions']);
step('b','commit','Condition-check user version and insert session','auth','sessions','request','sessions.create → TransactWriteCommand','DynamoDB transaction',
  'One atomic command requires the original enabled version and inserts the new key only if absent. Same command/client request token survives SDK retries; not a newly minted session on each retry.', ['transaction'],['session-record'],'Insert SESSION only after both conditions succeed; USER unchanged.', ['sessions'], 'state-before','state-active');
step('b','created','Return the internal created session','sessions','auth','response','confirmed transaction → sessions.create','bff.login',
  'Return token/sub/createdAt/expiresAt internally. App expiry is login time + 43,200 seconds, not capped to the shorter Cognito expiry. Check that the created session has not already expired before cookie output.', ['session-record'],['created'],'Confirmed stored session exists; response delivery is still separate.', ['sessions','bff'],'state-active');
step('b','cookie','Construct cookie-only LoginResult','auth','auth','logical','bff.login → createSessionCookie','LoginResult',
  'Token leaves this layer only as Set-Cookie. At the chosen same-second response, remaining Max-Age is 43,200; later response time would reduce it. No Domain attribute.', ['created'],['set-cookie','login-result'],'No further state write.', ['bff','cookies'],'state-active');
step('b','login-proxy','Serialize the public login response','auth','api','response','handler.publicSession → authHttpResponse','API Gateway proxy response',
  'Public JSON has exactly userId/expiresAt. Body is a JSON string inside the Lambda return; Set-Cookie is a header, not part of that public body.', ['login-result'],['public-session','login-proxy'],'Session already committed.', ['handler','http'],'state-active');
step('b','cookie-delivery','Deliver public JSON and HttpOnly cookie','api','browser','response','API Gateway → uncached CloudFront','browser cookie storage → api/auth.login.session',
  'Return traffic passes CloudFront. Browser manages host-only Secure/HttpOnly/Lax cookie; React cannot read Set-Cookie/token. Response loss after commit can leave unknown browser outcome and an orphaned valid session.', ['login-proxy'],['login-response','public-session'],'Cookie adopted only by browser on delivery, not React token storage.', ['hosting','browser','cookies'],'state-active');
step('b','browser-confirm','Confirm the memory-only account scope','browser','browser','logical','login → session → cookieChanged → publishAccountChange','useSession.signIn → invalidateAccount → confirmAccount',
  'After a validated public response, publish a hint and establish a generation-bound public session. A peer hint is not identity; stale generation results cannot populate a new account.', ['public-session'],['browser-session'],'No bearer token in React state.', ['browser','sessionHook','scope'],'state-active');
step('b','me-request','Restore the same session through /me','browser','cloudfront','request','useSession.restore → checkSession → request','browser same-origin GET',
  'At 12:05 a focus restoration reuses the browser cookie. GET may omit Origin; credentials stay same-origin. No renewal, login or history load is implied.', ['browser-session','me-fetch'],['me-authorizer'],'No state change.', ['sessionHook','browser','httpClient'],'state-active');
step('b','me-admission','Authorize /me by origin only','api','authorizer','request','handler → configuration → guard → policy','API Gateway',
  'Same exact REST/config checks and origin comparison; at the five-minute boundary the guard refreshes AWSCURRENT. No cookie lookup in this origin-only authorizer path.', ['me-authorizer','origin-get','origin-secret'],['me-policy'],'Only local secret cache may refresh.', ['authorizer','guard'],'state-active');
step('b','me-dispatch','Independently parse /me in auth Lambda','api','auth','request','API Gateway → handler → parseAuthHttpRequest','createBffAuth.requireSession',
  'Proxy context uses cloudfront-origin. GET must have no body/query; sessionCookie reconciles critical Cookie headers. expectedUser is absent for /me.', ['me-policy','me-integration'],['parsed-me'],'No provisioning or Cognito call.', ['handler','http'],'state-active');
step('b','me-reads','Read SESSION and USER strongly','auth','sessions','request','requireSession → resolveSession → readSessionCookie → resolve → resolveProof','GetCommand SESSION then users.read',
  'Separate strong reads validate strict shape/key, creation time, absolute lifetime, expiry, enabled state and matching version. No state initialization, refresh or password verification.', ['parsed-me','session-get','user-get','session-record','user-state'],['proof'],'Read only, not a two-item transaction or revocation barrier.', ['bff','sessions','users'],'state-active');
step('b','me-domain','Strip private proof fields','sessions','auth','response','resolveProof → resolve → requireSession','handler.publicSession',
  'AuthSessionProof includes key/version/creation; resolve returns only sub/expiry. The HTTP public mapping uses userId and UTC expiry.', ['proof'],['resolved','public-session'],'Same fixed expiry; no extension.', ['sessions','handler'],'state-active');
step('b','me-response','Return /me without Set-Cookie','auth','browser','response','authHttpResponse → API Gateway → CloudFront','checkSession.session → useSession.restore → confirmAccount',
  'Return the same public expiry at 12:05, no cookie header. Current same-account scope resumes; server proof and browser generation checks remain separate.', ['resolved'],['me-proxy','public-session'],'Stored state unchanged.', ['handler','browser','sessionHook'],'state-active');
step('c','list-request','Request one owned conversation page','browser','cloudfront','request','listConversations → scoped → request','CloudFront uncached /api/*',
  'At 12:06 bind expected-user to the verified scope, no cursor. Cookie is browser-managed; no identity appears in the JSON body because there is no body.', ['browser-session','list-fetch'],['list-authorizer'],'No conversation created or changed.', ['listClient','httpClient','scope'],'state-active');
step('c','list-route','Route the protected GET','cloudfront','api','request','CloudFront adds X-Soc-Bot-Origin','API Gateway REQUEST authorizer',
  'Browser Origin and CloudFront origin proof are different. GET omits Origin in this fixture; Sec-Fetch metadata and independently authenticated cookie still matter.', ['list-authorizer'],['list-authorizer'],'No auth decision from expected-user hint.', ['hosting','api','routes'],'state-active');
step('c','list-session','Resolve protected admission independently','authorizer','sessions','request','handler → guard → browserRequest/header → readSessionCookie','createAuthSessionStore.resolve → resolveProof → users.read',
  'Origin cache is warm at 12:06. Unlike login/me/logout, this route strongly reads the session and user before policy creation; missing/expired/version-revoked sessions fail before history invocation.', ['list-authorizer','session-get','user-get','session-record','user-state'],['resolved'],'Strong auth reads only; no refresh.', ['authorizer','guard','browserRules','sessions'],'state-active');
step('c','list-policy','Return authenticated exact-method context','authorizer','api','response','policy(methodArn, true, session.sub, context)','API Gateway',
  'Principal and userId are the authenticated subject, not expected-user. Only this method ARN is allowed, with stage/API/authenticationType context.', ['resolved'],['list-policy'],'No authentication result caching.', ['authorizer','originAccess'],'state-active');
step('c','list-invoke','Invoke history with trusted context','api','history','request','API Gateway history integration','history.handler → configuration → request',
  'Complete consumed integration fixture and selected server config. No second session-table lookup happens in this handler.', ['list-policy'],['list-integration','history-config'],'No chat, model, tool or event-partition call.', ['historyConstruct','history','historyContract'],'state-active');
step('c','list-owner','Check trusted owner and expected-user agreement','history','history','logical','request → requestOwner → requestCursor','requireExpectedUser(expectedUser(raw), input.owner)',
  'Validate principalId/userId/API/account/stage and empty query/body. Hint mismatch yields ACCOUNT_CONTEXT_CHANGED, never a different owner partition. No cursor returns undefined, absent on JSON wire.', ['list-integration','history-config'],['list-input'],'No session read or table mutation.', ['history','historyContract','expected','cursor'],'state-active');
step('c','list-query','Query the owner GSI partition','history','conversation','request','listConversations → decodeCursor(undefined)','QueryCommand on GSI1',
  'One eventually consistent newest-first page, Limit 20. Exact USER# owner and CONV# prefix; not a scan, transaction or strong base-table audit.', ['list-input'],['query'],'Read-only index access.', ['index','cursor'],'state-active');
step('c','list-projection','Return one complete projected metadata item','conversation','history','response','QueryCommand','conversation(item, owner) → indexKey',
  'The eight returned fields are the complete requested projection, not full stored META. Validate mutually consistent owner/order/ID/time keys before four-field mapping.', ['query'],['query-result','projected','conversation'],'Pre-existing conversation unchanged.', ['index','historyContract'],'state-active');
step('c','list-page','Map to one public page','history','api','response','conversation → encodeCursor(undefined) → handler','Lambda proxy response',
  'No LastEvaluatedKey in this chosen result, therefore nextCursor null. Serialize the whole page under the 32-KiB list cap.', ['conversation','query-result'],['page','list-proxy'],'No follow-up page fetch or automatic fill.', ['index','cursor','history'],'state-active');
step('c','list-browser','Validate the public list in the browser','api','browser','response','API Gateway → CloudFront','listConversations → jsonResponse → item validation → scoped fence',
  'Return one exact four-field Conversation. Public shape, canonical timestamps, title/ID bounds and current captured account scope are checked before adoption.', ['list-proxy'],['page'],'No hidden evidence, creation or model work.', ['listClient','httpClient'],'state-active');
step('d','logout-request','Submit deliberate logout with empty object','browser','cloudfront','request','useSession.signOut → logout → scoped/request','browser Fetch',
  'At 12:10 send {} and expected-user from current scope. Body is not the later empty HTTP response. Unknown outcome is not automatically retried.', ['browser-session','logout-body','logout-fetch'],['logout-authorizer'],'Current session still exists.', ['browser','sessionHook','httpClient'],'state-active');
step('d','logout-admission','Authorize logout by origin only','api','authorizer','request','handler → configuration → guard → policy','API Gateway',
  'The origin cache can refresh at 12:10. No session lookup here; auth Lambda handles the current-cookie/expected-user semantics.', ['logout-authorizer','origin-get','origin-secret'],['logout-policy'],'No USER/SESSION mutation.', ['authorizer','guard'],'state-active');
step('d','logout-invoke','Invoke the logout integration','api','auth','request','API Gateway','auth.handler → parseAuthHttpRequest',
  'Route remains origin-only at gateway but independently validates POST Origin/media/body and the optional expected-user hint.', ['logout-policy'],['logout-integration'],'No deletion yet.', ['handler','http'],'state-active');
step('d','logout-parse','Parse the exact logout variant','auth','auth','logical','browserRequest → decodedBody → expectedUser → empty-object check','sessionCookie → bff.logout',
  'Complete parsed request retains current Cookie and matching hint. Malformed header input is flagged and can take the idempotent clear branch instead.', ['logout-integration'],['parsed-logout'],'Current record unchanged.', ['http','bff','expected'],'state-active');
step('d','logout-match','Resolve current subject for the hint check','auth','sessions','request','logout → readSessionCookie → sessions.resolve','resolveProof → strong SESSION/USER reads → requireExpectedUser',
  'With a syntactically valid token and supplied expected-user, resolve and compare the current subject. Valid-session mismatch blocks deletion. Missing/expired resolution has distinct idempotent behavior.', ['parsed-logout','session-get','user-get','session-record','user-state'],['proof','resolved'],'Read only; USER version remains 7.', ['bff','sessions','expected'],'state-active');
step('d','logout-delete','Delete only this SESSION key','auth','sessions','request','bff.logout → sessions.revoke','DeleteCommand',
  'Confirmed deletion is required before success cookie output. No USER update, Cognito global sign-out or conversation deletion.', ['delete'],['state-after'],'Delete current SESSION only. Other sessions are not enumerated.', ['sessions','bff'],'state-active','state-after');
step('d','logout-result','Build the deletion-cookie result','auth','auth','logical','confirmed revoke → clearSessionCookie','LogoutResult',
  'revoke resolves void, not an invented JSON response. LogoutResult contains only the complete deletion header.', ['state-after'],['logout-result'],'No further mutation.', ['bff','cookies'],'state-after');
step('d','logout-proxy','Return empty HTTP 204','auth','api','response','handler → authHttpResponse(204, undefined, setCookie)','API Gateway',
  'Complete Lambda proxy body is empty string; viewer receives zero body bytes. No JSON Content-Type or fabricated success object.', ['logout-result'],['logout-proxy'],'Backend delete confirmed; delivery can still be lost.', ['handler','http'],'state-after');
step('d','logout-browser','Clear browser cookie and confirm UI sign-out','api','browser','response','API Gateway → CloudFront → cookie deletion','logout validates empty 204 → cookieChanged → signOut/currentScope → invalidateAccount',
  'Only after confirmed transition does the client publish a hint and clear the current account lifetime. Browser owns cookie deletion; React updates signed-out state and generation 2. An ambiguous response leaves UI uncertain even if server deletion occurred.', ['logout-proxy'],['logout-response','browser-signed-out'],'USER and conversation unchanged; no cancellation of admitted work.', ['hosting','browser','sessionHook','scope'],'state-after');
step('d','after-request','Send a deliberate protected GET without cookie','browser','api','request','browser → CloudFront adds origin proof','REQUEST-authorizer invocation',
  'At 12:11 this separate authored request has no cookie or expected-user hint. It is not an automatic signed-out React request; the normal browser client gates such dispatch.', ['after-authorizer'],['after-authorizer'],'No session exists; no restoration or automatic login.', ['authorizer','httpClient'],'state-after');
step('d','after-deny','Reject before history invocation','authorizer','api','response','guard → browserRequest → readSessionCookie → authentication_required','handler throws Unauthorized',
  'Valid origin proof is insufficient. Missing token fails before session-table/history/GSI work; authorizer throws rather than issuing a user Allow policy.', ['after-authorizer'],['unauthorized'],'No history invocation/query or record mutation.', ['authorizer'],'state-after');
step('d','gateway-denial','Return configured generic gateway error','api','browser','response','Gateway DEFAULT_4XX response','viewer',
  'This 401 body is the configured generic gateway rejection, not auth.handler JSON. Separately, origin-only absent-cookie /me reaches BFF and returns its authored requestId envelope with no deletion cookie when Cookie was absent.', ['unauthorized','me-missing-input'],['gateway','me-missing-response'],'All retained state remains unchanged.', ['api','handler','http'],'state-after');
export const steps: readonly WalkStep[] = register;
