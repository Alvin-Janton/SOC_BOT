/** Reviewed discovery metadata only. No application imports, source bodies or runtime records. */
export const review = {date: '2026-12-10', revision: '049434d2d043b2e9e5c9bbc59960fd02cc6524c7'} as const;
export type Domain = 'Infrastructure' | 'Frontend' | 'Lambda' | 'Glue' | 'Developer Scripts' | 'Evaluation';
export type Language = 'TypeScript' | 'JavaScript' | 'Python' | 'CSS';
export type SymbolKind = 'Interface' | 'Type alias' | 'Schema declaration' | 'Class' | 'Function' | 'Method' | 'Component';
export interface RelatedDoc { readonly label: string; readonly href: string }
export interface ModuleEntry {
  readonly id: string; readonly kind: 'Module'; readonly path: string; readonly name: string;
  readonly domain: Domain; readonly language: Language; readonly description: string;
  readonly sourceHash: string; readonly candidateCount: number; readonly indexedCount: number;
  readonly docs: readonly RelatedDoc[];
}
export interface SymbolEntry {
  readonly id: string; readonly moduleId: string; readonly kind: SymbolKind; readonly path: string;
  readonly name: string; readonly scope: string; readonly qualifiedName: string; readonly domain: Domain;
  readonly language: Language; readonly description: string; readonly visibility: string;
  readonly locations: readonly number[]; readonly docs: readonly RelatedDoc[];
}
export type IndexEntry = ModuleEntry | SymbolEntry;

