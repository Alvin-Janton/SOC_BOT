# Explicit Google Linking

This dev-only flow adds Google sign-in to an eligible, confirmed native password account while preserving its Cognito subject, application identity and conversation ownership. It requires both the original application session with fresh **application password** proof and a new browser-bound Google authorization.

It is not ordinary [Google login](Google-Login.md), account merging, unlinking, provider replacement or password enrollment for Google-first users. Matching verified emails are a restriction, not identity proof.

## Prerequisites

- Complete the existing Google activation and administrator-reviewed dev boundary/auth-role setup first. Only the enabled dev auth identity receives the exact-pool linking and exact-secret read grants.
- Register the `GoogleLinkCallbackUri` output, `https://<CloudFront-hostname>/api/auth/link/google/callback`, with the same Google OAuth application. Retain its Cognito `/oauth2/idpresponse` redirect too. Normal login uses Google -> Cognito; linking returns directly to the application callback.
- Keep the exact Google client/scopes, both dev WAF gates and original browser/cookie jar. Rotation/configuration changes invalidate affected attempts; normal login also needs the provider refresh described in [Google Login](Google-Login.md#operations-and-limits).

## Use

1. Sign into the original native account and open Account settings.
2. Enter its current application password and explicitly start Google linking. Never enter the Google password in this form.
3. Continue in the same browser. Full-page departure discards memory-only drafts but does not delete saved conversations.
4. Read the result and allow fresh session verification. A confirmed new link clears the application cookie and requires login again; an already-linked no-op retains the session.

The UI never auto-retries linking. Callback hints cannot establish link status, and the result page does not repair provider associations or bookkeeping.

## Outcomes

| Outcome | Required handling |
| --- | --- |
| Proof failure / conflict before dispatch | Keep the existing sign-in method; no replacement or reassignment |
| Already linked to this same account | No new link or session-version increment; fresh session discovery resolves navigation |
| Link and application revocation confirmed | Sign in again; later protected requests reject old sessions |
| Association outcome unknown | Do not repeat linking; retain reconciliation state for administrator review |
| Association confirmed, revocation unconfirmed | Current cookies may be cleared while other sessions remain usable; administrator review is required |

Google/Cognito and DynamoDB are not one transaction. After the durable dispatch fence, an empty/unavailable association read is not proof that nothing happened. No cross-service rollback or exactly-once guarantee is claimed.

## Administrator Reconciliation

An authorized administrator must independently identify the destination, inspect the exact guard/owner records and compare their hashes with the canonical Cognito association. If linked, complete only an owner-matched conditional user-revocation/bookkeeping transaction while preserving disablement; release only the matching resolved guard.

A COMPLETED guard with a LINKED owner means cleanup remains, not permission to increment again. If unresolved, retain the fence/reservation. Do not free ownership, unlink/delete users, recreate missing user state at version one, or infer this operation completed from someone else's higher version. There is no application recovery endpoint that performs these actions automatically.

Use the [retained exact reconciliation contract](../../documentation-archive/2026-11-25/Docs/FrontendStack/Google-Linking.md#failure-outcomes-and-administrator-reconciliation) and [auth recovery guidance](../../infra/lambdas/frontend/auth/README.md#administrator-recovery-runbook) before authorized recovery. This guide does not authorize a mutation or claim partial-failure paths were live-tested.
