// Documentation-owned fiction: no auth/runtime imports, requests, channels or account simulation.
export const review = {date: '2026-12-06', checkout: 'cbce5c3df811d45959f380d6005963b9e1c15522', citation: 'aebde9509cc65dacce1dbf486d07347b1ebd4acf'};
export const source = (path: string): string => `https://github.com/Alvin-Janton/SOC_BOT/blob/${review.citation}/${path}`;
export const sources = {
  scope: 'frontend/src/auth/accountScope.ts', session: 'frontend/src/auth/useSession.ts', action: 'frontend/src/auth/useAuthAction.ts',
  app: 'frontend/src/App.tsx', http: 'frontend/src/api/http.ts', auth: 'frontend/src/api/auth.ts', chat: 'frontend/src/api/chat.ts',
  work: 'frontend/src/chat/useChat.ts', list: 'frontend/src/conversations/useConversations.ts', messages: 'frontend/src/conversations/useMessages.ts',
  route: 'frontend/src/routing.ts', page: 'frontend/src/pages/ChatPage.tsx', expected: 'infra/lambdas/frontend/shared/expected-user.ts',
  authorizer: 'infra/lambdas/frontend/origin-authorizer/handler.ts', owner: 'infra/lambdas/ai/chat-orchestrator/auth.ts',
  history: 'infra/lambdas/frontend/conversation-history/handler.ts', result: 'frontend/src/pages/AuthResultPage.tsx',
} as const;
export type SourceId = keyof typeof sources;
export interface DataView {readonly title: string; readonly boundary: string; readonly format: 'json' | 'typescript'; readonly text: string}
const register: Record<string, DataView> = {};
/** Serializes only complete selected documentation values, never browser/runtime objects. */
function view(id: string, title: string, value: unknown, boundary = 'Complete selected documentation observer ledger; not a runtime interface.', format: DataView['format'] = 'json') {
  register[id] = {title, boundary, format, text: format === 'json' ? JSON.stringify(value, null, 2) : String(value)};
}
const a = '11111111-1111-4111-8111-000000000001', b = '22222222-2222-4222-8222-000000000002';
const conversation = '33333333-3333-4333-8333-000000000003';
const sa = {userId: a, expiresAt: '2026-12-07T00:00:00.000Z'}, sb = {userId: b, expiresAt: '2026-12-07T00:01:00.000Z'};
const oldPrivate = {selection: {id: conversation}, draft: 'Compare the next five minutes too.', listCache: [{conversationId: conversation, title: 'Synthetic WAF review'}],
  messageCache: [{messageId: '44444444-4444-4444-8444-000000000004', turnId: '55555555-5555-4555-8555-000000000005', sequence: 1, role: 'user', content: 'Review this bounded WAF window.', createdAt: '2026-12-06T11:55:00.000Z'}], emailHandoff: '', notice: null};
view('context', 'Independent tab lifetimes', {origin: 'https://daccount-doc-only.cloudfront.net',
  tabOne: {sender: 'aaaaaaaa-aaaa-4aaa-8aaa-000000000001', generation: 2}, tabTwo: {sender: 'bbbbbbbb-bbbb-4bbb-8bbb-000000000002', generation: 7},
  A: sa, B: sb, clock: '2026-12-06T12:00:00.000Z', note: 'Counters are independently chosen tab-local histories, not server versions. Cookie values are intentionally not needed by this observer.'});
view('a', 'A retained and dispatchable', {authState: {status: 'signedIn', session: sa}, privateKey: `2-${a}`, scopeReference: 'scope-A-2', generation: 2,
  signal: 'DISPLAY ONLY: AbortSignal, aborted=false', currentScope: true, canDispatch: true, hidden: false, privateState: oldPrivate});
