import type {ComponentId} from './components';

export const GOOGLE_REVIEW = {date: '2026-12-05', checkout: '314a2fd76db4637d29fac4d814e386b2d4301ae7', citation: 'aebde9509cc65dacce1dbf486d07347b1ebd4acf'} as const;
export const authSource = (path: string): string => `https://github.com/Alvin-Janton/SOC_BOT/blob/${GOOGLE_REVIEW.citation}/${path}`;
export const sources = {
  app: 'frontend/src/App.tsx', routing: 'frontend/src/routing.ts', departure: 'frontend/src/auth/useGoogleDeparture.ts',
  sessionUI: 'frontend/src/auth/useSession.ts', scope: 'frontend/src/auth/accountScope.ts', client: 'frontend/src/api/google.ts',
  browserAuth: 'frontend/src/api/auth.ts', browserHttp: 'frontend/src/api/http.ts', loginUI: 'frontend/src/pages/LoginPage.tsx',
  accountUI: 'frontend/src/pages/AccountPage.tsx', resultUI: 'frontend/src/pages/AuthResultPage.tsx',
  handler: 'infra/lambdas/frontend/auth/handler.ts', http: 'infra/lambdas/frontend/auth/http.ts',
  config: 'infra/lambdas/frontend/auth/config.ts', bff: 'infra/lambdas/frontend/auth/bff.ts',
  cognito: 'infra/lambdas/frontend/auth/cognito.ts', sessions: 'infra/lambdas/frontend/auth/sessions.ts',
  users: 'infra/lambdas/frontend/auth/user-state.ts', cookies: 'infra/lambdas/frontend/auth/cookies.ts', errors: 'infra/lambdas/frontend/auth/errors.ts',
  googleConfig: 'infra/lambdas/frontend/auth/google/config.ts', login: 'infra/lambdas/frontend/auth/google/login.ts',
  transactions: 'infra/lambdas/frontend/auth/google/oauth-transactions.ts', provider: 'infra/lambdas/frontend/auth/google/provider.ts',
  preSignup: 'infra/lambdas/frontend/auth/google/pre-signup.ts', linking: 'infra/lambdas/frontend/auth/google/linking.ts',
  linkState: 'infra/lambdas/frontend/auth/google/link-state.ts', linkProvider: 'infra/lambdas/frontend/auth/google/link-provider.ts',
  result: 'infra/lambdas/frontend/auth/google/browser-result.ts', guard: 'infra/lambdas/frontend/shared/origin-guard.ts',
  browser: 'infra/lambdas/frontend/shared/browser-request.ts', expected: 'infra/lambdas/frontend/shared/expected-user.ts',
  routes: 'infra/lambdas/frontend/shared/origin-routes.ts', authorizer: 'infra/lambdas/frontend/origin-authorizer/handler.ts',
  hosting: 'infra/lib/stacks/frontend/frontend-hosting.ts', api: 'infra/lib/stacks/frontend/frontend-api.ts',
  auth: 'infra/lib/stacks/frontend/frontend-auth.ts', stack: 'infra/lib/stacks/frontend/frontend-stack.ts',
  google: 'infra/lib/stacks/frontend/frontend-google-login.ts', originAccess: 'infra/lib/stacks/frontend/frontend-origin-access.ts',
} as const;
export type SourceId = keyof typeof sources;
export type Participant = ComponentId | 'google' | 'jwks' | 'secrets' | 'preSignup';
export type PhaseId = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
export const phases: readonly {id: PhaseId; branch: 'login' | 'linking'; title: string; summary: string}[] = [
  {id:'a',branch:'login',title:'Login departure',summary:'Already-provisioned federated account; no application session. Persist browser-bound proof before leaving.'},
  {id:'b',branch:'login',title:'Consume and verify',summary:'Confirm one owned consume, then verify Cognito proof and the canonical profile.'},
  {id:'c',branch:'login',title:'Session and return',summary:'Snapshot USER after provider proof; commit a session, then discover identity afresh.'},
  {id:'d',branch:'linking',title:'Independent linking start',summary:'Different native account and original session. Prove its password before direct Google departure.'},
  {id:'e',branch:'linking',title:'Link proof and fence',summary:'Consume, verify direct Google proof, recheck the original account/session and reserve ownership.'},
  {id:'f',branch:'linking',title:'Association and outcomes',summary:'One association dispatch; confirmed version revocation, or a retained fence and administrator review.'},
];

// Offline-calculated deterministic bytes/digests, not generated randomness or usable production proof.
export const fixtures = {
  "loginState": {
    "text": "AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8",
    "sha256": "ea866a757e4c38babfa8127cbe9a409d3e1f93a00ff1488ff735fcf917afffd0",
    "s256": "6oZqdX5MOLq_qBJ8vppAnT4fk6AP8UiP9zX8-Rev_9A"
  },
  "loginBinding": {
    "text": "BwgJCgsMDQ4PEBESExQVFhcYGRobHB0eHyAhIiMkJSY",
    "sha256": "4a3823dd1b2833570546fcd346525b01409e90b4d56d4dd58b444e5e5333e321",
    "s256": "Sjgj3RsoM1cFRvzTRlJbAUCekLTVbU3Vi0ROXlMz4yE"
  },
  "loginNonce": {
    "text": "Dg8QERITFBUWFxgZGhscHR4fICEiIyQlJicoKSorLC0",
    "sha256": "18fac76705197ac88df796ebe55bc5e610072dac6a657ddb5f14148b9b8ce7d0",
    "s256": "GPrHZwUZesiN95br5VvF5hAHLaxqZX3bXxQUi5uM59A"
  },
  "loginVerifier": {
    "text": "FRYXGBkaGxwdHh8gISIjJCUmJygpKissLS4vMDEyMzQ",
    "sha256": "5dcf3b00110892df98656dd8c06bad5ed0920e679a0b47c554113de63a03e6ac",
    "s256": "Xc87ABEIkt-YZW3YwGutXtCSDmeaC0fFVBE95joD5qw"
  },
  "loginAppToken": {
    "text": "HB0eHyAhIiMkJSYnKCkqKywtLi8wMTIzNDU2Nzg5Ojs",
    "sha256": "36a40e6183bf376dc93b476a89fb4b31ab88e844337711f68c7c8c8d615cbec3",
    "s256": "NqQOYYO_N23JO0dqiftLMauI6EQzdxH2jHyMjWFcvsM"
  },
  "linkState": {
    "text": "IyQlJicoKSorLC0uLzAxMjM0NTY3ODk6Ozw9Pj9AQUI",
    "sha256": "08863f8823b76edd746d1a7215ab0f731bfa1bacba60cd56ed110cc462634f0c",
    "s256": "CIY_iCO3bt10bRpyFasPcxv6G6y6YM1W7REMxGJjTww"
  },
  "linkBinding": {
    "text": "KissLS4vMDEyMzQ1Njc4OTo7PD0-P0BBQkNERUZHSEk",
    "sha256": "b5a82c1c6afaae4c2755899a196ab85c65473b7cf5cac91cb49e6c0351f3c259",
    "s256": "tagsHGr6rkwnVYmaGWq4XGVHO3z1yskctJ5sA1Hzwlk"
  },
  "linkNonce": {
    "text": "MTIzNDU2Nzg5Ojs8PT4_QEFCQ0RFRkdISUpLTE1OT1A",
    "sha256": "7ae045681ea61318d4f0ca3c6ddca233f56aea76a1cbe3f8ceadbba0f73a9187",
    "s256": "euBFaB6mExjU8Mo8bdyiM_Vq6nahy-P4zq27oPc6kYc"
  },
  "linkVerifier": {
    "text": "ODk6Ozw9Pj9AQUJDREVGR0hJSktMTU5PUFFSU1RVVlc",
    "sha256": "121926ccf1951d8cc3c09536dc7548644506b519cc42fa4e8ee7d1818140de50",
    "s256": "EhkmzPGVHYzDwJU23HVIZEUGtRnMQvpOjufRgYFA3lA"
  },
  "originalAppToken": {
    "text": "P0BBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWltcXV4",
    "sha256": "f2e355f63dc8cbf0814505fb9f35c81661cdedfe8c2587a38b7b3d9428f5fb77",
    "s256": "8uNV9j3Iy_CBRQX7nzXIFmHN7f6MJYeji3s9lCj1-3c"
  }
} as const;
const epoch = 1796472000;
export const fictionalTokens = {
  "login": {
    "header": {
      "alg": "RS256",
      "kid": "documentation-no-signing-key",
      "typ": "JWT"
    },
    "claims": {
      "sub": "aaaaaaaa-1111-4111-8111-000000000001",
      "iss": "https://cognito-idp.us-east-1.amazonaws.com/us-east-1_DocGoogle001",
      "aud": "docgoogleclient0001",
      "token_use": "id",
      "cognito:username": "Google_100000000000000000001",
      "email": "google-reader@example.invalid",
      "email_verified": true,
      "nonce": "Dg8QERITFBUWFxgZGhscHR4fICEiIyQlJicoKSorLC0",
      "identities": [
        {
          "providerName": "Google",
          "providerType": "Google",
          "userId": "100000000000000000001"
        }
      ],
      "iat": 1796472030,
      "exp": 1796475630
    },
    "token": "eyJhbGciOiJSUzI1NiIsImtpZCI6ImRvY3VtZW50YXRpb24tbm8tc2lnbmluZy1rZXkiLCJ0eXAiOiJKV1QifQ.eyJzdWIiOiJhYWFhYWFhYS0xMTExLTQxMTEtODExMS0wMDAwMDAwMDAwMDEiLCJpc3MiOiJodHRwczovL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tL3VzLWVhc3QtMV9Eb2NHb29nbGUwMDEiLCJhdWQiOiJkb2Nnb29nbGVjbGllbnQwMDAxIiwidG9rZW5fdXNlIjoiaWQiLCJjb2duaXRvOnVzZXJuYW1lIjoiR29vZ2xlXzEwMDAwMDAwMDAwMDAwMDAwMDAwMSIsImVtYWlsIjoiZ29vZ2xlLXJlYWRlckBleGFtcGxlLmludmFsaWQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwibm9uY2UiOiJEZzhRRVJJVEZCVVdGeGdaR2hzY0hSNGZJQ0VpSXlRbEppY29LU29yTEMwIiwiaWRlbnRpdGllcyI6W3sicHJvdmlkZXJOYW1lIjoiR29vZ2xlIiwicHJvdmlkZXJUeXBlIjoiR29vZ2xlIiwidXNlcklkIjoiMTAwMDAwMDAwMDAwMDAwMDAwMDAxIn1dLCJpYXQiOjE3OTY0NzIwMzAsImV4cCI6MTc5NjQ3NTYzMH0.UVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUQ"
  },
  "password": {
    "header": {
      "alg": "RS256",
      "kid": "documentation-password-no-key",
      "typ": "JWT"
    },
    "claims": {
      "sub": "bbbbbbbb-2222-4222-8222-000000000002",
      "iss": "https://cognito-idp.us-east-1.amazonaws.com/us-east-1_DocGoogle001",
      "aud": "docpasswordclient0001",
      "token_use": "id",
      "iat": 1796475600,
      "exp": 1796479200
    },
    "token": "eyJhbGciOiJSUzI1NiIsImtpZCI6ImRvY3VtZW50YXRpb24tcGFzc3dvcmQtbm8ta2V5IiwidHlwIjoiSldUIn0.eyJzdWIiOiJiYmJiYmJiYi0yMjIyLTQyMjItODIyMi0wMDAwMDAwMDAwMDIiLCJpc3MiOiJodHRwczovL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tL3VzLWVhc3QtMV9Eb2NHb29nbGUwMDEiLCJhdWQiOiJkb2NwYXNzd29yZGNsaWVudDAwMDEiLCJ0b2tlbl91c2UiOiJpZCIsImlhdCI6MTc5NjQ3NTYwMCwiZXhwIjoxNzk2NDc5MjAwfQ.UlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUg"
  },
  "link": {
    "header": {
      "alg": "RS256",
      "kid": "documentation-google-no-key",
      "typ": "JWT"
    },
    "claims": {
      "iss": "https://accounts.google.com",
      "aud": "000000000000-docgoogle.apps.googleusercontent.com",
      "azp": "000000000000-docgoogle.apps.googleusercontent.com",
      "sub": "100000000000000000002",
      "email": "native-reader@example.invalid",
      "email_verified": true,
      "nonce": "MTIzNDU2Nzg5Ojs8PT4_QEFCQ0RFRkdISUpLTE1OT1A",
      "iat": 1796475640,
      "exp": 1796479240
    },
    "token": "eyJhbGciOiJSUzI1NiIsImtpZCI6ImRvY3VtZW50YXRpb24tZ29vZ2xlLW5vLWtleSIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJodHRwczovL2FjY291bnRzLmdvb2dsZS5jb20iLCJhdWQiOiIwMDAwMDAwMDAwMDAtZG9jZ29vZ2xlLmFwcHMuZ29vZ2xldXNlcmNvbnRlbnQuY29tIiwiYXpwIjoiMDAwMDAwMDAwMDAwLWRvY2dvb2dsZS5hcHBzLmdvb2dsZXVzZXJjb250ZW50LmNvbSIsInN1YiI6IjEwMDAwMDAwMDAwMDAwMDAwMDAwMiIsImVtYWlsIjoibmF0aXZlLXJlYWRlckBleGFtcGxlLmludmFsaWQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwibm9uY2UiOiJNVEl6TkRVMk56ZzVPanM4UFQ0X1FFRkNRMFJGUmtkSVNVcExURTFPVDFBIiwiaWF0IjoxNzk2NDc1NjQwLCJleHAiOjE3OTY0NzkyNDB9.U1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTUw"
  }
} as const;

