# Authentication and Account Ownership

SOC Bot uses Cognito-backed, backend-for-frontend (BFF) authentication. The browser holds an opaque HttpOnly cookie, not Cognito tokens or AWS credentials. The backend validates the session before admitting protected work and derives conversation ownership from that verified user.

## Request Flow

1. CloudFront serves the private S3 website and forwards uncached `/api/*` requests to API Gateway.
2. An origin guard verifies the configured distribution-to-API proof. This is separate from user authentication.
3. Password login creates a fixed-lifetime session in DynamoDB and sets the Secure, HttpOnly, SameSite=Lax cookie. Only its hash is stored as the session key.
4. Protected routes independently validate expiry, account disablement and application session version. Conversation reads and writes enforce ownership.
5. The browser checks `/api/auth/me` on restoration and relevant tab-return events. An outage or generic denial is not automatically a signed-out result.

Use [the deployed browser](../../frontend/README.md#using-the-deployed-app) or the [manual clients](../../scripts/README.md) for ordinary use. Local Vite is disconnected; it cannot exercise authentication.

## Account Actions

| Action | Behavior to expect |
| --- | --- |
| Register / confirm / resend | Explicit email/code operations; generic responses do not prove an account exists or email was delivered |
| Sign in / check session | Password login or enabled dev Google flow; session discovery returns only public identity/expiry |
| Recover / reset password | Use a fresh code for the intended account; reset and application revocation have separate failure outcomes |
| Change password | Requires the current SOC Bot password; confirmed success requires signing in again |
| Sign out | Ends this browser session after confirmed success, not every device or accepted investigation |
| Google linking | Separate two-proof flow; see [Google Linking](Google-Linking.md), not ordinary Google login |

The exact route/error/storage contracts remain in the [auth runtime guide](../../infra/lambdas/frontend/auth/README.md). Password/code fields are not URL state and must never be logged or stored in browser persistence.

## Browser Account Boundaries

Tabs in one browser profile share a cookie. The updated frontend uses account-scoped requests, local generations, invalidation hints and fresh session checks to keep old account state from entering a newer workspace. The optional expected-user header is compared with the independently authenticated principal; it never supplies identity.

Ordinary same-account verification gates the retained workspace without discarding its draft. Confirmed logout/account changes clear private state. Stale callbacks and reads are ignored, but already-admitted backend work can still finish. Headerless terminal/older clients retain their existing contracts rather than acquiring this browser binding automatically.

Use separate browser profiles for simultaneous accounts. Reload restores saved history after verification, not memory-only drafts, exact local retry snapshots or an old live stream.

## Failures and Recovery

- Cookie clearing is not proof that all sessions were revoked. Cognito mutation and DynamoDB revocation are not atomic.
- A confirmed password change with unconfirmed revocation differs from an unknown password mutation. Follow the displayed outcome and [administrator recovery runbook](../../infra/lambdas/frontend/auth/README.md#administrator-recovery-runbook); never blindly repeat or recreate missing user state.
- Google return query values are forgeable navigation hints, not proof of identity or successful linking. The result page performs fresh discovery.
- Authentication is admission-only: logout, expiry, version revocation or connection loss does not cancel work already authorized.
- Cognito out-of-band synchronization remains deferred. This consolidation neither changes that decision nor reopens the stopped QA campaign.

See [Security](../Security.md), [Google Login](Google-Login.md), [history/retry/Stop contracts](../../infra/lambdas/frontend/conversation-history/README.md) and the [retained detailed integration guide](../../documentation-archive/2026-11-25/Docs/FrontendStack/Authenticated-Chat.md).