/** Reviewed module coverage is attached to the existing module identity, never a duplicate owner. */
export const moduleReferences: Readonly<Record<string, {readonly href: string; readonly label: string}>> = {
  'module:infra/lib/stacks/ai/chat-orchestrator.ts': {href: '/reference/infrastructure/ai/orchestrator/', label: 'Private orchestrator construct, environment and exact authority'},
  'module:infra/lib/stacks/ai/rag-tool.ts': {href: '/reference/infrastructure/ai/rag-tool/', label: 'Private read-only RAG construct configuration'},
  'module:infra/lib/stacks/ai/query-contract.ts': {href: '/reference/infrastructure/ai/query-contract/', label: 'Selected query compilation, filters and time transformations'},
  'module:infra/lib/stacks/data/application-glue.ts': {href: '/reference/infrastructure/data/glue/', label: 'ApplicationGlue constructor responsibilities and complete defaults'},
  'module:infra/lib/stacks/ai/ai-stack.ts': {href: '/reference/infrastructure/ai/stack/', label: 'AI stack composition and supporting history configuration'},
  'module:infra/lib/stacks/ai/athena-query-tool.ts': {href: '/reference/infrastructure/ai/query-tool/', label: 'Query-tool construct, exact identity scopes and grant relationships'},
  'module:infra/lib/stacks/cicd-foundation/cicd-foundation-stack.ts': {href: '/reference/infrastructure/foundation/stack/', label: 'Selected foundation composition'},
  'module:infra/lib/stacks/cicd-foundation/policy-statements.ts': {href: '/reference/infrastructure/foundation/policies/', label: 'Ten selected policy builders and permission ceilings'},
  'module:infra/lib/stacks/data/data-stack.ts': {href: '/reference/infrastructure/data/stack/', label: 'DataStack composition and supporting configuration'},
  'module:infra/bin/soc-bot.ts': {href: '/reference/infrastructure/application/', label: 'Top-level application composition'},
  'module:infra/bin/validate-playbook-index.ts': {href: '/reference/infrastructure/tools/playbook-validator/', label: 'Selected validator functions and local CLI'},
  'module:infra/lambdas/ai/chat-orchestrator/orchestrator.ts': {
    href: '/reference/lambda/ai/chat-orchestrator/orchestrator/#class-overview', label: 'Orchestrator class, constructor and five methods',
  },
};
/** Guides supply context; selected authored module references are labeled separately. */
function relatedDocs(path: string, domain: Domain): readonly RelatedDoc[] {
  const href = path.includes('query-contract') || path.includes('query-tool/') ? '/guides/investigation/query-tool/'
    : path.includes('rag-tool/') || path.includes('rag-tools') || path.includes('validate-playbook') ? '/guides/investigation/playbooks/'
      : path.includes('conversation-history/') ? '/api/conversations-messages/'
        : path.includes('frontend/auth/google/') ? '/guides/authentication/google-login/'
          : path.includes('frontend/auth/') ? '/guides/authentication/'
            : path.includes('chat-orchestrator/') ? '/guides/orchestrator/'
              : domain === 'Infrastructure' ? '/guides/infrastructure/'
                : domain === 'Frontend' ? '/guides/frontend/'
                  : domain === 'Lambda' ? '/architecture/request-boundaries/'
                    : domain === 'Glue' ? '/guides/glue/'
                      : domain === 'Evaluation' ? '/guides/evaluation/' : '/guides/developer-scripts/';
  const partial = moduleReferences[`module:${path}`];
  return [{label: 'Related guide / API page', href}, ...(partial ? [partial] : [])];
}
// path, actual source domain/language, reviewed responsibility, LF-normalized hash, bounded declaration groups.
const moduleRows: readonly (readonly [string, Domain, Language, string, string, number])[] = [
  ["infra/bin/soc-bot.ts", "Infrastructure", "TypeScript", "Stack composition, contexts, synthesizers and validation.", "22b5ce72f27bf56a9b36cb79099ed790a4d930c507acb1b4c2fc724455c3c404", 0],
  ["infra/lib/shared/environment.ts", "Infrastructure", "TypeScript", "Environment identity, names and ARN helpers.", "925604090e0632c76b6c0595d206f2a4f7ecf4391e41402f7280bd9ca7916d5a", 8],
  ["infra/lib/stacks/cicd-foundation/cicd-foundation-stack.ts", "Infrastructure", "TypeScript", "Deployment vs execution roles, boundaries, shared resources and outputs.", "ffc5927b4e084397f1260a632b578c7855b6a8119957cf08f7531fb37dc6f0dc", 9],
  ["infra/lib/stacks/cicd-foundation/policy-statements.ts", "Infrastructure", "TypeScript", "Statement builders, model selection, provisioning/runtime authority and exceptions.", "0c3487c8a7ceb6ecfd5689ef19fd86be34c824e4d1b2cb6d4d00771ebc93759a", 17],
  ["infra/lib/stacks/data/data-stack.ts", "Infrastructure", "TypeScript", "Resource composition and retention.", "f8230114fe817a752a30a6c63637a8c322db61cc861d93e0d10a8ea14a6af169", 2],
  ["infra/lib/stacks/data/application-glue.ts", "Infrastructure", "TypeScript", "Catalog schemas, assets, arguments and job defaults.", "02dd68380fc65805797429fda0423d18339e7406c0009627c8ada8ff7e588d68", 3],
  ["infra/lib/stacks/data/application-athena.ts", "Infrastructure", "TypeScript", "Workgroup, results and byte controls.", "67d5e4eae6e9f970af0bc21632b898f59ab684e4f6bbd1e4bc87d0674435e339", 2],
  ["infra/lib/stacks/data/lake-formation-location.ts", "Infrastructure", "TypeScript", "Registration authority, dependencies and ownership.", "6fcb60d274d5d207cb50cf9cb69e8bad64de0ce99ec87670494a52152e9a4e31", 2],
  ["infra/lib/stacks/ai/ai-stack.ts", "Infrastructure", "TypeScript", "AI resources and boundaries.", "0ae40e7abcb8402a409308fe5b8c80045b1eff4d5c486c988a09d034e3d89f61", 2],
  ["infra/lib/stacks/ai/chat-history.ts", "Infrastructure", "TypeScript", "Table/index/retention and access patterns.", "3b373d3dc9f10c39cb7797af8bd907cc7ff5bf3c65b68a2fb9e507d378bde25e", 2],
  ["infra/lib/stacks/ai/chat-orchestrator.ts", "Infrastructure", "TypeScript", "Orchestrator Lambda configuration, role permissions and logs.", "63c60b1d83b7947a06c9d331f66cc544ad06266d4a8369464f995481856e0823", 3],
  ["infra/lib/stacks/ai/athena-query-tool.ts", "Infrastructure", "TypeScript", "Query Lambda/resources and restricted permissions.", "3ae2b671a4db5738d0bd807d3f82daa382f74ba266f41a1656bc7ee16c8f8fdd", 4],
  ["infra/lib/stacks/ai/query-contract.ts", "Infrastructure", "TypeScript", "Controlled query types and SQL compilation; runtime owner remains this source file.", "fb589a9b717f6480fd303c8721d9dff9a4c82a7fe00dae6f9440353ef0bf0331", 22],
  ["infra/lib/stacks/ai/rag-tool.ts", "Infrastructure", "TypeScript", "Private invocation, bucket keys, config and logs.", "b6c6dd58c4607505d2994fe023b7311ecb2f0593923dfb6a80c08f2680b4cbb2", 3],
  ["infra/lib/stacks/ai/lake-formation-grants.ts", "Infrastructure", "TypeScript", "Exact database/table grants and provisioning prerequisites.", "b674e5d9f039f597dce1545a52182672a0455dfd41dd12194da749a99f124a26", 2],
  ["infra/lib/stacks/frontend/frontend-stack.ts", "Infrastructure", "TypeScript", "Composition, dependencies and output ownership.", "01b3660cc95139908fdacb159bceb5f5a548a1c4b3493a2b90c9d4ec5266917e", 2],
  ["infra/lib/stacks/frontend/frontend-hosting.ts", "Infrastructure", "TypeScript", "Private hosting, cache, distribution and route serving.", "a6ab71747a045d874e3de3a89f1452cee6fd1cfb775270634c39260c97cb963e", 2],
  ["infra/lib/stacks/frontend/frontend-origin-access.ts", "Infrastructure", "TypeScript", "Secret/policy and distribution-to-origin boundaries.", "79d9b46543b6576267626481cdc6cf8827901f12da6ae4e127ef2b3537e5f57b", 4],
  ["infra/lib/stacks/frontend/frontend-waf.ts", "Infrastructure", "TypeScript", "Allowlist and rule behavior/limitations.", "a715981f4edfae0bf82850b7a613facb3952cd789e82ac11820e1d0d94ee9eca", 2],
  ["infra/lib/stacks/frontend/frontend-identity.ts", "Infrastructure", "TypeScript", "User pool/password client lifecycle and settings.", "5932b3d93bc253472b718d87043e4e34ddc3156f99608175d4e9b6dc0c9fe065", 1],
  ["infra/lib/stacks/frontend/auth-storage.ts", "Infrastructure", "TypeScript", "Session/transaction storage and retention.", "e0634d91220ee1087e9760a6f689ceb5d0f32ff7562b22b79d288a6172c1ee9e", 1],
  ["infra/lib/stacks/frontend/frontend-auth.ts", "Infrastructure", "TypeScript", "Auth Lambda environment, invocation and permissions.", "52cc9e72722676fa9009afe42a7b3ffafd675466bdf22a7f065f8bb3b0fc67ec", 3],
  ["infra/lib/stacks/frontend/frontend-google-login.ts", "Infrastructure", "TypeScript", "Optional client/provider/trigger/secret wiring.", "2ccdf9c7584dabafdef54cf2545824dfb3862e4bec993a933592f74caee5902c", 3],
  ["infra/lib/stacks/frontend/frontend-api.ts", "Infrastructure", "TypeScript", "API, origin authorizer, methods and admission.", "1ec597c4d46accab8b72c3fd972ce3582953d55a1447b5d864d9f11e681fe58f", 1],
  ["infra/lib/stacks/frontend/frontend-chat.ts", "Infrastructure", "TypeScript", "Streaming integration and trusted forwarding.", "80006951d4be3f5305a4eff9613550a486f2bcc4819764c65401ae1c0db53de0", 2],
  ["infra/lib/stacks/frontend/conversation-history.ts", "Infrastructure", "TypeScript", "History/retry/Stop integration and reader permissions.", "f9bd8e30d4304a94e8c4d247cf96066d9cd4619228e6f9cc3c31db4925e79a3d", 3],
  ["infra/lib/shared/chat-request.ts", "Infrastructure", "TypeScript", "Shared request schema and inferred type.", "b0c8e2e64a02d90e387a237b0c86cfbf32404b88bcfd8b3d08c70cd6cf9810dc", 2],
  ["infra/lib/shared/retry-policy.ts", "Infrastructure", "TypeScript", "Eligibility, canonical request and status relationships.", "340ba06388bf89f941f38581d71d3cfeeb30d4f67540a700d4fa309e153cac71", 8],
  ["infra/lib/shared/cancel-policy.ts", "Infrastructure", "TypeScript", "Availability, control schema and invariants.", "1a5778cb3d096d14b9084a705b62dd0673357071f9edb6af6b818c0d7ca90e4b", 6],
  ["infra/lib/shared/catalog-schema.ts", "Infrastructure", "TypeScript", "Table/column definitions and source mappings.", "8115e2e4146fb469c11d14b7a211d82e531c76a163d4e003447f52c58c1847f6", 3],
  ["infra/lib/shared/tool-validation.ts", "Infrastructure", "TypeScript", "Bounded correction diagnostics using the adjacent shared JSON contract.", "a7a7c64b10bb5d87ba7973f7545bcceb3525ee1a471587160bb30f6c1fb80ee0", 7],
  ["infra/bin/validate-playbook-index.ts", "Infrastructure", "TypeScript", "File/index checks, path guards, previews and CLI.", "d90b1f47ad38f1e562c01090bca644f7909e759608e9fb3fbb0ef1acf3776d2b", 8],
  ["infra/scripts/validate-policies.cjs", "Infrastructure", "JavaScript", "Static rules vs explicit live analyzer mode.", "801cd623072378501aa3b877f2a907a992d36f4af530325c6c5911f04ee4f3fd", 1],
  [".github/smoke-tests/resource-policy/run.py", "Infrastructure", "Python", "Operator-only AWS resource-policy smoke probe and conservative cleanup.", "bece604ae6176cb92d168057062bc3e8c65afc550e33922e26e593693c86471a", 10],
  ["frontend/src/main.tsx", "Frontend", "TypeScript", "Browser bootstrap and root mount.", "d5620a6916e6cef07385efd897e873be6d488bf1f3f6bdef74d05f73c1b40007", 0],
  ["frontend/src/App.tsx", "Frontend", "TypeScript", "Authenticated workspace lifetime, routing and locks.", "a6b0ef8d462125a61df1eb11264ddb0b446e883d4d73eaecb90fc0dd6a748401", 2],
  ["frontend/src/routing.ts", "Frontend", "TypeScript", "Parsing, remembered selection and navigation guards.", "8bcb4e785d99aaa6902346883c1f55b76f811a0fad62489a5c6cd19c315b7af6", 7],
  ["frontend/src/auth/accountScope.ts", "Frontend", "TypeScript", "Generations, abort/verification and minimal cross-tab notifications.", "69c718a5a144e1e00b0832d9a0591c4ef9f2fd03d37d5096d4bc639133ca1ada", 16],
  ["frontend/src/auth/useSession.ts", "Frontend", "TypeScript", "Authoritative restoration, focus/visibility checks, callback epoch and same-account retention.", "e0918d8a83a550f329cadf210d76397a6d100f8ba7be2e1efa60ce7c9edccabe", 4],
  ["frontend/src/auth/useAuthAction.ts", "Frontend", "TypeScript", "Scoped mutation and pending action ownership.", "b7593e39645f656b5861fc7bd2de8ad7590f808cf0bc1ff5795923e66c257f55", 2],
  ["frontend/src/auth/useGoogleDeparture.ts", "Frontend", "TypeScript", "External navigation and departure locks.", "c4117bbd9acdbf8cc908ac1042319f164bd8dd08afb387d694f69be3eebf715d", 3],
  ["frontend/src/api/http.ts", "Frontend", "TypeScript", "Fixed routes, bounded JSON, error distinctions and stale-scope fences.", "93cc6698dc339527e354d1f7441454c798465cbf373a82bf7898637ad9ed4958", 9],
  ["frontend/src/api/auth.ts", "Frontend", "TypeScript", "Password/session payload validators and action calls.", "b254ede3a1056b73e88c74589e55a51c7ecdf2388169325b871f43807006e0f1", 14],
  ["frontend/src/api/google.ts", "Frontend", "TypeScript", "Configuration/start/link boundaries.", "aeaa13661c321978523d86c46f899590189f19614c1801b3b307c944ad0bcf80", 2],
  ["frontend/src/api/chat.ts", "Frontend", "TypeScript", "NDJSON framing, public events and outcome parsing.", "54cb2156b3addf2aeaf9ae3787b9246403fc34d8d0b1b9d857acc5227b06dfdf", 7],
  ["frontend/src/api/conversations.ts", "Frontend", "TypeScript", "List validation and cursor transport.", "5068d15c6fba72c417520f8aa1146aedd644e4c51b0591478bcf5b229c11bb9c", 6],
  ["frontend/src/api/messages.ts", "Frontend", "TypeScript", "Saved-message/status validation and pagination.", "75592f1dd6193018f5eb2966f9b5b81afe2bcacdbe560ae1599c366dc359838a", 16],
  ["frontend/src/api/retry.ts", "Frontend", "TypeScript", "Preparation response, no implicit submission.", "ae2da2f0d824a31a0c35c49ccf05a9b2a069ca18018537ff70a86f1a76fcf8ee", 4],
  ["frontend/src/api/cancel.ts", "Frontend", "TypeScript", "Exact attempt request and receipt.", "c6f654db655e25aa863a556fc15a03c92f34bc65ddd0e3739b688cbc4dfd6b9d", 2],
  ["frontend/src/chat/useChat.ts", "Frontend", "TypeScript", "Send/retry/Stop state, scope/selection ownership and deferred recovery.", "32e2d9316e66301cd219ba957d876f9d7c8dbf6a75635541001a510557d6a62a", 18],
  ["frontend/src/chat/title.ts", "Frontend", "TypeScript", "Local title derivation and display bounds.", "53e33c0ae79f9b51bb055200159454aeadb4212669b9afaa9dffa398f5dafc5e", 1],
  ["frontend/src/conversations/useConversations.ts", "Frontend", "TypeScript", "List lifecycle, pagination and stale reads.", "ba716aa91b083ba32b61627e7df2d4b0dc759c7f2a2a1d0c8020af2d8b1ab461", 2],
  ["frontend/src/conversations/useMessages.ts", "Frontend", "TypeScript", "Scoped saved-message reads and deferred refresh.", "32eabe2f58b27cc05ff6f2f8607355bc932cb51c0b751e417e50b6c232b0fdbd", 14],
  ["frontend/src/pages/LoginPage.tsx", "Frontend", "TypeScript", "Sign-in and Google departure.", "91035ce620f4baf7d7e61b7a56ed423407383b85ec750d86dbf5eb845e558a92", 5],
  ["frontend/src/pages/PublicAccountPage.tsx", "Frontend", "TypeScript", "Signup/confirmation/recovery/reset forms and outcome state.", "239ab99a155e4a8f920ab943640d1c1e2fd7d6572e01e132adb8933e16200cfc", 10],
  ["frontend/src/pages/AccountPage.tsx", "Frontend", "TypeScript", "Password/link actions and partial outcomes.", "8f2b2367541995200f3c14bd603f75338b6fb754ce295d7bc9fde5e4dab9b015", 6],
  ["frontend/src/pages/AuthResultPage.tsx", "Frontend", "TypeScript", "Result hints, URL cleanup and verified navigation.", "299dd15b494e7d41a363bfaad90b0999d2d5ab964d75fd9eb820579d25198d05", 3],
  ["frontend/src/pages/ChatPage.tsx", "Frontend", "TypeScript", "Workspace composition, transcript/composer and responsive state.", "c994a3c3bb4db2d7c394410712a4627c03819f9c76d69e87ab4cf5e0a646f256", 7],
  ["frontend/src/pages/PreviewTranscript.tsx", "Frontend", "TypeScript", "Disconnected preview fixtures, not live API behavior.", "10814ff7e9af1e77c7e6bc7ce050e14c3a241464e0410f4d8115773ea4a04ef4", 1],
  ["frontend/src/components/Answer.tsx", "Frontend", "TypeScript", "Markdown/link policy and safe rendering.", "75bf3a76651dd568127f2cfd39508f7689f834679eb32e5f662bd9db7b3df8bc", 2],
  ["frontend/src/components/Transcript.tsx", "Frontend", "TypeScript", "Messages, status, retry/Stop and scroll behavior.", "ac0e5adc9273ebdc749d9befc71be150fbc9c562d72c24028c29d7122d90e343", 5],
  ["frontend/src/components/Composer.tsx", "Frontend", "TypeScript", "Draft/input/submission props and disabled states.", "b614f4cf7cfadab9340e5abc2fc5bcd4d0ffe125826bb7d75cdb6152966d6976", 2],
  ["frontend/src/components/ProgressStatus.tsx", "Frontend", "TypeScript", "Compact public progress/activity presentation.", "4aa40cd54d7c62d91c2023ab38b317a68b2910fd795de0ed481da6a49a865ba5", 2],
  ["frontend/src/components/ConversationSidebar.tsx", "Frontend", "TypeScript", "List selection and pagination.", "6fafc94496aa2838db7cb502681df177b5476142dffb8c9cc4c9ea94748f4e3e", 3],
  ["frontend/src/components/AuthLayout.tsx", "Frontend", "TypeScript", "Shared account-page layout and props.", "f94af89f181da3493cecc60f802701a3eb227fdedeb540d382b930f77dd8510f", 2],
  ["frontend/src/components/AuthFields.tsx", "Frontend", "TypeScript", "Field/password controls and validation presentation.", "7dcc3a113e5e9731f5f7c6c90eef93e395c16b249391851714d43592f6a365de", 5],
  ["frontend/src/components/GoogleButton.tsx", "Frontend", "TypeScript", "Departure action and approved artwork.", "86fa38b21873095f5f99089a0fa26bbdba624c6857e7e11a0caab93473de707a", 1],
  ["frontend/src/components/Brand.tsx", "Frontend", "TypeScript", "Shared brand component and props.", "959816ae14923f6ead71b858847ca150ba81668a64032eb8700944191fda326e", 1],
  ["frontend/src/styles.css", "Frontend", "CSS", "Frontend theme/layout tokens and state classes; stylesheet, not callable symbols.", "4a42f2bd46f693166d218f0cd523d8007774186a9c50d2df85ea75a76c77ce66", 0],
  ["frontend/scripts/publish.mjs", "Frontend", "JavaScript", "Operator frontend publication, asset checks, uploads and cache invalidation.", "e50654e4c7e2b1ec35ae2f92b7deb35c1af34d17c74789e5b8214bf0842683af", 4],
  ["infra/lambdas/frontend/origin-authorizer/handler.ts", "Lambda", "TypeScript", "Route-specific origin/session admission and trusted context.", "0a786b06db3ce36b6430dac599d9ab79e975d5800c0189bd5b6f32366a139c57", 5],
  ["infra/lambdas/frontend/shared/origin-routes.ts", "Lambda", "TypeScript", "Protected/origin route definitions and exact path parsers.", "7a4d7e1547e53f2e5a53b7dce58170f7948ab3939683df05a66c47fba239d0be", 4],
  ["infra/lambdas/frontend/shared/origin-guard.ts", "Lambda", "TypeScript", "Proof extraction, cache and failure behavior.", "26d47e56e89db7e86a2a8dac7004882a53157d0068018a38a8825162b8909be4", 3],
  ["infra/lambdas/frontend/shared/browser-request.ts", "Lambda", "TypeScript", "Origin/Fetch Metadata and browser request policy.", "f431956d0424c210d46601c448ea28f6303e318dc9611b29e018ca2b92fffb9c", 2],
  ["infra/lambdas/frontend/shared/expected-user.ts", "Lambda", "TypeScript", "Optional hint validation vs independently verified identity.", "14e740bd00143baa76544b6e98b82dfefe6d6788fc61ad4177ef72714a4df0a7", 2],
  ["infra/lambdas/frontend/auth/handler.ts", "Lambda", "TypeScript", "Dispatch, admission, safe error framing and callback responses.", "792120a097057a0c85e3f6907efe1b4b8e8169bacfd724ffa32e1cc8950428ca", 2],
  ["infra/lambdas/frontend/auth/config.ts", "Lambda", "TypeScript", "Configuration and request budgets.", "c93b360b40eb4273788469619f34f9bef435a48b6962bdc4fc7af76eb0e43741", 7],
  ["infra/lambdas/frontend/auth/contracts.ts", "Lambda", "TypeScript", "Requests, password/email schemas and inferred definitions.", "27bcceeedc88d933412fef9e6372569ec0ae4d2b6957d9e5dc728036eda57a71", 22],
  ["infra/lambdas/frontend/auth/http.ts", "Lambda", "TypeScript", "Trusted request parsing, origin, JSON and headers.", "083b4b960c3c5f67b03b062359af9bee05067f1c52e29faedbb834ca4fb834d5", 13],
  ["infra/lambdas/frontend/auth/errors.ts", "Lambda", "TypeScript", "Bounded error families, status and safe public messages.", "5ed9fadccb144b367da9cf30ede45b738e9ab6553d713ee4793e73eb0da2317a", 4],
  ["infra/lambdas/frontend/auth/cookies.ts", "Lambda", "TypeScript", "Opaque cookie parsing/issuance/clearing and attributes.", "07f57901a15e617610508ac041246773e92b2973bd3ee975b4e6368be12d47a5", 4],
  ["infra/lambdas/frontend/auth/cognito.ts", "Lambda", "TypeScript", "Provider operations, verification and error mapping.", "77b16ee2b6c53ecf95a69e1d1e6aa591307cea4584e7d9107af2af26f55b530c", 18],
  ["infra/lambdas/frontend/auth/bff.ts", "Lambda", "TypeScript", "/me, session validation, logout and subject reconciliation.", "92ab391ebb09be9576210491cb5f555f86bbaf86b2a0faa25bd6ae7d0a04e42e", 9],
  ["infra/lambdas/frontend/auth/sessions.ts", "Lambda", "TypeScript", "Hash-keyed sessions, proof reads and version/expiry checks.", "d782de884980fd6fb7aabd16b1d4b5ec1b86f6d79e875999c00f4f13ed988dc2", 12],
  ["infra/lambdas/frontend/auth/user-state.ts", "Lambda", "TypeScript", "Application user/version persistence and conditions.", "5184d9ed40bb46c903cfc5f70b4b0e9a1921d6fd90e2677be04dd8a0bbd614d4", 18],
  ["infra/lambdas/frontend/auth/login.ts", "Lambda", "TypeScript", "Password login and confirmed session issuance.", "a8e9bfe738f25b75ae14acecbb9f606bd06d9b9c029db5d8057f8dfad09abb07", 1],
  ["infra/lambdas/frontend/auth/registration.ts", "Lambda", "TypeScript", "Signup, confirmation and resend.", "f97ce0e2b6ad361638403f36df18fb57571b9d4bba8632360807010609930d80", 8],
  ["infra/lambdas/frontend/auth/passwords.ts", "Lambda", "TypeScript", "Recovery/reset/change, proof, version increment and uncertain outcomes.", "a7e6149813e0eae3c889cd8ac5e28e0d2c38c80488384b64c272bd7c138620c1", 11],
  ["infra/lambdas/frontend/auth/google/config.ts", "Lambda", "TypeScript", "Optional activation/public configuration.", "51d28bb8ef1bd622471f152fcca5f09992e49a0b2c355202337714a162609e63", 3],
  ["infra/lambdas/frontend/auth/google/login.ts", "Lambda", "TypeScript", "Browser login coordination and identity checks.", "c1c59d8f4d34452009e77a7396871a868b655b7a5a3cafb5144f6e7f681f8bde", 5],
  ["infra/lambdas/frontend/auth/google/provider.ts", "Lambda", "TypeScript", "Dedicated-client exchange, verification and Google identity.", "726f8cd5c37dc10d5bfa903d0bc429b9833df100a33059acb9d2c04221de29e1", 8],
  ["infra/lambdas/frontend/auth/google/pre-signup.ts", "Lambda", "TypeScript", "Native-vs-external trigger and email collision checks.", "35efbd348de8e4fc8808151e97a0327c733e89fe619bd3b23fffa06928f84a9b", 2],
  ["infra/lambdas/frontend/auth/google/oauth-transactions.ts", "Lambda", "TypeScript", "State/nonce/PKCE, cookies and one-time consumption.", "c6b733d4b9a0570cadd6b592137b36e758bc3af1330659481a664db1a5cd7f7e", 12],
  ["infra/lambdas/frontend/auth/google/link-provider.ts", "Lambda", "TypeScript", "Fixed provider operations, secret access and association.", "ffd2d3c30091cec459976ea66eb4fab57cf003cfaf4b03a6dcc149b453d1a1af", 15],
  ["infra/lambdas/frontend/auth/google/link-state.ts", "Lambda", "TypeScript", "Session-bound transactions and recovery ownership.", "bf23218d6980ab7cfd02775e22a56fca635716476a7c251a4a349cae794a94ac", 26],
  ["infra/lambdas/frontend/auth/google/linking.ts", "Lambda", "TypeScript", "Proof, no-op/conflict, mutation and confirmed revocation.", "485967c70882aa603048e14aa0db692c75986c89eae68a26cf8029bed567efe9", 8],
  ["infra/lambdas/frontend/auth/google/browser-result.ts", "Lambda", "TypeScript", "Allowlisted redirects, outcome categories and independent cookies.", "19df04d15fc2c1ed29c7f573d3cc198548150b5d54427f1acd40f1d9c9559aca", 3],
  ["infra/lambdas/frontend/conversation-history/handler.ts", "Lambda", "TypeScript", "Exact route/context dispatch and error handling.", "6caaf85e0bf183376a20cb3393693cc76b52f4823e6ee6101f86542f4139277e", 1],
  ["infra/lambdas/frontend/conversation-history/contracts.ts", "Lambda", "TypeScript", "Reader configuration, owned metadata/list input/output.", "cefe3c5c5a2a376f54400dc8b1c8d11601bc71848ba991c7ab7c60bf799bbc22", 14],
  ["infra/lambdas/frontend/conversation-history/cursor.ts", "Lambda", "TypeScript", "Bounded owner/environment-bound list continuation.", "edffff9feb12fd5ab6f2ed223017878483cb56bd9757afe329787ea59bf89a05", 3],
  ["infra/lambdas/frontend/conversation-history/index-read.ts", "Lambda", "TypeScript", "GSI query, item validation and list response.", "c36a978f43988920293969a2401b398e201d07cd4fd66f417e36d6a186ad7cba", 1],
  ["infra/lambdas/frontend/conversation-history/message-contracts.ts", "Lambda", "TypeScript", "Public message/status/response schema and metadata.", "975a4404cf4bb84e135a7ec8aa6488e4fa8ec08786c7c01d5bd35958b2d7a89c", 11],
  ["infra/lambdas/frontend/conversation-history/message-cursor.ts", "Lambda", "TypeScript", "Snapshot sequence, history position and cursor validation.", "e9c326102ac430354cea73cfb877ab3fbc6cf1928c6c14f944b9613b77cf54fb", 6],
  ["infra/lambdas/frontend/conversation-history/message-read.ts", "Lambda", "TypeScript", "Owned snapshot reads, bounds and reader statistics.", "566c897ae12456e5bf401e7251bbda6dac6b199734571d0150b6150cddbe509b", 6],
  ["infra/lambdas/frontend/conversation-history/message-status.ts", "Lambda", "TypeScript", "Current public status from durable state and safe errors.", "2c4b5965e2b9d118aafac741b3b55ed86e2262dabf16811908095ab99df969e8", 2],
  ["infra/lambdas/frontend/conversation-history/retry-contracts.ts", "Lambda", "TypeScript", "Preparation request/response and size bounds.", "6c6cf490cae85ee2d9834118b69bea296a160a997863898ffe40cd284aecfb09", 3],
  ["infra/lambdas/frontend/conversation-history/retry-read.ts", "Lambda", "TypeScript", "Latest-turn eligibility and stable preparation snapshot.", "aa1b3092338c7aa228f512a4f16f7eafdb5dab416db13d5ec7b07873a5331b69", 5],
  ["infra/lambdas/frontend/conversation-history/cancel-contracts.ts", "Lambda", "TypeScript", "Exact attempt request and receipt.", "24165979d3d8ed2cf2a042ec993601a0773e7c8b19f4c7250591c149286a79b3", 4],
  ["infra/lambdas/frontend/conversation-history/cancel-write.ts", "Lambda", "TypeScript", "Conditional intent write and completion races.", "55ce37d59d8d1c251a85b44507d4013757b5628cc97201c19a7b121c3782e6d8", 6],
  ["infra/lambdas/ai/chat-orchestrator/handler.ts", "Lambda", "TypeScript", "Admission, outer lifetime and terminal handling.", "ed5b385566b339240a0deccf80b816d9b191192ed1dd9b5809d779622e9af456", 2],
  ["infra/lambdas/ai/chat-orchestrator/auth.ts", "Lambda", "TypeScript", "Trusted Frontend session context and expected-account admission checks.", "f1e03f19c9d18b4602e4a35667dd855be086a7e68d662504e43170f07f6e20d7", 3],
  ["infra/lambdas/ai/chat-orchestrator/config.ts", "Lambda", "TypeScript", "Runtime options, bounds and diagnostics activation.", "af8f3a3629f4cbaac90cd49a9f57a540e24d70f2d95e75c93b2eed27412c0645", 10],
  ["infra/lambdas/ai/chat-orchestrator/contracts.ts", "Lambda", "TypeScript", "Internal schemas/types, requests and tool contracts.", "ce904dacd9c5c67b9305cdf2c51170733f0495bcaeef2419469a1ba5463a04a2", 11],
  ["infra/lambdas/ai/chat-orchestrator/orchestrator.ts", "Lambda", "TypeScript", "State machine, budget, preparation, tools and recovery.", "d728f3186e4b10d4c2fae99ba18da76f3b825f11a4ecb7696baa4d11f0c8b6f2", 8],
  ["infra/lambdas/ai/chat-orchestrator/tools.ts", "Lambda", "TypeScript", "Query adapter, validation, submission/recovery and deadlines.", "9634e2648d0154799fe8f047fa0ffbc4679cfff505f961dec7f18c3a7bc9ef2e", 28],
  ["infra/lambdas/ai/chat-orchestrator/rag-tools.ts", "Lambda", "TypeScript", "Retrieval adapter, safe errors and persistence.", "b56cfa3d152c255242d0231c3b0bd233a964d827ab12e102580236256e038405", 6],
  ["infra/lambdas/ai/chat-orchestrator/prompt.ts", "Lambda", "TypeScript", "Current system prompt/schema descriptions; not authorization or deterministic enforcement.", "6ea620e1cf0e0d3a40b6c3af12831e5be420e04ad8d6315b6b79bdeed4627858", 0],
  ["infra/lambdas/ai/chat-orchestrator/model.ts", "Lambda", "TypeScript", "Provider request/response adaptation and model invocation.", "918b683b7e6df88db269c190c71574ef44667ac0b609c3bb2d7afb604ebde43e", 6],
  ["infra/lambdas/ai/chat-orchestrator/response-stream.ts", "Lambda", "TypeScript", "Provider event assembly, order and size validation.", "092da8e61a5d48179ef300ce8429936f269a8674afcbd14f99351a9b715bf8e5", 9],
  ["infra/lambdas/ai/chat-orchestrator/response.ts", "Lambda", "TypeScript", "Complete response validation and public/private extraction.", "379f73e3324a2653857f0bf28cab1a2efb57e1969417181269a3c502272ad1ff", 12],
  ["infra/lambdas/ai/chat-orchestrator/response-events.ts", "Lambda", "TypeScript", "Durable response-group records and invariants.", "a96eb7d6fa265a670740981a0e13743b6a99636558b3b273add182e8ecd344cb", 8],
  ["infra/lambdas/ai/chat-orchestrator/response-transaction.ts", "Lambda", "TypeScript", "Atomic response action/key/byte limits and individual record sizing.", "db0241e7e8531c07b4c4ed89070a1496ec2ae1ff9bcf7cd14e58ba3863ced8c5", 2],
  ["infra/lambdas/ai/chat-orchestrator/model-input.ts", "Lambda", "TypeScript", "Exact tool input interchange, accepted numbers and byte accounting.", "88bf8d436b133f82537de20a70e7bd092b863adb6c64a0c2f8141682da4dd1e4", 6],
  ["infra/lambdas/ai/chat-orchestrator/private-json.ts", "Lambda", "TypeScript", "Private JSON validation and rejection boundaries.", "24d5b77f36fa19267350889d97345e21cc185c5b769697ab3ffa265c0c0d65b0", 3],
  ["infra/lambdas/ai/chat-orchestrator/active-context.ts", "Lambda", "TypeScript", "Active exchange closure and context budgeting.", "c1276f93142f5f56b9c6e75575ea4c3ca4fda097ed2fdcbd1e91cc541431d2aa", 3],
  ["infra/lambdas/ai/chat-orchestrator/store.ts", "Lambda", "TypeScript", "Persistence operations, leases, attempts, conditional writes and unknown outcomes.", "e90c1dbdecc547e06139796f85bea727045d76980c8ca781afa3fc4b90c0b1c9", 55],
  ["infra/lambdas/ai/chat-orchestrator/history-records.ts", "Lambda", "TypeScript", "Validated HIST/TURN records, attempt fences and safe history projections.", "5d279464be54263a85dd009879778600764ba0e073bf7b0a0c78f4068db2e091", 15],
  ["infra/lambdas/ai/chat-orchestrator/context.ts", "Lambda", "TypeScript", "Context reconstruction, evidence, summaries and compaction.", "5601205480f00698ec1e5e5df746684af1631bd44d42783929cbc8c2b3b0f66b", 16],
  ["infra/lambdas/ai/chat-orchestrator/stream.ts", "Lambda", "TypeScript", "Public NDJSON writer, heartbeat/error and disconnect behavior.", "60c8697c3209a56a055a4c87b1662fe26b2b47bc3168ec85fe2b1318a061b16e", 6],
  ["infra/lambdas/ai/chat-orchestrator/cancellation.ts", "Lambda", "TypeScript", "Polling/observation, cooperative checkpoints and cleanup.", "428221b18ebaf6fbbb5f1c5e1d44f5d8427622787e52ef5c6d1aae65ac6cba33", 10],
  ["infra/lambdas/ai/chat-orchestrator/parser-diagnostics.ts", "Lambda", "TypeScript", "Bounded structural parser diagnostics and fixed classifications.", "cf5b56fd799e2169951ca74ab8111b39ec7037f07751f6834d2be27fcbe4e779", 19],
  ["infra/lambdas/ai/chat-orchestrator/dev-retry-fault.ts", "Lambda", "TypeScript", "Retained inactive dev retry-fault targeting helper; no runtime caller.", "0397914d479061202659d87dd5a691b5ac885339f1b7052fdc0639ab038e7088", 1],
  ["infra/lambdas/ai/query-tool/handler.ts", "Lambda", "TypeScript", "Private query lifecycle dispatch, workgroup checks and bounded results.", "25c6203c2976b776aff8dd91f74ef2130a920379a8408c5ac6885b00f4b37faa", 11],
  ["infra/lambdas/ai/query-tool/results.ts", "Lambda", "TypeScript", "Typed row conversion, bounds, provenance and truncation.", "d08520e3d3d76c9e5b4585bcc91396191aba885deef74ab1f12d484e3e9223b7", 2],
  ["infra/lambdas/ai/rag-tool/handler.ts", "Lambda", "TypeScript", "Private operation dispatch and bounded envelopes.", "49320e2d6f4923b6eea8af4f22a68f487e132f5dd8c4a537fae2eea63512016d", 4],
  ["infra/lambdas/ai/rag-tool/config.ts", "Lambda", "TypeScript", "Trusted bucket/environment, invocation deadlines and read limits.", "ceaca786bef7e5a2c0f52b3348e28d1edc7fff29f620508ec10c575bdf9e6ac3", 5],
  ["infra/lambdas/ai/rag-tool/contracts.ts", "Lambda", "TypeScript", "Operation schemas, response/error types and guards.", "d9208767b61c11fe577aacb54d1bd728e43d14f4615c2f945d2db68a139b701b", 20],
  ["infra/lambdas/ai/rag-tool/index-contract.ts", "Lambda", "TypeScript", "Validated index/document/section metadata.", "6c28989ab65710f783c0741e371ae1678c7029b710d6b522e008d2c4df67e3a1", 8],
  ["infra/lambdas/ai/rag-tool/corpus.ts", "Lambda", "TypeScript", "Bounded object/index loading, allowed keys and failure handling.", "cb78bddbdea59bece2c928a08a792f1c524982c4ff72a2683edab5dbf803c65c", 7],
  ["infra/lambdas/ai/rag-tool/markdown-sections.ts", "Lambda", "TypeScript", "Heading identity, exact extraction and section limits.", "8bee2dd2e460fefd26a2acdc31268d2d5b49515374d014e0cd67e6e537b9d967", 8],
  ["glue/job.py", "Glue", "Python", "Spark orchestration, source selection, validation-before-write and replacement behavior.", "1d488d9c1a30e9a0dc5065202909942d169e35c9cca5340a0d9d4238203cd90a", 3],
  ["glue/config.py", "Glue", "Python", "JobConfig/dataclass fields, prefix/date/mode validation.", "41ea5147e72159e3373b0605e83a9dbdb72ba6d49edbdfb30af77ff19807c901", 5],
  ["glue/routing.py", "Glue", "Python", "Object/source/date routing, references and quarantine fallback.", "dbc8f0de27b418ca95cf23b74138b16e14494c694f0c237c7059f374298773de", 5],
  ["glue/validation.py", "Glue", "Python", "Source record parsers and typed input validation.", "f0ec248b05df89449d38a662bf0c0e8805b242c2789373698245bd2a7da57f6e", 5],
  ["glue/severity.py", "Glue", "Python", "Source severity mapping and defaults.", "a5a23d7f836d4d422b86f0d008e69d31cda453dfa8a53728bfea762f2d9e9825", 9],
  ["glue/schemas/common.py", "Glue", "Python", "Common fields/types and provenance.", "f2b299c613cf0d5019cbb45a73dd692d70dd5d4f3e90c16db559ec822e71353c", 0],
  ["glue/schemas/app.py", "Glue", "Python", "Application row contract.", "e76b0e0d2c68c5724e3e2319a0f11a871a354d500785266503c4302392e3816b", 0],
  ["glue/schemas/waf.py", "Glue", "Python", "WAF row contract.", "adca8d9c6bce7e20ec285bad3734c7955042fa548c319779edcb38745834ca40", 0],
  ["glue/schemas/vpc.py", "Glue", "Python", "VPC row contract.", "aab6aac5e90ec1c5633c24f5a9797804a77e07bc9b0b384dc62b562ac7cda6f9", 0],
  ["glue/schemas/cloudtrail.py", "Glue", "Python", "CloudTrail row contract.", "7c8befb389c0e06ef59e78d6c5fa6e445a32624845124914002decec86681278", 0],
  ["glue/transforms/app.py", "Glue", "Python", "Application field mapping and provenance.", "dfe505e86b2605acb39639cb3112c70973be65098bb6fd7879ca0fdd7cd0582c", 1],
  ["glue/transforms/waf.py", "Glue", "Python", "WAF field mapping and retained request evidence.", "903a20768ad64f7964d3fd8453ea8ffbb7a36e5407d25f5656e4e9161d8edba0", 1],
  ["glue/transforms/vpc.py", "Glue", "Python", "VPC field/time/status normalization with per-object line provenance.", "31bac05f51311a6ca783aa1d0fe0da480cec511c524361b83ac84ec320ed4791", 1],
  ["glue/transforms/cloudtrail.py", "Glue", "Python", "CloudTrail field, actor and resource normalization.", "db59d831335bf6a973ce630bfded946aaead3536b7e0cc9cb9ac20b40cf46013", 1],
  ["glue/test/run_local.py", "Glue", "Python", "Local source runner and JSONL outputs, not cloud Parquet.", "b2ce3e912b51438bc9c779c3df92afd775a2faab9a459a6c39cacecd33fd2bf9", 5],
  ["glue/test/compare_parquet.py", "Glue", "Python", "Comparison CLI, parity definitions and limitations.", "ecb6edd9ea8b752dc52842294ac0de7dcd643fa0f16d85994d1d7ba3378e4f6d", 13],
  ["glue/test/parquet_analysis.py", "Glue", "Python", "Read-only local Parquet table inspection.", "ec4c868f851237172b7212eb9678da71d250e6d2689b8c6ae4920ffa4011f738", 2],
  ["scripts/client_common.py", "Developer Scripts", "Python", "Session-file/cookie transport, route guards, bounded JSON, errors and import compatibility.", "34def9d4526691a65fbe6d7e00a70753b1774c469f5f9955f15b1ba91ce6a797", 29],
  ["scripts/api_client.py", "Developer Scripts", "Python", "Operation/body/flag validation, account/history commands and exit behavior.", "b8e882c523b0b079a8c1e1b68bcf1bf8bcbc6e364c4138b3d54cbf7a4d05ed3e", 11],
  ["scripts/chat_client.py", "Developer Scripts", "Python", "Initial/follow-up/replay inputs, public stream validation and interrupted outcomes.", "4e64af7ddc080634bf34c21932da7ceecc8777c09a544a0d0882d80e7861bb1c", 19],
  ["evaluation/run.py", "Evaluation", "Python", "CLI/preflight/case selection, checkpoints and execution sequencing.", "8f6d234d3481ce5490f92ba0ec02591bcd92ce0947fc43f527730fb2e3eaf614", 11],
  ["evaluation/api.py", "Evaluation", "Python", "Pinned BFF session and safe application transport.", "6892ea166aa3ad9ff9caa4a0b7d0ea98bb2ec223f3eacb974568cf504c28ef67", 10],
  ["evaluation/common.py", "Evaluation", "Python", "Shared checks, encoding/types, case/artifact utilities.", "44d903b7e68abbf8e314306c88bc5afbe6d44bfef9c037127950f841fe3582cc", 13],
  ["evaluation/evidence.py", "Evaluation", "Python", "Independently owned audit reads and deterministic execution/evidence validation.", "7c0f5e693abd2e22c0b9acb26e3bb9efe952ed31a8c14833f2d47aff98aa439b", 10],
  ["evaluation/private_records.py", "Evaluation", "Python", "Exact group validation and safe projection, no private model content in judge input.", "4998cb4f2ab781640c1dda5ec9dff82423c3f4acbb08d4820bbf898451049ea9", 5],
  ["evaluation/judge.py", "Evaluation", "Python", "Rubric/model invocation, output validation and unscored outcomes.", "d40da75b6566d128f6ba3916c3acd53a7394cfa4b43845cea5d905e524f088bd", 17],
  ["evaluation/report.py", "Evaluation", "Python", "Report serialization, partial artifacts and per-file atomicity.", "419d620c27294f401b5292c070552faa5795299963d38cdcc23ee6c737622272", 13],
  ["evaluation/__init__.py", "Evaluation", "Python", "Evaluator package version metadata.", "405ff2347868068a1786580c1ce91dc45c6fef82ac40ad50424a0950a7a50408", 0],
  ["frontend/vite.config.ts", "Frontend", "TypeScript", "Vite build and disconnected-preview configuration.", "90431b8fe7a17f8223b8e5c8c64917798737d89c87f4a6f53fd2eef662f2b799", 0],
  ["eslint.config.mjs", "Infrastructure", "JavaScript", "Workspace TypeScript lint configuration.", "14a1dacd0d5c01f7d1484c547f5debefa3dd316646acc1d42fa1ba3e4de03c1a", 0],
  ["infra/jest.config.cjs", "Infrastructure", "JavaScript", "Infrastructure and runtime Jest configuration.", "2ca5099ebd6cac1b2f47066b86b50e5afbdaf66db5a39b881b27b731c7e70823", 0],
 ];