const iso = (seconds: number): string => new Date(seconds * 1000).toISOString();
const utc = (seconds: number): string => new Date(seconds * 1000).toUTCString();
const compact = (value: unknown): string => JSON.stringify(value);
const f = fixtures;
const origin = 'https://dgoogle-doc-only.cloudfront.net', table = 'SOC-BOT-DEV-AUTH-SESSIONS';
const pool = 'us-east-1_DocGoogle001', cognitoDomain = 'https://soc-bot-dev-000000000000-us-east-1.auth.us-east-1.amazoncognito.com';
const client = 'docgoogleclient0001', passwordClient = 'docpasswordclient0001';
const linkClient = '000000000000-docgoogle.apps.googleusercontent.com';
const loginUri = `${origin}/api/auth/google/callback`, linkUri = `${origin}/api/auth/link/google/callback`;
const secretArn = 'arn:aws:secretsmanager:us-east-1:000000000000:secret:SOC-BOT-DEV-GOOGLE-OAUTH-Doc123';
const secret = {clientId: linkClient, clientSecret: 'DOCUMENTATION_ONLY_NOT_A_GOOGLE_CREDENTIAL'};
const loginSub = fictionalTokens.login.claims.sub, nativeSub = fictionalTokens.password.claims.sub;
const nativeUsername = 'cccccccc-3333-4333-8333-000000000003', googleSub = fictionalTokens.link.claims.sub;
const nativeEmail = fictionalTokens.link.claims.email, version = 7;
const loginSessionTime = epoch + 32, linkTime = epoch + 3600, originalTime = epoch + 1800;
const expires = loginSessionTime + 43200, linkExpires = linkTime + 300;
const attemptId = 'dddddddd-4444-4444-8444-000000000004';
const req = (n: number): string => `eeeeeeee-5555-4555-8555-${String(n).padStart(12,'0')}`;
const form = (value: Record<string,string>): string => new URLSearchParams(value).toString();
const authConfig = {userPoolId: pool, clientId: passwordClient, sessionTableName: table, sessionLifetimeSeconds:43200, sameSite:'Lax'};
const googleConfig = {clientId:client,domain:cognitoDomain,redirectUri:loginUri,linking:{secretArn,redirectUri:linkUri}};
const configuration = {auth:authConfig,account:'000000000000',apiId:'docgoogleapi',stage:'dev',browserOrigin:origin,google:googleConfig};
const sessionCookie = (token: string): string => `__Host-soc_bot_session=${token}`;
const flowCookie = (name: string, value: string, expiry: number, max: number): string => `${name}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${max}; Expires=${utc(expiry)}`;
const clear = (name: string): string => flowCookie(name,'',0,0);
const oauthSet = flowCookie('__Host-soc_bot_oauth',f.loginBinding.text,epoch+600,600);
const linkSet = flowCookie('__Host-soc_bot_google_link',f.linkBinding.text,linkExpires,298);
const appSet = flowCookie('__Host-soc_bot_session',f.loginAppToken.text,expires,43200);
const originalCookie = sessionCookie(f.originalAppToken.text);
const oauthCookie = `__Host-soc_bot_oauth=${f.loginBinding.text}`;
const linkCookie = `${originalCookie}; __Host-soc_bot_google_link=${f.linkBinding.text}`;
const loginUser = {PK:`USER#${loginSub}`,entity_type:'USER_AUTH_STATE',sub:loginSub,session_version:version,disabled:false};
const nativeUser = {PK:`USER#${nativeSub}`,entity_type:'USER_AUTH_STATE',sub:nativeSub,session_version:version,disabled:false};
const nativeNext = {...nativeUser,session_version:version+1};
const loginSession = {PK:`SESSION#${f.loginAppToken.sha256}`,entity_type:'AUTH_SESSION',sub:loginSub,session_version:version,created_at:loginSessionTime,expires_at:expires};
const originalSession = {PK:`SESSION#${f.originalAppToken.sha256}`,entity_type:'AUTH_SESSION',sub:nativeSub,session_version:version,created_at:originalTime,expires_at:originalTime+43200};
const originalProof = {sub:nativeSub,expiresAt:originalSession.expires_at,sessionKey:originalSession.PK,sessionVersion:version,createdAt:originalTime};
const loginTransaction = {PK:`OAUTH#${f.loginState.sha256}`,entity_type:'OAUTH_TRANSACTION',purpose:'google_login',provider:'Google',
  browser_binding_hash:f.loginBinding.sha256,nonce_hash:f.loginNonce.sha256,pkce_verifier:f.loginVerifier.text,client_id:client,redirect_uri:loginUri,created_at:epoch,expires_at:epoch+600};
const linkTransaction = {PK:`OAUTH_LINK#${f.linkState.sha256}`,entity_type:'OAUTH_TRANSACTION',purpose:'google_link',provider:'Google',attempt_id:attemptId,
  browser_binding_hash:f.linkBinding.sha256,nonce_hash:f.linkNonce.sha256,pkce_verifier:f.linkVerifier.text,client_id:linkClient,redirect_uri:linkUri,
  destination_sub:nativeSub,local_username:nativeUsername,email_hash:'',source_session_key:originalSession.PK,session_version:version,
  session_created_at:originalTime,session_expires_at:originalSession.expires_at,proof_started_at:linkTime,created_at:linkTime+2,expires_at:linkExpires};
// These two text hashes are calculated offline with the same UTF-8 SHA-256 convention as the other fixtures.
const emailHash = '0e5504cb935ad20044fcde29fefc348128783fcf003af4302a9ace4d7d337ebc', providerHash = 'b3945db7aa23d3f994a0dcbb6b3f7934f783a2fb8bcd3df62205dd6e42312cc6';
linkTransaction.email_hash = emailHash;
const pending = {PK:`LINK_GUARD#${nativeSub}`,entity_type:'GOOGLE_LINK_GUARD',destination_sub:nativeSub,attempt_id:attemptId,request_id:req(30),phase:'PENDING',created_at:linkTime+2,expires_at:linkExpires};
const dispatched = {PK:pending.PK,entity_type:pending.entity_type,destination_sub:nativeSub,attempt_id:attemptId,request_id:req(40),created_at:pending.created_at,phase:'DISPATCHED',google_subject_hash:providerHash};
const owner = {PK:`GOOGLE_OWNER#${providerHash}`,entity_type:'GOOGLE_LINK_OWNER',destination_sub:nativeSub,attempt_id:attemptId,google_subject_hash:providerHash,phase:'DISPATCHED'};
const completed = {...dispatched,phase:'COMPLETED'}, linkedOwner = {...owner,phase:'LINKED'};
const profile = {Username:fictionalTokens.login.claims['cognito:username'],Enabled:true,UserStatus:'EXTERNAL_PROVIDER',UserAttributes:[
  {Name:'sub',Value:loginSub},{Name:'email',Value:fictionalTokens.login.claims.email},{Name:'email_verified',Value:'true'},
  {Name:'identities',Value:compact(fictionalTokens.login.claims.identities)}]};
const nativeProfile = {Username:nativeUsername,Enabled:true,UserStatus:'CONFIRMED',UserAttributes:[
  {Name:'sub',Value:nativeSub},{Name:'email',Value:nativeEmail},{Name:'email_verified',Value:'true'}]};
