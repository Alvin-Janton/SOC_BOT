# Dev Google Login

Google login is an optional **dev-only** integration. It uses Google through Cognito, then creates the same opaque application session used by password login. It is disabled by default; demo and local Vite do not enable it.

An existing password account must use [explicit Google linking](Google-Linking.md). Matching email alone never authorizes silently merging accounts.

## Activation Prerequisites

These are separately authorized operator steps, not local setup or a request to deploy:

1. Review/apply the administrator-managed foundation permissions first. Application workflows do not deploy the foundation.
2. Deploy dev Frontend with activation disabled to stage the empty `SOC-BOT-DEV-GOOGLE-OAUTH` secret container and owned Cognito domain.
3. Configure an operator-owned Google Web OAuth client, consent/audience and testing users. Populate the existing secret securely with `clientId` and `clientSecret`; never put values in source, context, environment files, command arguments, outputs or logs.
4. Register the exact redirect values below using reviewed stack outputs, not guessed hostnames.
5. Enable `DEV_GOOGLE_LOGIN_ENABLED=true` in the dev GitHub Environment for a reviewed deployment. Its CDK equivalent is `-c devGoogleLoginEnabled=true`. Keep the value enabled on subsequent deployments while using Google; disabling removes the integration without changing the password client.

| Value | Destination / purpose |
| --- | --- |
| Google OAuth redirect | `https://<Cognito-domain>/oauth2/idpresponse`; the public `GoogleRedirectUri` stack output |
| Cognito Google-client callback | `https://<CloudFront-hostname>/api/auth/google/callback`; not Google's direct callback |
| Linking callback | Separate direct Google callback described in [Google Linking](Google-Linking.md) |
| Browser result page | `/auth/result`; static UI, never a provider callback |

The password client remains separate. Google activation adds a dedicated client, provider, collision guard and routes; it does not make the native password client OAuth-enabled. Keep the existing origin/session controls and dev IP restrictions.

## Browser Use

Sign out of the current application account, then choose **Continue with Google** through the configured dev CloudFront origin. The server owns state, nonce, PKCE and browser binding; callers cannot choose a return URL. Use the same browser/cookie jar for departure and return.

A valid existing application session produces sign-out-first guidance rather than silently switching accounts. A saved Google session may complete login without a password prompt or consent screen. Returning to `/auth/result` always requires a fresh application session check; a success-looking URL is not identity proof.

Password-account collisions fail closed. No account replacement, implicit merge or ownership transfer is part of login.

## Operations and Limits

- Coordinate credential rotation: changing the secret alone does not guarantee CloudFormation re-evaluates dynamic references. Explicitly refresh the Cognito provider configuration and review linking attempts affected by client changes.
- Do not copy authorization codes, browser-binding cookies, state, nonce or provider diagnostics into logs or documentation.
- Local preview, synthesis and a successful return do not establish cancellation, wrong-origin, expiry or race correctness. The [dated operator observations](../../frontend/README.temp#focused-operator-validation-2026-11-24) cover only named cases; cancellation remained unexercised.
- Source configuration does not prove the feature is currently deployed or enabled. Workflows run only when enabled and authorized.

Source: [Google CDK construct](../../infra/lib/stacks/frontend/frontend-google-login.ts), [auth Google modules](../../infra/lambdas/frontend/auth/google/), and [detailed original](../../documentation-archive/2026-11-25/Docs/FrontendStack/Google-Login.md). See [Operations](../Operations.md) before any cloud change.