export const modules: readonly ModuleEntry[] = moduleRows.map(([path, domain, language, description, sourceHash, candidateCount]) => ({
  id: `module:${path}`, kind: 'Module', path, name: path.split('/').pop()!, domain, language,
  description, sourceHash, candidateCount, indexedCount: 0, docs: relatedDocs(path, domain),
}));
// Defining path, lexical scope, name, kind, visibility, actual declaration locations, reviewed discovery description.
const symbolRows: readonly (readonly [string, string, string, SymbolKind, string, readonly number[], string])[] = [
  ["infra/lib/shared/environment.ts", "", "DeploymentEnvironment", "Type alias", "exported", [3], "Two supported AWS deployment environments."],
  ["infra/lib/shared/environment.ts", "", "dataBucketName", "Function", "exported", [6], "Derives the environment/account/Region data-bucket name."],
  ["infra/lib/shared/chat-request.ts", "", "chatRequestSchema", "Schema declaration", "exported", [4], "Strict backend chat grammar invoked by admission parsing."],
  ["infra/lib/shared/chat-request.ts", "", "ChatRequest", "Type alias", "exported", [9], "Backend schema-inferred type; the orchestrator re-exports this owner."],
  ["infra/lib/stacks/cicd-foundation/cicd-foundation-stack.ts", "", "CicdFoundationStack", "Class", "exported", [47], "Administrator-managed deployment identities, boundaries and shared settings."],
  ["infra/lib/stacks/data/data-stack.ts", "", "DataStackProps", "Interface", "exported", [11], "Named Data stack construction inputs."],
  ["infra/lib/stacks/data/data-stack.ts", "", "DataStack", "Class", "exported", [16], "Composes the environment lake, ETL, catalog, workgroup and location governance."],
  ["infra/lib/stacks/ai/query-contract.ts", "", "QueryToolRequest", "Type alias", "exported", [37], "Controlled data queries and private query-lifecycle requests."],
  ["infra/lib/stacks/ai/query-contract.ts", "", "compileQuery", "Function", "exported", [309], "Validates typed query inputs and compiles bounded SQL."],
  ["infra/lib/stacks/ai/query-contract.ts", "", "timeSql", "Function", "internal", [229], "Internal UTC interval and date-partition predicate construction."],
  ["frontend/src/api/chat.ts", "", "ChatRequest", "Interface", "exported", [6], "Independent browser request interface; not a backend import."],
  ["frontend/src/api/chat.ts", "", "ChatEvent", "Type alias", "exported", [8], "Browser event union after public NDJSON transformation."],
  ["frontend/src/api/chat.ts", "", "streamChat", "Function", "exported", [46], "Sends scoped chat and parses one bounded streamed turn."],
  ["frontend/src/api/chat.ts", "streamChat.<callback>", "line", "Function", "internal", [63], "Nested parser inside the scoped callback; validates and transforms a wire line."],
  ["frontend/src/api/chat.ts", "", "activity", "Function", "internal", [29], "Internal projection of approved activity fields into display details."],
  ["frontend/src/api/messages.ts", "", "MessagePage", "Interface", "exported", [22], "Independent browser public-history page model."],
  ["frontend/src/api/messages.ts", "", "listMessages", "Function", "exported", [99], "Loads and validates one public saved-messages page."],
  ["frontend/src/auth/accountScope.ts", "", "AccountScope", "Interface", "exported", [2], "Browser account generation and signal, distinct from backend session state."],
  ["frontend/src/chat/useChat.ts", "", "useChat", "Function", "exported", [35], "Owns scoped send, retry, Stop and workspace state."],
  ["frontend/src/components/Composer.tsx", "", "ComposerProps", "Interface", "internal", [4], "Named composer inputs and action props."],
  ["frontend/src/components/Composer.tsx", "", "Composer", "Component", "exported", [10], "Renders the draft composer and submission controls."],
  ["frontend/src/components/Answer.tsx", "", "Answer", "Component", "exported", [13], "Renders untrusted answer Markdown with reviewed link handling."],
  ["infra/lambdas/ai/chat-orchestrator/store.ts", "", "ChatEvent", "Type alias", "exported", [80], "Persisted audit envelope/payload, not the browser delivery union."],
  ["infra/lambdas/ai/chat-orchestrator/store.ts", "", "ConversationStore", "Class", "exported", [329], "Durable conversation writes, reads, attempt fences and leases."],
  ["infra/lambdas/ai/chat-orchestrator/store.ts", "ConversationStore", "begin", "Method", "public member", [496], "Durable admission or validated read-only completed replay."],
  ["infra/lambdas/ai/chat-orchestrator/context.ts", "", "turns", "Function", "internal", [62], "Internal grouping of ordered audit events into turn context."],
  ["infra/lambdas/ai/chat-orchestrator/stream.ts", "", "NdjsonStream", "Class", "exported", [16], "Public LF-framed JSON writer with bounded transport handling."],
  ["infra/lambdas/ai/chat-orchestrator/stream.ts", "NdjsonStream", "emit", "Method", "public member", [56], "Queues JSON plus LF; not a schema validator."],
  ["infra/lambdas/ai/chat-orchestrator/cancellation.ts", "", "CancellationMonitor", "Class", "exported", [6], "Observes durable Stop intent and coordinates cooperative checkpoints."],
  ["infra/lambdas/ai/chat-orchestrator/history-records.ts", "", "HistoryRecord", "Type alias", "exported", [19], "Schema-inferred HIST records including non-message outcomes."],
  ["infra/lambdas/frontend/conversation-history/message-contracts.ts", "", "PublicMessage", "Type alias", "exported", [35], "Schema-inferred public message selection without storage keys."],
  ["infra/lambdas/frontend/auth/sessions.ts", "", "AuthSession", "Interface", "exported", [19], "Internal resolved subject and application expiry."],
  ["infra/lambdas/frontend/shared/origin-guard.ts", "", "originHeader", "Function", "internal", [15], "Internal distribution-proof header reconciliation."],
  ["infra/lambdas/ai/rag-tool/contracts.ts", "", "CatalogDocument", "Type alias", "exported", [21], "Explicit Pick from PlaybookDocument plus section_count."],
  ["infra/lambdas/ai/rag-tool/contracts.ts", "", "RagRequest", "Type alias", "exported", [19], "Schema-inferred private retrieval operation union."],
  ["infra/lambdas/ai/rag-tool/markdown-sections.ts", "", "extractMarkdownSections", "Function", "exported", [68], "Extracts approved Markdown heading-path sections."],
  ["glue/config.py", "", "JobConfig", "Class", "module-level", [13], "Frozen validated normalization-job configuration."],
  ["glue/config.py", "JobConfig", "source_input", "Method", "public member", [29], "Builds a selected raw source URI."],
  ["glue/routing.py", "", "classify", "Function", "module-level", [43], "Dispatches records to parsing, normalization or quarantine."],
  ["glue/routing.py", "", "classify_vpc_object", "Function", "module-level", [88], "Routes physical VPC object lines with local provenance."],
  ["glue/transforms/app.py", "", "normalize_application", "Function", "module-level", [9], "Maps application records into normalized evidence fields."],
  ["glue/transforms/waf.py", "", "normalize_waf", "Function", "module-level", [23], "Maps WAF records into common and source-native fields."],
  ["glue/validation.py", "", "_vpc_integer", "Function", "internal", [194], "Internal VPC numeric parsing and missing-value handling."],
  ["glue/test/compare_parquet.py", "", "canonical_row", "Function", "module-level", [154], "Builds canonical rows for offline Parquet parity."],
  ["glue/test/parquet_analysis.py", "", "load_table", "Function", "module-level", [19], "Reads and combines local Parquet files for inspection."],
  ["scripts/client_common.py", "", "HttpsTransport", "Class", "module-level", [242], "Pins manual transport to an origin, routes and cookie state."],
  ["scripts/client_common.py", "", "SessionState", "Class", "module-level", [162], "Local manual-client session and private-file state."],
  ["scripts/api_client.py", "", "validate_body", "Function", "module-level", [110], "Validates a manual API body before dispatch."],
  ["scripts/chat_client.py", "", "Renderer", "Class", "module-level", [124], "Tracks and displays public chat events and retry context."],
  ["scripts/chat_client.py", "Renderer", "event", "Method", "public member", [201], "Checks and displays one manual-client public stream event."],
  ["scripts/chat_client.py", "", "report_http_error", "Function", "module-level", [263], "Reports bounded HTTP failure and exact manual retry context."],
  ["evaluation/run.py", "", "validate_cases", "Function", "module-level", [40], "Validates case structure and declared scope; no case content indexed."],
  ["evaluation/evidence.py", "", "select", "Function", "module-level", [351], "Selects validated terminal investigation evidence."],
  ["evaluation/evidence.py", "", "valid_tool_validation", "Function", "module-level", [29], "Checks correction metadata against the shared diagnostic contract."],
  ["evaluation/private_records.py", "", "safe_records", "Function", "module-level", [92], "Projects validated private groups into safe evidence shapes."],
  ["evaluation/judge.py", "", "resolve_pointer", "Function", "module-level", [103], "Resolves and validates judgment evidence references."],
  ["evaluation/report.py", "", "ArtifactWriteError", "Class", "module-level", [47], "Bounded artifact-write failure metadata."],
  ["evaluation/report.py", "", "summary", "Function", "module-level", [69], "Reports scored versus incomplete/unscored aggregates."],
 ];