const linkedProfile = {...nativeProfile,UserAttributes:[...nativeProfile.UserAttributes,{Name:'identities',Value:compact([
  {userId:googleSub,providerName:'Google',providerType:'Google',primary:'false'}])}]};
const local = {sub:nativeSub,username:nativeUsername,email:nativeEmail};
const loginParams = {response_type:'code',client_id:client,redirect_uri:loginUri,identity_provider:'Google',scope:'openid email profile',
  state:f.loginState.text,nonce:f.loginNonce.text,code_challenge:f.loginVerifier.s256,code_challenge_method:'S256'};
const linkParams = {response_type:'code',client_id:linkClient,redirect_uri:linkUri,scope:'openid email profile',
  state:f.linkState.text,nonce:f.linkNonce.text,code_challenge:f.linkVerifier.s256,code_challenge_method:'S256',prompt:'select_account'};
const authorize = `${cognitoDomain}/oauth2/authorize?${form(loginParams)}`;
const linkAuthorize = `https://accounts.google.com/o/oauth2/v2/auth?${form(linkParams)}`;
const loginCode = 'DOCUMENTATION-LOGIN-CODE-ONLY', linkCode = 'DOCUMENTATION-LINK-CODE-ONLY';
const loginQuery = {state:f.loginState.text,code:loginCode};
const directQuery = {state:f.linkState.text,code:linkCode,iss:'https://accounts.google.com'};
const loginExchange = {grant_type:'authorization_code',client_id:client,redirect_uri:loginUri,code:loginCode,code_verifier:f.loginVerifier.text};
const directExchange = {grant_type:'authorization_code',code:linkCode,client_id:linkClient,client_secret:secret.clientSecret,redirect_uri:linkUri,code_verifier:f.linkVerifier.text};

/** Full chosen response; Set-Cookie stays an independent multi-value header, never comma-joined. */
function redirect(statusCode:302|303,location:string,cookies:readonly string[]) {
  return {statusCode,headers:{Location:location,'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'},
    ...(cookies.length?{multiValueHeaders:{'Set-Cookie':cookies}}:{}),body:'',isBase64Encoded:false};
}
const loginRedirect = redirect(302,authorize,[oauthSet]);
const loginResult = redirect(303,'/auth/result?outcome=login_complete',[appSet,clear('__Host-soc_bot_oauth')]);
const linkResult = redirect(303,'/auth/result?outcome=link_complete',[clear('__Host-soc_bot_session'),clear('__Host-soc_bot_google_link')]);
const get = (PK:string) => ({TableName:table,Key:{PK},ConsistentRead:true});
/** Mirrors the exact source field order and conditional names; no SDK or auth module executes. */
function exact(item:Record<string,unknown>) {
  const entries=Object.entries(item).filter(([name])=>name!=='PK');
  return {ConditionExpression:entries.map((_,i)=>`#f${i} = :v${i}`).join(' AND '),
    ExpressionAttributeNames:Object.fromEntries(entries.map(([name],i)=>[`#f${i}`,name])),
    ExpressionAttributeValues:Object.fromEntries(entries.map(([,value],i)=>[`:v${i}`,value]))};
}
const consume = (item:Record<string,unknown>) => ({TableName:table,Key:{PK:item.PK},...exact(item),ReturnValues:'ALL_OLD'});
/** Selected source-session/USER prerequisites, with a concrete clock for each command. */
function checks(now:number) {
  const session=exact(originalSession),user=exact({entity_type:'USER_AUTH_STATE',sub:nativeSub,session_version:version,disabled:false});
  return [{ConditionCheck:{TableName:table,Key:{PK:originalSession.PK},...session,
    ConditionExpression:`${session.ConditionExpression} AND #expiry > :now`,ExpressionAttributeNames:{...session.ExpressionAttributeNames,'#expiry':'expires_at'},ExpressionAttributeValues:{...session.ExpressionAttributeValues,':now':now}}},
  {ConditionCheck:{TableName:table,Key:{PK:nativeUser.PK},...user,ConditionExpression:`${user.ConditionExpression} AND attribute_not_exists(expires_at)`}}];
}
const startCommand={ClientRequestToken:'11111111-aaaa-4aaa-8aaa-000000000001',TransactItems:[...checks(linkTime+2),
  {Put:{TableName:table,Item:pending,ConditionExpression:'attribute_not_exists(PK)'}},{Put:{TableName:table,Item:linkTransaction,ConditionExpression:'attribute_not_exists(PK)'}}]};
const prepareCommand={ClientRequestToken:'22222222-aaaa-4aaa-8aaa-000000000002',TransactItems:[...checks(linkTime+42),
  {Put:{TableName:table,Item:dispatched,...exact(pending)}},{Put:{TableName:table,Item:owner,ConditionExpression:'attribute_not_exists(PK)'}}]};
const userMatch=exact(nativeUser);
const finishCommand={ClientRequestToken:'33333333-aaaa-4aaa-8aaa-000000000003',TransactItems:[{Update:{TableName:table,Key:{PK:nativeUser.PK},...userMatch,
  ConditionExpression:`${userMatch.ConditionExpression} AND attribute_not_exists(expires_at)`,UpdateExpression:'SET #version = :next',
  ExpressionAttributeNames:{...userMatch.ExpressionAttributeNames,'#version':'session_version'},ExpressionAttributeValues:{...userMatch.ExpressionAttributeValues,':next':version+1}}},
  {Put:{TableName:table,Item:completed,...exact(dispatched)}},{Put:{TableName:table,Item:linkedOwner,...exact(owner)}}]};
const sessionCommand={ClientRequestToken:'44444444-aaaa-4aaa-8aaa-000000000004',TransactItems:[{ConditionCheck:{TableName:table,Key:{PK:loginUser.PK},
  ConditionExpression:'#type = :type AND #sub = :sub AND #version = :version AND #disabled = :disabled AND attribute_not_exists(expires_at)',
  ExpressionAttributeNames:{'#type':'entity_type','#sub':'sub','#version':'session_version','#disabled':'disabled'},
  ExpressionAttributeValues:{':type':'USER_AUTH_STATE',':sub':loginSub,':version':version,':disabled':false}}},
  {Put:{TableName:table,Item:loginSession,ConditionExpression:'attribute_not_exists(PK)'}}]};