view('paused', 'Routine check retains A', {authState: {status: 'checking'}, privateKey: `2-${a}`, scopeReference: 'scope-A-2', generation: 2,
  signal: 'DISPLAY ONLY: same AbortSignal, aborted=false', currentScope: true, canDispatch: false, hidden: true, privateState: oldPrivate,
  overlappingRestore: 'DISPLAY ONLY: same checking.promise reference', alreadyRunningSameScopeWork: 'may remain current; no account abort'});
view('me', 'Fresh same-account discovery', sa, 'Complete public Session JSON from GET /api/auth/me; absolute expiry is unchanged.');
view('logout', 'Confirmed logout response', {status: 204, body: '', observedCookieTransition: 'browser processes the server deletion Set-Cookie'}, 'Complete selected HTTP status/body and observer fact, not a full proxy response. Empty 204 is required.');
const hint = {version: 1, type: 'invalidate', sender: 'bbbbbbbb-bbbb-4bbb-8bbb-000000000002', event: 'cccccccc-cccc-4ccc-8ccc-000000000003'};
view('hint', 'Logout notification', hint, 'Complete BroadcastChannel message on soc-bot-account-context-v1; exactly four fields, no identity.');
view('invalid', 'Synchronous invalidation then privacy reset', {generation: 3, active: 'DISPLAY ONLY: undefined', oldScope: 'scope-A-2', oldSignal: 'DISPLAY ONLY: aborted=true',
  currentScopeOld: false, canDispatchOld: false, authState: {status: 'checking'}, privateSession: 'DISPLAY ONLY: undefined', privateTree: 'unmounted after React commits',
  selection: {}, emailHandoff: '', notice: 'DISPLAY ONLY: undefined', draft: 'discarded with old keyed tree', listCache: [], messageCache: [], serverSavedConversationDeleted: false});
view('signed-out', 'Fresh signed-out evidence', {status: 401, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'},
  body: {error: {code: 'AUTHENTICATION_REQUIRED', message: 'Authentication required.'}, requestId: 'dddddddd-dddd-4ddd-8ddd-000000000004'}}, 'Complete selected browser HTTP response, decoded JSON body; an authored /me authentication-required response.');
view('out', 'No private lifetime', {authState: {status: 'signedOut'}, generation: 3, privateSession: 'DISPLAY ONLY: undefined', canDispatch: false, selection: {}, privateTree: 'absent'});
view('login', 'Separate B login confirmed', {session: sb, notification: {...hint, event: 'eeeeeeee-eeee-4eee-8eee-000000000005'}, tabTwoGeneration: 9,
  explanation: 'Tab Two 7 -> 8 on confirmed logout, then 8 -> 9 on confirmed signIn; not a global clock. CookieChanged publishes before signIn adopts its validated response.'});
view('me-b', 'B discovered independently', sb, 'Complete public Session from a new /me; the notification did not contain this identity.');
view('b', 'Fresh B private tree', {authState: {status: 'signedIn', session: sb}, generation: 4, scopeReference: 'scope-B-4', privateKey: `4-${b}`,
  signal: 'DISPLAY ONLY: new AbortSignal, aborted=false', currentScope: true, canDispatch: true, hidden: false,
  selection: {}, draft: '', listCache: [], messageCache: [], emailHandoff: '', notice: null,
  note: 'B caches begin empty and load only under B; no A data is adopted.'});
view('unavailable', 'Discovery uncertainty stays gated', {alternatives: [
  {observation: 'generic 403, malformed JSON or unavailable service', authState: {status: 'unavailable', message: 'The session could not be verified.'}, provesSignedOut: false},
  {observation: 'hint arrives during checking.promise', oldResult: 'obsolete by generation/reconcile check', next: 'finally clears slot and queues fresh restore; no received-hint rebroadcast'},
  {observation: 'A is verified again after true invalidation', scope: 'new lifetime at current generation, cleared draft/cache', oldScopeRestored: false},
  {observation: 'BroadcastChannel absent/unsupported/missed', next: 'later visible focus, visibilitychange or persisted pageshow discovery', immediateGlobalSignOutGuaranteed: false},
], development: 'Disconnected Vite disables channel and application dispatch. No localStorage fallback or interval polling.'});
view('stale', 'Old results cannot update B', {captured: {scopeReference: 'scope-A-2', userId: a, generation: 2}, current: {scopeReference: 'scope-B-4', userId: b, generation: 4},
  oldSuccess: 'assertScope/currentScope fences discard UI adoption', oldUnauthorized: 'scope check precedes authentication handling; cannot sign B out',
  viewAbort: 'request/view controller aborts just that work; not invalidateAccount', cookieLimit: 'Discarding late JS does not undo browser Set-Cookie processing.', serverLimit: 'Already-admitted backend work may finish; Stop is separate.'});
