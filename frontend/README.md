# Frontend

This workspace is SOC Bot's browser application, built with React, TypeScript, Vite and Tailwind CSS. It provides account registration/recovery, email/password sign-in, streaming investigations, saved conversations, explicit retry and Stop controls, and account settings. Google sign-in and account linking are optional, dev-only features.

In deployment, CloudFront serves the static app and forwards its same-origin `/api/*` requests to the backend. The browser manages an opaque HttpOnly session cookie; the frontend does not store AWS credentials or authentication tokens. Answers stream into the current conversation, while saved messages and statuses come from the history API.

## Source Map

| Path | Purpose |
| --- | --- |
| [src/App.tsx](src/App.tsx), [src/routing.ts](src/routing.ts) | Page routing, session gates and account-scoped workspace lifetime |
| [src/pages/](src/pages/) | Login, account/recovery, Google-return and chat screens |
| [src/auth/](src/auth/) | Session restoration, cross-tab account checks and guarded account actions |
| [src/api/](src/api/) | Bounded same-origin auth, chat, history, retry and Stop requests |
| [src/chat/](src/chat/), [src/conversations/](src/conversations/) | Drafts, streaming turns, conversation selection and saved-message pagination |
| [src/components/](src/components/), [src/styles.css](src/styles.css) | Shared controls, transcript/Markdown rendering and theme |
| [src/assets/README.md](src/assets/README.md) | Google artwork provenance and usage |
| [scripts/publish.mjs](scripts/publish.mjs) | Deployment-runner static publisher; not browser code |

## Local Setup

Use **Node.js 22** and run commands from the repository root. The workspace uses the root lockfile; no separate frontend install, AWS credentials or populated environment file is needed for local preview.

**Bash**

```bash
npm ci
npm run frontend:dev
```

**PowerShell**

```powershell
npm ci
npm run frontend:dev
```

Open [the local sign-in page](http://127.0.0.1:5173/login). Stop the server with Ctrl+C when finished.

### Commands and Preview Options

| Command or URL | Purpose |
| --- | --- |
| `npm run frontend:dev` | Start Vite on loopback port 5173; fails rather than silently choosing another port |
| `npm run lint` | Check frontend and infrastructure source |
| `npm run frontend:build` | Typecheck and build static assets into ignored `frontend/dist/`; does not publish |
| `npm run typecheck --workspace @soc-bot/frontend` | Check application and Vite configuration types without building assets |
| `http://127.0.0.1:5173/login` | Inspect the disconnected sign-in screen |
| `http://127.0.0.1:5173/?preview=chat` | Inert chat layout; switch between Empty and Transcript presentations |
| `http://127.0.0.1:5173/?preview=account` | Inert account-settings layout without identity or enabled mutations |

Local Vite is a **disconnected visual preview, not AWS dev**. It makes no application API calls and cannot sign in, send chat, retrieve real history, start Google authorization or change accounts. Preview content is not a simulated backend result and is excluded from production builds. There is no local API proxy.

A production build uses relative APIs through its configured CloudFront origin. Do not use `vite preview` or generic static hosting to validate authentication. The root `npm run build` and `npm test` target infrastructure/runtime checks, not a frontend build or browser test suite.

## Using the Deployed App

Open the deployment's CloudFront address; dev access also requires the configured IP allowlist. The primary pages are:

| Route | Purpose |
| --- | --- |
| `/` or `/?conversationId=<id>` | Authenticated workspace or selected saved conversation |
| `/login` | Email/password sign-in and optional dev Google sign-in |
| `/signup`, `/confirm-signup` | Registration, email confirmation and explicit code resend |
| `/forgot-password`, `/reset-password` | Request a recovery code and set a new password |
| `/account` | Password change, optional dev Google linking and sign-out |
| `/auth/result` | Reconcile a Google return with a fresh session check |

1. Sign in with a confirmed account, or complete registration and email confirmation first. Google is available only where explicitly enabled; linking an existing password account requires its current **SOC Bot password**, not its Google password.
2. Start **New chat** or choose a saved conversation. Enter a question and use the send button or Enter; Shift+Enter inserts a newline. Suggestions fill the draft without sending. One local chat request runs at a time, but drafting remains available.
3. Read the streamed answer and cited evidence. Use **Load more** for conversations and **Load older messages** or **Refresh messages** for saved transcripts. Selecting a conversation never sends a question or reconnects its old stream.
4. Use Retry only when offered. It preserves the original logical request; saved-turn retry first checks current eligibility. Retries are explicit, never automatic, and conflicts must not be bypassed by creating a new turn ID.
5. Use **Stop** when available to request cooperative cancellation of the exact attempt. Stopping is not confirmed cancellation; follow the displayed outcome or refresh saved messages. Use Account settings for password/linking actions and explicit sign-out.

Live investigations can incur model/query costs. The app is read-only: it does not execute remediation. Verify important conclusions against cited evidence.

### State and Safety

- Drafts and local retry state live in memory. Switching idle views retains them, but a reload loses them; after session verification, the conversation URL can restore saved messages, not a live stream or unsent draft. New chat does not delete server history.
- Tabs in one browser profile share the session cookie. Use separate profiles for simultaneous accounts. Confirmed account boundaries clear private UI state; ordinary same-account checks retain it behind a verification gate. Tab return may request `/api/auth/me`; that is a session check, not a document reload.
- Logout, tab closure and connection loss do not cancel accepted backend work. A partial/truncated answer or lost connection is not confirmed completion. Unknown password, linking or cancellation outcomes require the displayed recovery steps, not blind repetition.
- Answer Markdown disables raw HTML and images and restricts links to explicit HTTP(S) URLs without embedded credentials. User text, model output and retrieved evidence are not trusted instructions.

## Publishing and Verification

When enabled, the existing dev/main workflows build the frontend before acquiring AWS credentials, deploy **Data -> AI -> Frontend**, then run the static publisher. It uploads to private S3 behind CloudFront and publishes exact HTML route entries; there is no catch-all SPA fallback. Local builds do not upload or invalidate anything.

Publishing retains old hashed assets but is not transactional across all entry pages. Follow [Operations](../Docs/Operations.md#application-stack-deployment-and-teardown) for publication and teardown: a nonempty bucket can block deletion, and dev frontend deletion also removes users and sessions.

Lint, typechecking, builds and disconnected previews do not establish live authentication, ownership, streaming, retry or Stop correctness. The retained [focused operator observations](README.temp#focused-operator-validation-2026-11-24) cover only the named checks; inconclusive and untested cases remain so. This guide does not reopen the stopped QA campaign or claim a fresh deployment audit.

## Further Reading

The previous detailed guide is preserved unchanged in [README.temp](README.temp) for website authoring, including UI/state contracts, publishing details, cross-tab isolation and dated QA notes. Historical or conflicting statements in that retained copy still need reconciliation before publication; it is not automatically approved public site content.

See [frontend infrastructure](../Docs/FrontendStack/README.md), [authentication](../infra/lambdas/frontend/auth/README.md), [saved history](../infra/lambdas/frontend/conversation-history/README.md) and [Google prerequisites](../Docs/FrontendStack/Google-Login.md) for related guides.