/** Complete authored consumed-envelope fixture, not every AWS/browser-added transport field. */
function event(path:string,method:string,cookie?:string,query:Record<string,string>|null=null,body:string|null=null,n=1) {
  const h:Record<string,string>={'Sec-Fetch-Mode':method==='GET'?'navigate':'cors','Sec-Fetch-Dest':method==='GET'?'document':'empty',
    'Sec-Fetch-Site':query?'cross-site':'same-origin','X-Soc-Bot-Origin':'DocumentationOnlyOriginProof000000000000000000000000000000000000'};
  if(cookie)h.Cookie=cookie;
  if(method==='POST'){h.Origin=origin;h.Accept='application/json';h['Content-Type']='application/json';h['X-Soc-Bot-Expected-User']=nativeSub;}
  return {resource:path,path,httpMethod:method,headers:h,multiValueHeaders:null,pathParameters:null,queryStringParameters:query,
    multiValueQueryStringParameters:query?Object.fromEntries(Object.entries(query).map(([k,v])=>[k,[v]])):null,stageVariables:null,
    requestContext:{accountId:'000000000000',apiId:'docgoogleapi',stage:'dev',httpMethod:method,resourcePath:path,requestId:req(n),authorizer:{principalId:'cloudfront-origin'}},body,isBase64Encoded:false};
}
const loginStartEvent=event('/api/auth/google/start','GET');
const loginCallbackEvent=event('/api/auth/google/callback','GET',oauthCookie,loginQuery,null,10);
const linkStartEvent=event('/api/auth/link/google/start','POST',originalCookie,null,compact({currentPassword:'DocumentationOnlyNativePassword!000'}),30);
const linkCallbackEvent=event('/api/auth/link/google/callback','GET',linkCookie,directQuery,null,40);
const publicSession={userId:loginSub,expiresAt:iso(expires)};
const meResponse={statusCode:200,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Type':'application/json; charset=utf-8'},body:compact(publicSession),isBase64Encoded:false};
const signedOutResponse={statusCode:401,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Type':'application/json; charset=utf-8'},
  body:compact({error:{code:'AUTHENTICATION_REQUIRED',message:'Authentication required.'},requestId:req(60)}),isBase64Encoded:false};

export interface DataView {readonly title:string;readonly boundary:string;readonly format:'json'|'typescript'|'text';readonly text:string}
const examples:Record<string,DataView>={};
/** Registers a complete, inert display value; no fetch, storage, credential signing or verification occurs. */
function view(id:string,title:string,boundary:string,value:unknown,format:DataView['format']='json') {
  examples[id]={title,boundary,format,text:format==='json'?JSON.stringify(value,null,2):String(value)};return id;
}
const domain='Complete selected domain return; undefined optional properties are absent. Authored success, not execution of this fixture.';
const command='Complete chosen command input including every condition/map. Documentation reconstruction, never sent to an SDK.';
const response='Complete chosen response payload, excluding SDK metadata; optional absent service fields stay absent.';
const ledgerBoundary='Documentation-only selected state ledger: chosen records/cookies/UI and a conversation projection, not the whole database or cookie jar. HttpOnly values are observer fixtures, inaccessible to browser JavaScript. ui=null means the React application is not mounted during full-page provider/callback navigation; it is not an AuthState member.';
view('login-context','Login context, clock and proof separation','Complete documentation scenario/configuration; not actual deployed settings.',{configuration,
  activation:'Illustrative enabled dev only; demo and local Vite do not activate this example.',fixtures:{state:f.loginState,binding:f.loginBinding,nonce:f.loginNonce,verifier:f.loginVerifier,appToken:f.loginAppToken},
  clock:{start:iso(epoch),callback:iso(epoch+30),session:iso(loginSessionTime),sessionExpires:iso(expires),providerExpires:iso(epoch+3630)},
  account:'Already-provisioned eligible federated profile; enabled USER already exists; no application cookie. No pre-signup trigger is invented on this ordinary return.',
  uriRoles:{googleToCognito:`${cognitoDomain}/oauth2/idpresponse`,cognitoToApplication:loginUri,directGoogleLinking:linkUri,staticBrowserResult:`${origin}/auth/result`}});
view('link-context','Independent linking context','Different native password account and original session; not a continuation or merge of the Google-first account.',{configuration,nativeProfile,nativeUser,originalSession,
  credentials:secret,credentialRead:{SecretId:secretArn,VersionStage:'AWSCURRENT'},fixtures:{state:f.linkState,binding:f.linkBinding,nonce:f.linkNonce,verifier:f.linkVerifier,originalAppToken:f.originalAppToken},
  clock:{originalSession:iso(originalTime),proofStarts:iso(linkTime),persist:iso(linkTime+2),callback:iso(linkTime+40),proofExpires:iso(linkExpires)},
  prerequisite:'No historical/manual links; reconcile future out-of-band links before using this application flow.'});
const conversation=(sub:string)=>({conversationId:sub===loginSub?'doc-google-conversation-001':'doc-native-conversation-002',owner:sub,title:'Documentation-owned existing conversation'});
/** Makes explicit observer state while preserving each branch's pre-existing owner/conversation. */
function ledger(id:string,branch:'login'|'linking',changes:Record<string,unknown>) {
  return view(id,'Selected state: '+id,ledgerBoundary,{user:branch==='login'?loginUser:nativeUser,session:branch==='login'?null:originalSession,
    oauthTransaction:null,linkGuard:null,providerOwner:null,cookies:{application:branch==='login'?null:originalCookie,loginBinding:null,linkBinding:null},
    ui:{status:branch==='login'?'signedOut':'signedIn',location:branch==='login'?'/login':'/account',departureLocked:false},conversation:conversation(branch==='login'?loginSub:nativeSub),...changes});
}
ledger('login-before','login',{});
ledger('login-persisted','login',{oauthTransaction:loginTransaction,ui:null,browserLocation:'/api/auth/google/start'});
ledger('login-away','login',{oauthTransaction:loginTransaction,cookies:{application:null,loginBinding:oauthCookie,linkBinding:null},ui:null,browserLocation:'external federation boundary'});
ledger('login-consumed','login',{cookies:{application:null,loginBinding:oauthCookie,linkBinding:null},ui:null,browserLocation:'/api/auth/google/callback'});
ledger('login-stored','login',{session:loginSession,cookies:{application:null,loginBinding:oauthCookie,linkBinding:null},ui:null,browserLocation:'/api/auth/google/callback'});
ledger('login-returned','login',{session:loginSession,cookies:{application:sessionCookie(f.loginAppToken.text),loginBinding:null,linkBinding:null},ui:{status:'checking',location:'/auth/result',departureLocked:false}});
ledger('login-ready','login',{session:loginSession,cookies:{application:sessionCookie(f.loginAppToken.text),loginBinding:null,linkBinding:null},ui:{status:'signedIn',location:'/',departureLocked:false}});
ledger('link-before','linking',{});
ledger('link-pending','linking',{oauthTransaction:linkTransaction,linkGuard:pending});
ledger('link-away','linking',{oauthTransaction:linkTransaction,linkGuard:pending,cookies:{application:originalCookie,loginBinding:null,linkBinding:`__Host-soc_bot_google_link=${f.linkBinding.text}`},ui:null,browserLocation:'direct Google authorization boundary'});
ledger('link-consumed','linking',{linkGuard:pending,cookies:{application:originalCookie,loginBinding:null,linkBinding:`__Host-soc_bot_google_link=${f.linkBinding.text}`},ui:null,browserLocation:'/api/auth/link/google/callback'});
ledger('link-dispatched','linking',{linkGuard:dispatched,providerOwner:owner,cookies:{application:originalCookie,loginBinding:null,linkBinding:`__Host-soc_bot_google_link=${f.linkBinding.text}`},ui:null,browserLocation:'/api/auth/link/google/callback'});
ledger('link-completed','linking',{ui:null,browserLocation:'/api/auth/link/google/callback',cookies:{application:originalCookie,loginBinding:null,linkBinding:`__Host-soc_bot_google_link=${f.linkBinding.text}`},user:nativeNext,linkGuard:completed,providerOwner:linkedOwner});
ledger('link-cleaned','linking',{ui:null,browserLocation:'/api/auth/link/google/callback',cookies:{application:originalCookie,loginBinding:null,linkBinding:`__Host-soc_bot_google_link=${f.linkBinding.text}`},user:nativeNext,providerOwner:linkedOwner});
ledger('link-returned','linking',{user:nativeNext,providerOwner:linkedOwner,cookies:{application:null,loginBinding:null,linkBinding:null},ui:{status:'signedOut',location:'/auth/result',departureLocked:false}});

view('departure','Explicit Google departure','Complete selected call arguments and resulting local lock state; documentation facts, not a browser API return.',{destination:'/api/auth/google/start',mountedGeneration:0,currentGeneration:0,movingBefore:false,movingAfter:true,developmentPreview:false});
view('navigation','Top-level login GET','Complete authored viewer request; browser/platform-added headers outside this named boundary.',{method:'GET',url:`${origin}/api/auth/google/start`,headers:{'Sec-Fetch-Mode':'navigate','Sec-Fetch-Dest':'document','Sec-Fetch-Site':'same-origin'},body:null});
view('start-event','Login start integration fixture','Complete authored consumed REST envelope. Origin-only principal is not a session identity.',loginStartEvent);
const startAuthorizer={...loginStartEvent,type:'REQUEST',methodArn:'arn:aws:execute-api:us-east-1:000000000000:docgoogleapi/dev/GET/api/auth/google/start',requestContext:{accountId:'000000000000',apiId:'docgoogleapi',stage:'dev',httpMethod:'GET',resourcePath:'/api/auth/google/start',requestId:req(1)}};
view('origin-event','Login start REQUEST fixture','Complete chosen authorizer envelope; no body at this boundary.',Object.fromEntries(Object.entries(startAuthorizer).filter(([key])=>!['body','isBase64Encoded'].includes(key))));
view('origin-setup','OriginConfiguration',domain,{secretArn:'arn:aws:secretsmanager:us-east-1:000000000000:secret:SOC-BOT-DEV-FRONTEND-ORIGIN-TOKEN-Doc123',methodArn:startAuthorizer.methodArn.replace('/api/auth/google/start','/api/health'),account:'000000000000',apiId:'docgoogleapi',stage:'dev',googleEnabled:true});
view('origin-policy','Exact-method origin Allow',domain,{principalId:'cloudfront-origin',policyDocument:{Version:'2012-10-17',Statement:[{Action:'execute-api:Invoke',Effect:'Allow',Resource:startAuthorizer.methodArn}]}});
view('origin-secret-read','Origin guard secret read',command,{SecretId:'arn:aws:secretsmanager:us-east-1:000000000000:secret:SOC-BOT-DEV-FRONTEND-ORIGIN-TOKEN-Doc123',VersionStage:'AWSCURRENT'});
view('origin-secret','Origin proof chosen SecretString payload',response,{SecretString:loginStartEvent.headers['X-Soc-Bot-Origin'],VersionStages:['AWSCURRENT']});
view('parsed-start','Parsed signed-out start',domain,{route:'google-start'});
view('signed-out','requireSignedOut success','Void return, not JSON null. No usable application cookie/session is present.','undefined (void)','typescript');
view('login-put','Persist OAUTH transaction',command,{TableName:table,Item:loginTransaction,ConditionExpression:'attribute_not_exists(PK)'});
view('login-transaction','Stored login transaction','Complete OAUTH_TRANSACTION item; hashes are over UTF-8 token text.',loginTransaction);
view('login-attempt','Login start transaction return',domain,{state:f.loginState.text,nonce:f.loginNonce.text,binding:f.loginBinding.text,challenge:f.loginVerifier.s256,expiresAt:epoch+600});
view('login-params','Decoded Cognito authorize parameters','Complete authored URL parameter map, not a separately sent JSON body.',loginParams);
view('login-url','Encoded Cognito authorize URL','Complete inert Location text; never a clickable sign-in link.',authorize,'text');
view('login-302','Login 302 with separate binding cookie','Complete AuthHttpResponse from start(). Browser handles HttpOnly cookie; React cannot inspect it.',loginRedirect);
view('federation','Cognito-mediated external boundary','Complete selected URI-role facts, NOT an exhaustive provider login/consent transcript.',{appToCognito:authorize,googleToCognito:`${cognitoDomain}/oauth2/idpresponse`,cognitoToApp:`${loginUri}?${form(loginQuery)}`,alreadyProvisionedProfile:true,preSignupRequiredOnThisReturn:false});
view('pre-signup','Conditional new-profile lookup','Complete chosen AdminGetUser command only for a separate new-external-profile branch.',{UserPoolId:pool,Username:fictionalTokens.login.claims.email});
view('pre-signup-result','New-profile collision decisions','Documentation branch outcomes; no trigger is executed for the chosen existing-profile return.',[
  {observation:'UserNotFoundException',decision:'permit new external profile'},
  {observation:'enabled canonical profile with same verified Google identity',decision:'permit same trusted identity'},
  {observation:'unlinked native account, wrong identity, malformed result or lookup uncertainty',decision:'deny creation; never merge by email'}]);
view('callback-event','Cognito callback REST envelope','Complete authored consumed callback fixture; both bounded query maps agree, no body/Origin invented.',loginCallbackEvent);
view('parsed-callback','Parsed Cognito callback',domain,{route:'google-callback',cookieHeader:oauthCookie,query:loginQuery});
view('login-get','Strong login transaction read',command,get(loginTransaction.PK));
view('login-get-result','Selected Get Item payload',response,{Item:loginTransaction});
view('login-delete','Exact conditional login consume',command,consume(loginTransaction));
view('login-old','Selected Delete ALL_OLD payload',response,{Attributes:loginTransaction});
view('login-exchange-params','Decoded Cognito code form','Complete authored form parameter map; no client secret for this dedicated public Cognito client.',loginExchange);
view('login-exchange','Cognito token POST','Complete chosen RequestInit representation; URL separate, signal is a display-only expression.',`{
  url: "${cognitoDomain}/oauth2/token",
  method: "POST",
  redirect: "error",
  signal: authRequestOptions(budget, 6000).abortSignal,
  headers: {"Content-Type":"application/x-www-form-urlencoded","Accept":"application/json"},
  body: ${JSON.stringify(form(loginExchange))}
}`,'typescript');
view('login-token','Cognito token response',response,{id_token:fictionalTokens.login.token,token_type:'Bearer'});
view('login-jwt','Decoded fictional Cognito ID token','Complete header/claims/signature-bearing text. Invalid signature, no key exists. Real verifier rejects it; next success shape is authored independently.',fictionalTokens.login);
view('login-jwks','Cognito JWKS location','Fixed-pool key retrieval location; display text only, no fetched key body invented.',`https://cognito-idp.us-east-1.amazonaws.com/${pool}/.well-known/jwks.json`,'text');
view('profile-get','Canonical federated profile lookup',command,{UserPoolId:pool,Username:profile.Username});
view('profile','Chosen canonical federated profile',response,profile);
view('login-identity','Verified login identity',domain,{sub:loginSub,tokenExpiresAt:fictionalTokens.login.claims.exp});
view('user-read','Read existing USER metadata',command,get(loginUser.PK));
view('login-user','Existing enabled USER','Complete chosen USER_AUTH_STATE item; main path does not initialize or change it.',loginUser);
view('user-initialize','Conditional first-use alternative',command,{TableName:table,Item:{...loginUser,session_version:1},ConditionExpression:'attribute_not_exists(PK)'});
view('snapshot','Trusted version snapshot','Complete display-only process-local capability. Captured after Google verification; JSON cannot forge its Symbol.',`{
  sub: "${loginSub}",
  sessionVersion: 7,
  [trustedSnapshot]: true
}`,'typescript');
view('session-put','Atomic session creation',command,sessionCommand);
view('session-record','Stored application session','Complete selected AUTH_SESSION item; provider tokens and opaque bearer absent.',loginSession);
view('created-session','CreatedAuthSession',domain,{token:f.loginAppToken.text,sub:loginSub,createdAt:loginSessionTime,expiresAt:expires});
view('login-result','Login 303 complete proxy response','Independent app Set-Cookie and OAuth deletion cookie; empty response body.',loginResult);
view('login-viewer','Login viewer redirect','Complete authored application HTTP response fixture, not every CDN-added header.',{status:303,headers:loginResult.headers,multiValueHeaders:loginResult.multiValueHeaders,bodyBytes:[]});
view('result-hint','Literal hint, clean URL and discovery','Complete selected documentation transition, not a runtime object or identity proof.',{received:`${origin}/auth/result?outcome=login_complete`,hint:'login_complete',cleaned:`${origin}/auth/result`,restoreOnMount:false,explicitRestore:'oauthRestore',before:{status:'checking'}});
view('me-fetch','Fresh session discovery Fetch options','Complete authored final RequestInit; browser supplies Cookie independently, signal display-only.',`{
  url: "/api/auth/me",
  headers: new Headers({"Accept":"application/json"}),
  signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30000)]),
  credentials: "same-origin",
  cache: "no-store",
  redirect: "error"
}`,'typescript');
const meEvent=event('/api/auth/me','GET',sessionCookie(f.loginAppToken.text),null,null,20);
meEvent.headers['Sec-Fetch-Mode']='cors';meEvent.headers['Sec-Fetch-Dest']='empty';
view('me-event','Fresh /me REST integration fixture','Complete selected ordinary GET envelope, distinct from OAuth top-level callbacks.',meEvent);
view('session-get','Strong SESSION Get',command,get(loginSession.PK));
view('session-resolve','Internal resolved AuthSession',domain,{sub:loginSub,expiresAt:expires});
view('me-response','Public /me AuthHttpResponse','No Set-Cookie, renewal or provider token.',meResponse);
view('ready','Confirmed browser AuthState','Complete selected union member after generation-guarded discovery; scope bookkeeping separate.',{status:'signedIn',session:publicSession});
view('scope','Selected scope bookkeeping','Display-only private React/process values, not persisted auth JSON.',`{
  generation: 1,
  userId: "${loginSub}",
  verified: true,
  signal: new AbortController().signal
}`,'typescript');
view('login-failures','Login stop-point outcomes','Full authored examples for branches, not continuations of the chosen successful timeline.',{
  unowned:redirect(303,'/auth/result?outcome=login_failed',[]),
  ownedFailure:redirect(303,'/auth/result?outcome=login_failed',[clear('__Host-soc_bot_oauth')]),
  signedInRace:redirect(303,'/auth/result?outcome=sign_out_required',[clear('__Host-soc_bot_oauth')]),
  ownedCancellation:redirect(303,'/auth/result?outcome=login_cancelled',[clear('__Host-soc_bot_oauth')])});
view('discovery-limits','Hint/discovery decisions','Selected UI facts, not backend mutation evidence.',[
  {hint:'login_complete',discovery:{status:'signedOut'},automaticWorkspace:false},
  {hint:'login_complete',discovery:{status:'unavailable',message:'Authentication is temporarily unavailable.'},automaticWorkspace:false},
  {hint:'neutral',discovery:{status:'signedIn',session:publicSession},automaticWorkspace:false}]);
view('link-fetch','Explicit scoped linking Fetch','Complete authored final RequestInit; password and URL remain transient.',`{
  url: "/api/auth/link/google/start",
  method: "POST",
  signal: AbortSignal.any([scope.signal, AbortSignal.timeout(30000)]),
  headers: new Headers({"Accept":"application/json","Content-Type":"application/json","X-Soc-Bot-Expected-User":"${nativeSub}"}),
  body: ${JSON.stringify(compact({currentPassword:'DocumentationOnlyNativePassword!000'}))},
  credentials: "same-origin",
  cache: "no-store",
  redirect: "error"
}`,'typescript');
view('link-start-event','Link-start REST integration fixture','Complete chosen POST envelope with browser Origin, app cookie and expected-user comparison.',linkStartEvent);
view('link-start-parsed','Parsed linking start',domain,{route:'google-link-start',input:{currentPassword:'DocumentationOnlyNativePassword!000'},expectedUser:nativeSub,cookieHeader:originalCookie,invalidCookie:false});
view('original-reads','Strong original-session/USER reads','Complete ordered chosen command inputs; reads are separate, not atomic snapshot.',[get(originalSession.PK),get(nativeUser.PK)]);
view('original-records','Original session and enabled USER','Complete selected existing records, no credential returned to browser.',{session:originalSession,user:nativeUser});
view('original-proof','AuthSessionProof',domain,originalProof);
view('native-get','Initial canonical native lookup',command,{UserPoolId:pool,Username:nativeSub});
view('native-profile','Eligible native profile',response,nativeProfile);
view('local','LocalLinkAccount',domain,local);
view('password-command','Fresh application-password proof',command,{AuthFlow:'USER_PASSWORD_AUTH',ClientId:passwordClient,AuthParameters:{USERNAME:nativeUsername,PASSWORD:'DocumentationOnlyNativePassword!000'}});
view('password-token','Selected InitiateAuth response payload',response,{AuthenticationResult:{IdToken:fictionalTokens.password.token}});
view('password-jwt','Fictional password-client ID token','Complete non-verifying token fixture; verified-success shape is authored separately.',fictionalTokens.password);
view('password-proof','VerifiedCognitoIdentity for linking',domain,{sub:nativeSub,tokenExpiresAt:fictionalTokens.password.claims.exp});
view('native-reread','Canonical username reread',command,{UserPoolId:pool,Username:nativeUsername});
view('credential-get','Exact credential AWSCURRENT read',command,{SecretId:secretArn,VersionStage:'AWSCURRENT'});
view('credential-result','Fictional chosen secret response',response,{SecretString:compact(secret)});
view('credential','Parsed fictional credential value','Complete chosen two-field value; invented, never read from Secrets Manager.',secret);
view('pending-get','Strong destination-guard lookup',command,get(pending.PK));
view('absent','Absent Get payload','Complete chosen Get payload with Item absent; not an item containing null.',{});
view('link-start-command','Atomic linking start',command,startCommand);
view('link-transaction','Stored OAUTH_LINK proof','Complete transaction; expiry is min(password-proof start + 300, original session expiry).',linkTransaction);
view('pending','Stored PENDING destination guard','Complete expiring guard, still releasable only by matching attempt/owner.',pending);
view('link-attempt','Link-state start return',domain,{transaction:linkTransaction,state:f.linkState.text,nonce:f.linkNonce.text,binding:f.linkBinding.text,challenge:f.linkVerifier.s256});
view('link-params','Decoded direct Google authorization parameters','Complete chosen parameter map; distinct client/callback/nonce/verifier, prompt is not guaranteed reauthentication.',linkParams);
view('link-url','Encoded direct Google authorization URL','Complete inert text; never an outbound link or browser action.',linkAuthorize,'text');
const startResponse={statusCode:200,headers:{'Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff'},
  multiValueHeaders:{'Set-Cookie':[linkSet]},body:compact({authorizationUrl:linkAuthorize,expiresAt:iso(linkExpires)}),isBase64Encoded:false};
view('link-start-response','Link start 200 JSON proxy','Complete result: URL/expiry in JSON and independent binding cookie; no server 302.',startResponse);
view('link-body','Parsed link start JSON','Complete two-field browser contract, validates URL/expiry before immediate departure.',{authorizationUrl:linkAuthorize,expiresAt:iso(linkExpires)});
view('link-callback-event','Direct Google callback envelope','Complete chosen consumed fixture, including direct-only exact iss and agreeing query maps.',linkCallbackEvent);
view('link-parsed','Parsed direct callback',domain,{route:'google-link-callback',cookieHeader:linkCookie,query:{state:f.linkState.text,code:linkCode}});
view('link-read','Strong link transaction read',command,get(linkTransaction.PK));
view('link-delete','Exact conditional link consume',command,consume(linkTransaction));
view('link-old','Link Delete ALL_OLD payload',response,{Attributes:linkTransaction});
view('direct-form','Decoded direct token form','Complete authored form map; exact credential is server-only in this fictional display.',directExchange);
view('direct-exchange','Direct Google token POST','Complete chosen RequestInit representation; no redirects or mutation retries.',`{
  url: "https://oauth2.googleapis.com/token",
  method: "POST",
  redirect: "error",
  signal: authRequestOptions(budget, 4000).abortSignal,
  headers: {"Content-Type":"application/x-www-form-urlencoded","Accept":"application/json"},
  body: ${JSON.stringify(form(directExchange))}
}`,'typescript');
view('direct-token','Direct Google token response',response,{id_token:fictionalTokens.link.token,token_type:'Bearer'});
view('direct-jwt','Decoded fictional direct Google ID token','Complete non-verifying header/claims/signature string. No actual key/signature verification; selected next return is authored.',fictionalTokens.link);
view('google-jwks','Fixed Google JWKS endpoint','Complete inert endpoint text; not fetched by this site.','https://www.googleapis.com/oauth2/v3/certs','text');
view('google-identity','Verified direct identity',domain,{sub:googleSub,email:nativeEmail});
view('owner-get','Strong provider ownership lookup',command,get(owner.PK));
view('standalone','Standalone Google-profile absence lookup',command,{UserPoolId:pool,Username:`Google_${googleSub}`});
view('not-found','Definitive profile absence','Only this authored exception permits this lookup to proceed; not a successful empty profile.','UserNotFoundException','text');
view('prepare','Atomic dispatch preparation',command,prepareCommand);
view('dispatched','Non-TTL DISPATCHED guard','Complete persisted guard, no expires_at. Uncertainty cannot release it.',dispatched);
view('owner','Non-TTL provider reservation','Complete GOOGLE_LINK_OWNER item; reservation is not association confirmation.',owner);
view('association','Single AdminLinkProviderForUser dispatch',command,{UserPoolId:pool,DestinationUser:{ProviderName:'Cognito',ProviderAttributeValue:nativeUsername},SourceUser:{ProviderName:'Google',ProviderAttributeName:'Cognito_Subject',ProviderAttributeValue:googleSub}});
view('association-response','Selected association response payload','Complete chosen empty service payload; no association fields returned, SDK metadata excluded.',{});
view('linked-profile','Canonical association readback',response,linkedProfile);
view('finish','Atomic version increment and completion',command,finishCommand);
view('completed','COMPLETED guard','Complete confirmed guard; cleanup may still be pending.',completed);
view('linked-owner','LINKED ownership record','Complete durable owner; native subject remains unchanged.',linkedOwner);
view('next-user','USER after confirmed revocation','Complete USER item; disablement preserved, old SESSION physically remains.',nativeNext);
view('cleanup','Owner-matched completed-guard cleanup',command,{TableName:table,Key:{PK:completed.PK},...exact(completed)});
view('cleanup-ok','releaseCompleted result',domain,true);
view('link-result','Link completion 303','Complete proxy; app and link cookies cleared only after confirmed association/revocation.',linkResult);
view('link-return-ui','Link hint and discovery','Complete selected transition, not independent provider/revocation verification.',{received:`${origin}/auth/result?outcome=link_complete`,hint:'link_complete',cleaned:`${origin}/auth/result`,state:{status:'signedOut'},automaticLogin:false});
view('signed-out-me','Fresh absent-cookie /me response','Complete AuthHttpResponse; no deletion cookie needed when Cookie absent.',signedOutResponse);
view('noop-cleanup','Matching PENDING cleanup',command,{TableName:table,Key:{PK:pending.PK},...exact({entity_type:'GOOGLE_LINK_GUARD',destination_sub:nativeSub,attempt_id:attemptId,phase:'PENDING'})});
view('noop','Alternative already-linked outcome','Complete selected alternative observer facts plus the full callback proxy; not a new runtime response schema.',{
  before:{canonical:linkedProfile,user:nativeUser,session:originalSession,guard:pending,providerOwner:{...linkedOwner,attempt_id:'ffffffff-6666-4666-8666-000000000006'}},
  after:{canonical:linkedProfile,user:nativeUser,session:originalSession,guard:null,providerOwner:{...linkedOwner,attempt_id:'ffffffff-6666-4666-8666-000000000006'}},
  response:redirect(303,'/auth/result?outcome=link_already_linked',[clear('__Host-soc_bot_google_link')]),
  associationCalls:0,versionIncrements:0,applicationCookie:originalCookie,
  interpretation:'Alternative prior application-created link to this same native account; successful matching PENDING cleanup is selected here. No new link or revocation is inferred from the browser hint.'});
view('link-stop','Link failure and cancellation examples','Complete selected proxies; unowned input cannot clear another valid app session.',{
  unowned:redirect(303,'/auth/result?outcome=link_failed',[]),
  ownedCancellation:redirect(303,'/auth/result?outcome=link_cancelled',[clear('__Host-soc_bot_google_link')]),
  conflict:redirect(303,'/auth/result?outcome=link_conflict',[clear('__Host-soc_bot_google_link')]),
  unavailable:redirect(303,'/auth/result?outcome=unavailable',[clear('__Host-soc_bot_google_link')])});
view('unknown','Prepare or association unconfirmed','Complete bounded alternative observer facts, not an automatic recovery protocol.',{
  prepareMayHaveCommitted:[{guard:pending,owner:null},{guard:dispatched,owner}],associationMayHaveCommitted:true,
  response:redirect(303,'/auth/result?outcome=link_unconfirmed',[clear('__Host-soc_bot_google_link')]),
  retainIfPresent:{guard:dispatched,owner},action:'Stop for administrator review; no automatic retry, release or repair.'});
view('partial','Association confirmed, revocation unconfirmed','Complete selected possible observer state; transaction may have committed despite uncertainty.',{
  canonical:linkedProfile,possibleBookkeeping:[{user:nativeUser,guard:dispatched,owner},{user:nativeNext,guard:completed,owner:linkedOwner}],
  response:redirect(303,'/auth/result?outcome=link_revocation_unconfirmed',[clear('__Host-soc_bot_session'),clear('__Host-soc_bot_google_link')]),
  action:'Retain reconciliation state; other sessions may remain usable. No rerun or version adoption.'});
view('cleanup-pending','Confirmed completion with cleanup pending','Complete selected observer state and successful return; no extra increment.',{user:nativeNext,session:originalSession,guard:completed,owner:linkedOwner,response:linkResult,cleanupResult:false});
view('contradiction','Hint is not backend proof','Complete selected browser outcomes, independently discovered.',[
  {hint:'link_complete',discovery:{status:'signedIn',session:{userId:nativeSub,expiresAt:iso(originalSession.expires_at)}},interpretation:'Contradiction: association/revocation not independently confirmed by this page.'},
  {hint:'link_already_linked',discovery:{status:'signedIn',session:{userId:nativeSub,expiresAt:iso(originalSession.expires_at)}},interpretation:'No-op notice, not a new association or revocation.'}]);
export const views:Readonly<Record<string,DataView>>=examples;

export interface WalkStep {readonly id:string;readonly number:number;readonly phase:PhaseId;readonly title:string;readonly from:Participant;readonly to:Participant;
  readonly kind:'request'|'response'|'logical';readonly producer:string;readonly consumer:string;readonly description:string;readonly input:readonly string[];readonly output:readonly string[];
  readonly before:string;readonly after:string;readonly state:string;readonly sources:readonly SourceId[];readonly alternative?:boolean;readonly context?:string}
const register:WalkStep[]=[];
/** Keeps ordinal assignment separate from stable step/object identities. All entries describe authored source paths only. */
function step(id:string,phase:PhaseId,title:string,from:Participant,to:Participant,kind:WalkStep['kind'],producer:string,consumer:string,description:string,
  input:readonly string[],output:readonly string[],before:string,after:string,sources:readonly SourceId[],alternative=false,context?:string) {
  register.push({id,number:register.length+1,phase,title,from,to,kind,producer,consumer,description,input,output,before,after,
    state:before===after?'Selected state unchanged at this boundary.':`Selected observer ledger: ${before} → ${after}.`,sources,alternative,context});
}

step('login-depart','a','Choose signed-out Google login','browser','browser','logical','LoginPage → useGoogleDeparture.depart','window.location.assign',
  'Explicit Continue with Google checks the mounted account generation and departure lock. Local Vite refuses navigation. This authored dev timeline starts signed out; memory-only drafts are lost on full-page departure, saved conversations are not.',
  ['departure'],['navigation'],'login-before','login-before',['loginUI','departure','scope','app','routing','googleConfig','stack'],false,'login-context');
step('login-forward','a','Forward the start through CloudFront','browser','cloudfront','request','Browser navigation','CloudFront /api/*',
  'Top-level same-origin GET is forwarded uncached with the distribution-owned origin proof. No application credential is manufactured by CloudFront. Auth routes remain origin-only at admission.',
  ['navigation'],['origin-event'],'login-before','login-before',['hosting','api','originAccess','routes']);
step('login-origin','a','Validate the origin-authorizer invocation','api','authorizer','request','API Gateway REQUEST authorizer','configuration → createOriginGuard if needed → guard → policy',
  'Validate configuration and exact route/invocation, then create or reuse the origin guard. The next cold-cache step reads the secret; only after comparison can the exact-method Allow be returned. No user session is resolved here.',
  ['origin-event'],['origin-setup'],'login-before','login-before',['authorizer','guard','routes']);
step('origin-key','a','Cold-cache origin-secret read','authorizer','secrets','request','createOriginGuard','Secrets Manager GetSecretValue',
  'Page-local external service lane: Secrets Manager is absent from frozen geometry. The selected response is wholly fictional. This distribution proof is distinct from the Google OAuth client credential read later.',
  ['origin-secret-read'],['origin-secret','origin-policy'],'login-before','login-before',['guard']);
step('login-parse','a','Parse the origin-authorized start','api','auth','request','auth.handler → authHttpConfiguration','parseAuthHttpRequest → createGoogleLogin.start',
  'Validate account/API/stage/principal, exact route, empty body/no query, optional agreeing browser Origin and top-level navigate/document metadata. Signed-out start is not a password login POST.',
  ['start-event'],['parsed-start','signed-out'],'login-before','login-before',['handler','http','browser','config','bff','cookies','errors']);
step('login-store','a','Persist one ten-minute OAuth proof','auth','sessions','request','transactions.start','PutCommand',
  'requireSignedOut precedes start. Four independent 32-byte values supply state, browser binding, nonce and verifier. Persist hashes/purpose/client/redirect and verifier before returning a redirect; conditional or uncertain write does not authorize departure.',
  ['login-put'],['login-transaction','login-attempt'],'login-before','login-persisted',['transactions','login']);
step('login-redirect','a','Return binding cookie and Cognito Location','auth','browser','response','createGoogleLogin.start → redirect','Browser redirect handling',
  '302 plus a separate ten-minute HttpOnly binding cookie. The app session is still absent. The full encoded URL and decoded map show S256 and the dedicated Google-only Cognito client; React never receives the binding through JSON.',
  ['login-attempt','login-params'],['login-url','login-302'],'login-persisted','login-away',['login','transactions','google']);
step('federation','a','Cross the Cognito/Google federation boundary','cognito','google','request','Cognito-mediated federation','Google, then Cognito /oauth2/idpresponse',
  'External provider boundary, not an exhaustive consent/password transcript. Google returns to Cognito, then Cognito returns its code to the application callback. An existing Google session may satisfy authorization without a consent screen; cancellation is not thereby exercised.',
  ['login-url'],['federation'],'login-away','login-away',['google','provider','preSignup']);
step('new-profile','a','Conditional new-profile collision gate','preSignup','cognito','logical','PreSignUp_ExternalProvider only on creation','Exact-pool AdminGetUser by normalized email',
  'Alternative creation branch, not invoked on every return or on this already-provisioned profile. Only definitive UserNotFoundException permits a new profile; a same trusted canonical Google identity can pass. Native collision, wrong provider, malformed result and uncertainty deny. Matching email never silently merges accounts.',
  ['pre-signup'],['pre-signup-result'],'login-away','login-away',['preSignup','provider'],true);
step('login-callback','b','Receive the bound Cognito callback','browser','auth','request','CloudFront → origin-only authorizer → auth.handler','parseAuthHttpRequest → googleCallbackQuery',
  'Both query maps must agree; one bounded state and exactly code or error. No duplicate multi-value, contradictory map or unknown key. Cross-site callback metadata is route-specific; normal Cognito callback does not accept direct-Google iss. Platform-added context is outside this consumed-envelope fixture.',
  ['callback-event'],['parsed-callback'],'login-away','login-away',['http','handler','authorizer']);
step('login-read','b','Strongly read and validate login ownership','auth','sessions','request','transactions.consume','GetCommand',
  'Check key, purpose, provider, client, redirect, binding digest and creation/expiry. Missing, foreign, expired, replayed or rotated proof cannot authorize exchange. Ownership affects only permission to clear this OAuth cookie, never another app session.',
  ['parsed-callback','login-get'],['login-get-result'],'login-away','login-away',['transactions']);
step('login-consume','b','Confirm exact one-time consume','auth','sessions','request','transactions.consume','DeleteCommand with ALL_OLD',
  'Compare every stored non-key field and require the returned exact record to remain unexpired. Unknown/failed delete stops before exchange; it is not permission to retry redemption. Durable transaction removal precedes provider work.',
  ['login-delete'],['login-old'],'login-away','login-consumed',['transactions']);
step('login-race','b','Repeat the signed-out check before exchange','auth','auth','logical','callback → requireSignedOut','bff.resolveSession',
  'A usable session that appeared during departure is not silently replaced. Malformed cookie/backend failure cannot become signed-out proof. Owned access_denied is cancellation only after consume and this check. Chosen main branch still has no app session.',
  ['parsed-callback'],['signed-out'],'login-consumed','login-consumed',['login','bff','sessions']);
step('login-exchange','b','Redeem once at the Cognito token endpoint','auth','cognito','request','verifyGoogleLogin → exchangeCode','Cognito /oauth2/token',
  'One deadline-bound POST, redirects rejected, no exchange retries; bounded body and ID token. This public Cognito client uses its verifier, not the direct Google client secret. Full form text and decoded parameters are separate representations.',
  ['login-exchange-params','login-exchange'],['login-token'],'login-consumed','login-consumed',['provider']);
step('login-verify','b','Verify dedicated-client ID-token proof','auth','jwks','request','CognitoJwtVerifier.verify plus bounded key cache','Fixed-pool JWKS and nonce/claims checks',
  'Real source verifies signature/pool/issuer/audience/token_use, current expiry, nonce hash, verified email and exactly one Google identity. These complete example tokens are intentionally non-verifying; the displayed success is authored, never derived by executing them.',
  ['login-token','login-jwt'],['login-jwks'],'login-consumed','login-consumed',['provider']);
step('login-canonical','b','Read back the canonical federated profile','auth','cognito','request','verifyGoogleLogin','AdminGetUser',
  'Enabled EXTERNAL_PROVIDER or CONFIRMED, no unsupported MFA, exact username/sub, verified normalized email and Google provider subject must agree. A valid-looking token or matching email alone cannot establish this result.',
  ['profile-get'],['profile','login-identity'],'login-consumed','login-consumed',['provider']);
step('login-user','c','Provision only genuine USER absence','auth','sessions','request','callback → users.readForProvisioning','Strong USER read',
  'Chosen USER already exists and remains version 7. If genuinely absent, a create-only version-one initialization is conditional; only confirmed initializer conflict permits one strong reread. Malformed records are not reset. The alternative command is shown, not executed on this path.',
  ['user-read'],['login-user','user-initialize'],'login-consumed','login-consumed',['login','users']);
step('login-snapshot','c','Capture the enabled version after Google proof','auth','auth','logical','users.readForAuthentication','TrustedAuthenticationContext',
  'Unlike W01, Google verification precedes this trusted snapshot. It is process-local and Symbol-marked. Session insertion still requires this original observed version, rather than adopting a later revocation version.',
  ['login-identity','login-user'],['snapshot'],'login-consumed','login-consumed',['login','users']);
step('login-session','c','Condition-check USER and insert SESSION','auth','sessions','request','sessions.create','TransactWriteCommand',
  'Check subject/token expiry and snapshot. One stable command/client request token survives bounded SDK retries. Condition-check enabled original version and absent TTL field, insert fresh session only if key absent. An uncertain write cannot issue a success cookie.',
  ['session-put'],['session-record','created-session'],'login-consumed','login-stored',['sessions','users']);
step('login-result','c','Deliver 303 with app and deletion cookies','auth','browser','response','googleBrowserResult(login_complete)','Gateway/CloudFront → browser',
  'Only confirmed persistence permits the fixed twelve-hour app cookie. Clear the independent OAuth cookie. Provider token expiry is earlier and unrelated; provider tokens remain request-local. Lost/late cookie delivery is uncertain, not proof nothing committed.',
  ['created-session'],['login-result','login-viewer'],'login-stored','login-returned',['login','result','cookies','hosting']);
step('login-hint','c','Snapshot hint, then remove the query','browser','browser','logical','App → AuthResultPage.resultHint','replaceState → oauthRestore',
  'App suppresses ordinary initial restore at /auth/result. Snapshot one literal bounded allowlisted hint, immediately clean URL, invalidate old local scope and discover afresh. Encoded/duplicate/extra/fragment-bearing hints stay neutral. No necessary duplicate mount check is invented.',
  ['result-hint'],['me-fetch'],'login-returned','login-returned',['app','routing','resultUI','sessionUI']);
step('login-discover','c','Fresh /me resolves cookie-backed identity','browser','auth','request','checkSession → origin-only admission → requireSession','SESSION and USER strong reads',
  'Ordinary GET rules apply, not callback navigation rules. Only current shape/creation/expiry/version/disablement proof establishes a session. No provider call, TTL reliance, initialization or renewal. Coalescing/generation guards suppress stale responses.',
  ['me-event','session-get','user-read'],['session-resolve','me-response'],'login-returned','login-returned',['browserAuth','browserHttp','handler','http','bff','sessions','sessionUI']);
step('login-ready','c','Confirm account scope and open workspace','browser','browser','logical','useSession.restore → confirmAccount','AuthResultPage effect → open(/)',
  'Only login_complete plus confirmed signedIn discovery automatically opens the workspace. A forged hint could coincide with an independently valid session but cannot create it. Peer notification follows fresh confirmation, not the hint. Existing conversation owner remains unchanged.',
  ['me-response'],['ready','scope'],'login-returned','login-ready',['resultUI','sessionUI','scope','app']);
step('login-stops','c','Compare owned failure and unknown discovery','auth','browser','response','handler/googleFailureResult','Fixed hints, then independent browser discovery',
  'Alternative stops: invalid/unowned callback clears no other app session; owned failure/cancellation can clear only its binding. Signed-in race asks sign-out. Failed token/canonical proof or changed configuration stops. A hint plus signedOut or unavailable does not confirm login. Browser Back/bfcache unlocking/rediscovery is distinct from owned provider cancellation; cancellation remains unexercised in the dated observation.',
  ['parsed-callback'],['login-failures','discovery-limits'],'login-consumed','login-consumed',['handler','result','resultUI','departure','sessionUI','errors'],true);
step('link-submit','d','Start an independent native-account link','browser','auth','request','AccountPage.startLink → startGoogleLink','Scoped POST → parseAuthHttpRequest',
  'Different eligible native account and original valid session. Explicit currentPassword is the application password. Scoped expected-user header is comparison metadata, never authority. POST JSON start differs from login GET/302; no automatic linking based on email.',
  ['link-fetch','link-start-event'],['link-start-parsed'],'link-before','link-before',['accountUI','client','browserHttp','http','expected','linking'],false,'link-context');
step('link-session','d','Resolve the exact original session','auth','sessions','request','sessionProof → resolveProof','Strong SESSION and USER reads',
  'Read cookie-selected original key and enabled matching version. Expected-user must agree. Record full key/sub/version/creation/expiry for later comparison; another cookie for the same user is not an acceptable replacement.',
  ['original-reads'],['original-records','original-proof'],'link-before','link-before',['linking','sessions','expected']);
step('link-native','d','Read the eligible native profile','auth','cognito','request','provider.local(original.sub, original.sub)','AdminGetUser',
  'Require enabled native CONFIRMED account, verified email, bounded canonical username and no unsupported MFA. No Google-first password enrollment or conversation ownership transfer.',
  ['native-get'],['native-profile','local'],'link-before','link-before',['linkProvider']);
step('link-password','d','Prove the current application password','auth','cognito','request','linking.start → authenticate','Password client InitiateAuth and ID-token verification',
  'Start the five-minute proof clock before authentication. Require token subject equal original session subject and current expiry. Provider tokens stay request-local; the complete fictional password token does not actually verify.',
  ['password-command'],['password-token','password-jwt','password-proof'],'link-before','link-before',['linking','cognito']);
step('link-recheck','d','Reread the same session and native profile','auth','sessions','request','sessionProof, then provider.local','Same original-session coordinates and canonical email/username',
  'Clock does not reset. Check key, sub, version, createdAt/expiresAt and fresh identity expiry; reread exact canonical username/email. These are sequential checks, not a cross-service atomic guarantee.',
  ['original-reads','native-reread'],['original-proof','local'],'link-before','link-before',['linking','sessions','linkProvider']);
step('link-secret','d','Read only the exact AWSCURRENT credential','auth','secrets','request','readGoogleLinkCredentials','Secrets Manager GetSecretValue',
  'Separate external callout lane. Only enabled dev linking has exact-secret AWSCURRENT access. Chosen SecretString is wholly invented; strict two-field parsing rejects binary/oversized/malformed values. Rotation can invalidate an in-flight attempt.',
  ['credential-get'],['credential-result','credential'],'link-before','link-before',['linkProvider','auth','google']);
step('link-start','d','Reserve PENDING and store linking proof atomically','auth','sessions','request','state.start: read guard, then transact','Original session/USER conditions plus two Put operations',
  'Chosen guard is absent. A validated expired PENDING may instead be conditionally replaced; DISPATCHED/COMPLETED cannot expire automatically. Expires at min(proof start + 300, original session expiry), not persist time + 300. One stable command token across SDK retries.',
  ['pending-get','absent','link-start-command'],['pending','link-transaction','link-attempt'],'link-before','link-pending',['linkState']);
step('link-start-response','d','Return 200 JSON and a separate link cookie','auth','browser','response','linkResponse','startGoogleLink validation',
  'Complete two-field authorizationUrl/expiresAt JSON, binding cookie Max-Age 298 at proof-start + 2. No server 302 and no new app session. Frontend bounds URL to fixed Google authorize endpoint and expiry before immediate departure; response uncertainty stops reuse.',
  ['link-attempt','link-params'],['link-start-response','link-body'],'link-pending','link-away',['linking','linkState','client']);
step('link-depart','d','Leave directly for Google','browser','google','request','useGoogleDeparture.depart(destination, scope)','Google /o/oauth2/v2/auth',
  'Check lock and current verified scope; full-page navigation keeps authorization URL transient. Direct Google flow uses its own client, callback and proofs; no intermediate Cognito profile creation. prompt=select_account does not guarantee another password/consent screen.',
  ['link-body'],['link-url'],'link-away','link-away',['departure','accountUI','client','linkProvider']);
step('link-callback','e','Parse direct Google return and optional iss','browser','auth','request','Google browser return → origin-only handler','googleCallbackQuery(directGoogle=true)',
  'Direct callback alone permits optional iss exactly https://accounts.google.com; absent compatible. Empty/duplicate/conflicting values fail. It is not signed issuer verification. Both query maps agree; state/code/error/body/header bounds remain.',
  ['link-callback-event'],['link-parsed'],'link-away','link-away',['http','handler']);
step('link-consume','e','Confirm owned linking consume','auth','sessions','request','state.consume → read → onOwned → Delete','Exact OAUTH_LINK ALL_OLD',
  'Validate browser binding, redirect, schema and expiry; compare every stored field and exact unexpired ALL_OLD before exchange. Unknown delete cannot permit redemption. Owned pending cleanup may be attempted; unowned callback has no cookie-clearing permission.',
  ['link-read','link-transaction','link-delete'],['link-old'],'link-away','link-consumed',['linkState','linking']);
step('link-original','e','Revalidate original proof before any exchange','auth','sessions','request','sessionProof → requireLinkSession','Original key/subject/version/creation/expiry',
  'Replacement/expired/revoked original session stops. Only after this proof may owned access_denied count as cancellation. No account switch, application-cookie replacement or proof deadline renewal.',
  ['link-parsed','original-reads'],['original-proof'],'link-consumed','link-consumed',['linking','linkState']);
step('direct-exchange','e','Read credential again and exchange directly','auth','google','request','readGoogleLinkCredentials → verifyGoogleLinkCode','Google token endpoint',
  'Re-read exact AWSCURRENT; client ID must match transaction. One fixed endpoint/deadline/PKCE POST, redirects rejected and no retry. The complete chosen form contains server-only fictional client secret, never browser persistence.',
  ['credential-get','credential','direct-form','direct-exchange'],['direct-token'],'link-consumed','link-consumed',['linkProvider']);
step('direct-verify','e','Verify direct Google claims and nonce','auth','jwks','request','JwtVerifier and fixed Google JWKS','RS256/issuer/audience/azp/time/nonce/email checks',
  'Require supported issuer, exact audience and any azp, current exp/iat within transaction clock, nonce hash and verified email. Google subject is not native Cognito sub. The sample signature is intentionally invalid; the separate success return is source-shaped fiction.',
  ['direct-jwt','direct-token'],['google-jwks','google-identity'],'link-consumed','link-consumed',['linkProvider']);
step('link-owner','e','Match fresh native email, owner and original session','auth','sessions','request','provider.local → state.owner → sessionProof','Fresh canonical proof plus strong owner read',
  'Recorded email hash, native verified email and Google verified email agree. Owner must be absent or LINKED to this destination; another owner/unresolved reservation conflicts. No historical/manual links under prerequisite. Future out-of-band changes require reconciliation.',
  ['native-reread','google-identity','owner-get'],['local','absent','original-proof'],'link-consumed','link-consumed',['linking','linkProvider','linkState']);
step('link-noop','e','Alternative: exact link already exists','auth','browser','response','local.googleSub === identity.sub → releasePending','link_already_linked',
  'Independent alternative: the freshly read native profile already has this exact Google association. Release only the matching PENDING guard, clear linking cookie only, no association dispatch, no USER increment and no app-cookie clear. Cleanup failure stays pending; notice alone does not prove association.',
  ['linked-profile','noop-cleanup'],['noop'],'link-consumed','link-consumed',['linking','linkState','result'],true);
step('standalone-absence','e','Require definite standalone-profile absence','auth','cognito','request','requireAbsentGoogleProfile, then latest local/session checks','AdminGetUser(Google_<sub>)',
  'Chosen new-link path: only UserNotFoundException permits progress. Lookup failures or any standalone profile stop. This is not a reverse lookup for all historical manual links. Then reread canonical profile and exact original session and reserve callback budget.',
  ['standalone','native-reread','original-reads'],['not-found','local','original-proof'],'link-consumed','link-consumed',['linking','linkProvider']);
step('link-prepare','e','Install nonexpiring dispatch and provider fences','auth','sessions','request','state.prepare → read guard → transact','Original session/USER checks, exact guard replacement, owner create-only',
  'Require matching PENDING attempt/owner/expiry and unchanged original session. Atomically remove guard TTL by replacing it with DISPATCHED and reserve provider hash. Unknown prepare may have committed: never release or infer absence. Confirmed conditional conflict never dispatches.',
  ['pending','prepare'],['dispatched','owner'],'link-consumed','link-dispatched',['linkState','linking']);
step('link-associate','f','Dispatch one Google-to-native association','auth','cognito','request','provider.link','AdminLinkProviderForUser',
  'One non-retried mutation with trusted Google subject and native canonical username. No unlink/delete/merge or user-selected destination. A successful service response is followed by canonical verification, not treated as cross-service atomic completion.',
  ['association'],['association-response'],'link-dispatched','link-dispatched',['linkProvider','linking']);
step('link-readback','f','Verify the canonical association','auth','cognito','request','provider.verifyAssociation','AdminGetUser exact destination',
  'Require canonical username/sub and unique Google association match. Linking parser accepts booleans or exact strings true/false only; primary true, malformed/ambiguous/conflicting entries reject. Absent primary remains allowed; missing identities is not successful association verification.',
  ['native-reread'],['linked-profile'],'link-dispatched','link-dispatched',['linkProvider']);
step('link-finish','f','Confirm version revocation and bookkeeping','auth','sessions','request','readForProvisioning → state.finish','USER Update plus COMPLETED/LINKED Puts',
  'Read fresh USER and compare every stored field, preserve disablement, increment once together with matching dispatch/owner records. A higher version from another actor is not proof. Old SESSION stays physically stored but later admission rejects version 7 against 8; admitted investigations are not cancelled.',
  ['finish','original-records'],['next-user','completed','linked-owner'],'link-dispatched','link-completed',['linkState','users','linking']);
step('link-cleanup','f','Best-effort matching completed-guard cleanup','auth','sessions','request','state.releaseCompleted','Exact DeleteCommand',
  'Only the matching COMPLETED guard is removed; durable LINKED owner stays. Failure does not hide confirmed association/revocation, repeat increment or authorize freeing another owner.',
  ['cleanup'],['cleanup-ok'],'link-completed','link-cleaned',['linkState','linking']);
step('link-result','f','Return link completion and clear two cookies','auth','browser','response','googleBrowserResult(link_complete)','Fixed 303 browser result',
  'Confirmed new association and revocation permit app and linking deletion cookies. Native sub, disablement and pre-existing conversation ownership remain. Clearing this browser cookie alone is not proof all stored sessions were removed.',
  ['next-user','linked-owner'],['link-result'],'link-cleaned','link-returned',['linking','result','cookies']);
step('link-discover','f','Discover signed-out state and require deliberate sign-in','browser','auth','request','AuthResultPage → oauthRestore → checkSession','Fresh /me then browser result view',
  'Static hint is immediately removed; fresh absent-cookie /me confirms signedOut. No automatic new login or linking retry. A still-active session with link_complete is an explicit contradiction; link_already_linked plus signedIn is no proof of a new link.',
  ['me-fetch','link-return-ui'],['signed-out-me','contradiction'],'link-returned','link-returned',['resultUI','sessionUI','browserAuth','http','handler']);
step('link-stop','f','Alternative: reject, cancel or stop before dispatch','auth','browser','response','Owned cleanup and googleFailureResult','Fixed link/browser hints',
  'Missing/expired/foreign/replayed binding, contradictory queries, wrong/replaced session, rotated credential/config or failed claims stop. Provider/owner conflict stays distinct. Owned cancellation requires consume and original-session proof; unowned input never clears a valid app session. Outcome hints retain only the cookie authority actually earned.',
  ['link-parsed','noop-cleanup'],['link-stop'],'link-consumed','link-consumed',['http','linking','handler','result','linkState'],true);
step('link-unknown','f','Alternative: prepare or association outcome unknown','auth','sessions','logical','dispatchPrepared fence','Retained guard/owner; administrator review',
  'Prepare may already have committed even without a confirmed response. After preparation, uncertain association/deadline stops with link_unconfirmed, retaining app cookie and durable fences if present. No TTL or automatic retry/repair frees a DISPATCHED reservation. No executable recovery recipe is provided.',
  ['prepare','association'],['unknown'],'link-dispatched','link-dispatched',['linking','linkState'],true);
step('link-partial','f','Alternative: association known, revocation unknown','auth','browser','response','associationConfirmed → GoogleLinkError','link_revocation_unconfirmed',
  'Canonical association is confirmed but USER/bookkeeping completion is not. Clear owned app/link cookies, retain reconciliation state; other sessions may still work. Do not infer failure or success from a later version, free owners or repeat association.',
  ['linked-profile','finish'],['partial'],'link-dispatched','link-dispatched',['linking','linkState','handler'],true);
step('link-cleanup-pending','f','Alternative: completion known, cleanup pending','auth','browser','response','finish confirmed; releaseCompleted returned false','Successful link_complete with retained matching guard',
  'The COMPLETED/LINKED pair and version increment were confirmed. Cleanup failure does not convert this into unknown association/revocation and must not trigger another increment. Stop repair decisions at the administrator boundary.',
  ['cleanup'],['cleanup-pending'],'link-completed','link-completed',['linking','linkState'],true);
export const steps:readonly WalkStep[]=register;