const mismatch = 'The browser account context changed. Check your session before continuing.';
view('captured-request', 'A hint with a B cookie', {method: 'POST', url: 'https://daccount-doc-only.cloudfront.net/api/chat', headers: {Origin: 'https://daccount-doc-only.cloudfront.net', Accept: 'application/x-ndjson', 'Content-Type': 'application/json', 'X-Soc-Bot-Expected-User': a},
  credentials: 'same-origin', cache: 'no-store', redirect: 'error', body: {turnId: '66666666-6666-4666-8666-000000000006', message: 'Describe the WAF evidence.'},
  browserManagedCookie: 'HttpOnly shared jar resolves independently to B; JavaScript does not read it'}, 'Complete authored request options/body and labeled browser-cookie observer fact; not a raw HTTP capture.');
view('mismatch', 'Exact chat mismatch contract', {status: 409, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'},
  body: {error: {code: 'ACCOUNT_CONTEXT_CHANGED', message: mismatch, retryable: false}, correlationId: '77777777-7777-4777-8777-000000000007'}}, 'Complete httpError HTTP metadata and decoded body before NDJSON starts.');
view('history-mismatch', 'Different endpoint error envelope', {statusCode: 409, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'},
  body: JSON.stringify({error: {code: 'ACCOUNT_CONTEXT_CHANGED', message: mismatch}, requestId: '88888888-8888-4888-8888-000000000008'}), isBase64Encoded: false}, 'Complete conversation-history Lambda proxy mismatch; requestId and no retryable field, unlike chat.');