export const symbols: readonly SymbolEntry[] = symbolRows.map(([path, scope, name, kind, visibility, locations, description]) => {
  const owner = modules.find(entry => entry.path === path)!;
  const qualifiedName = `${path}::${scope ? `${scope}.` : ''}${name}`;
  return {id: `${qualifiedName}::${kind}`, moduleId: owner.id, path, scope, name, kind, visibility, locations, description,
    qualifiedName, domain: owner.domain, language: owner.language, docs: owner.docs};
});
/** Completes selected counts without equating discovery to detailed documentation coverage. */
export const moduleIndex: readonly ModuleEntry[] = modules.map(entry => ({...entry,
  indexedCount: symbols.filter(symbol => symbol.moduleId === entry.id).length,
}));
export const entries: readonly IndexEntry[] = [...moduleIndex, ...symbols];
export const domains: readonly Domain[] = ['Infrastructure', 'Frontend', 'Lambda', 'Glue', 'Developer Scripts', 'Evaluation'];
export const languages: readonly Language[] = ['TypeScript', 'JavaScript', 'Python', 'CSS'];
export const kinds: readonly IndexEntry['kind'][] = ['Module', 'Interface', 'Type alias', 'Schema declaration', 'Class', 'Function', 'Method', 'Component'];
export const coverage = {moduleCount: 171, indexedSymbols: 58, namedCandidateGroups: 1120,
  remainingCandidateGroups: 1062, anonymousCallableCandidates: 675,
  registerRows: 167, additions: 4, detailedModulePages: 12, completedModulePages: 4, partialModulePages: 8, compositionModulePages: 1, selectedToolingFunctions: 5, detailedClasses: 8, detailedConstructors: 8, selectedConstructReferences: 12, detailedMethods: 7, selectedPolicyBuilders: 10, selectedQueryTransformations: 3, dataExposedReferences: 4, explainedLocalTypes: 2, explainedFields: 14, detailedSymbolPages: 0,
} as const;
/** Constructs a pinned source URL from reviewed metadata, never from query input. */
export function sourceUrl(path: string): string {return `https://github.com/Alvin-Janton/SOC_BOT/blob/${review.revision}/${path}`;}