view('scope-values', 'Reference identity is not JSON', 'scopeA === retained.scope // true during ordinary recheck\ncurrentScope(scopeA) // false after invalidation\ncanDispatch(scopeB) // true only after fresh B confirmation\n// AbortSignal and Promise references are runtime values, not serialized wire fields.', 'Complete display-only reference illustration; never evaluated by this documentation.', 'typescript');
export const views: Readonly<Record<string, DataView>> = register;
export interface Tick {readonly id: string; readonly number: number; readonly title: string; readonly lanes: readonly string[]; readonly producer: string; readonly consumer: string; readonly description: string; readonly views: readonly string[]; readonly sources: readonly SourceId[]}
const ticks: Tick[] = [];
/** Adds one authored timeline tick; it never changes accounts or sends a message. */
function tick(id: string, title: string, lanes: readonly string[], producer: string, consumer: string, description: string, ids: readonly string[], refs: readonly SourceId[]) {
  ticks.push({id, number: ticks.length + 1, title, lanes, producer, consumer, description, views: ids, sources: refs});
}
tick('a', 'A has a saved conversation and unsent draft', ['A / lifetime 2', 'A cookie', 'A / lifetime 7', 'A previously verified'], 'useSession.confirmAccount', 'App keyed private tree', 'The two tabs share a jar, not memory, counters or drafts. Selected ledgers are documentation observations; public Session/AuthState objects are labeled separately.', ['context','a','scope-values'], ['scope','session','app','page','route']);
tick('pause', 'Contrast: ordinary visible-focus verification', ['A tree hidden, retained', 'A cookie unchanged', 'No transition', 'One coalesced /me'], 'focus / visible visibilitychange / persisted pageshow', 'useSession.restore', 'pauseAccount gates new dispatch without aborting A. Overlapping restore calls share the checking promise. Existing same-scope work can remain current. No reload, expiry renewal or unconditional history refresh.', ['paused'], ['scope','session','messages','list']);
tick('same', 'A confirms again: reuse the same lifetime', ['Same draft/cache/key', 'A cookie unchanged', 'No transition', 'Verified A, same expiry'], 'checkSession', 'confirmAccount(A)', 'The same scope reference becomes dispatchable. Deferred reads may resume, rather than fetching history on every focus.', ['me','a'], ['auth','scope','session','messages']);
tick('logout', 'Tab Two confirms logout first', ['A still local until notified', 'Deletion processed', 'A -> signedOut', 'Empty 204 verified'], 'api.auth.logout -> cookieChanged', 'useSession.signOut', 'Logout and later B login are separate transitions. Only the empty 204 confirms logout; uncertain failure retains the local view. Neither logout nor a hint retroactively cancels admitted work.', ['logout','hint'], ['auth','session','action']);
tick('invalidate', 'The hint invalidates synchronously', ['Lifetime 2 aborted', 'No usable A cookie', 'signedOut', 'Hint contains no identity'], 'listenForAccountChanges', 'invalidateAccount -> listeners -> React privacy reset', 'Remove active scope and increment generation before stale closures can dispatch. Abort its signal, clear selection/handoffs and unmount the private tree. Server-saved A records remain. Own, duplicate and malformed messages are ignored; received hints are not rebroadcast.', ['hint','invalid'], ['scope','app','session','work','list','messages']);
tick('signed-out', 'Tab One discovers signedOut', ['No private tree', 'No app cookie', 'signedOut', '401 AUTHENTICATION_REQUIRED'], 'fresh restore/checkSession', 'useSession signedOut branch', 'A hint alone never sets an identity. The source-authored /me 401 establishes signedOut here; generic 403, backend failure and malformed replies do not.', ['signed-out','out','unavailable'], ['http','auth','session']);
tick('b-login', 'Later, Tab Two confirms B login', ['Still no A lifetime', 'B cookie received', 'Fresh B lifetime 9', 'Validated login Session'], 'login -> cookieChanged', 'signIn -> invalidateAccount -> confirmAccount(B)', 'The browser processes Set-Cookie independently of JavaScript adoption. A later notification is a new identity-free event. Discarding a late result cannot reverse its cookie effect.', ['login'], ['auth','session','action']);
tick('b-discovery', 'Tab One invalidates again, then verifies B', ['Fresh B lifetime 4', 'B cookie', 'B', 'Fresh /me -> B'], 'notification -> restore', 'confirmAccount(B) -> new keyed tree', 'Generation 3 becomes 4 on the second received hint. No A selection, cache, message or draft transfers. A true invalidation followed by A rediscovery would also create a cleared lifetime.', ['me-b','b'], ['scope','session','app','work','messages','list']);
tick('stale', 'Late A results stay obsolete', ['B remains current', 'Browser jar independent', 'B', 'Check captured scope first'], 'scoped / streamChat / hook fences', 'captured lifetime validation', 'Old successes and unauthorized errors are both fenced before affecting B. A view-only abort is smaller than whole-account invalidation. Missing delivery eventually relies on focus/discovery, not an instant global guarantee.', ['stale'], ['http','chat','work','messages','list']);
tick('mismatch', 'Independent race: A request meets a B cookie', ['Captured A request', 'B authenticated cookie', 'Independent alternative', 'Principal B != expected A'], 'session authorizer -> resolveOwner', 'requireExpectedUser -> httpError', 'The expected-user header compares an already authenticated principal. It grants no identity or ownership; it remains optional for legacy callers. Only the exact validated 409 family invalidates a still-current captured scope. A stale A error cannot invalidate B.', ['captured-request','mismatch','history-mismatch'], ['expected','owner','authorizer','history','http']);
export const steps: readonly Tick[] = ticks;
