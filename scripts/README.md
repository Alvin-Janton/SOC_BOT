# API and Chat Clients

These Python command-line clients let you use SOC Bot without the browser: sign in, send a question, or retrieve saved conversations. Each invocation makes one request rather than opening an interactive chat session.

| File | Purpose |
| --- | --- |
| [api_client.py](api_client.py) | Sign in/out, check your session, and call supported account and history endpoints |
| [chat_client.py](chat_client.py) | Send a question and stream the answer in your terminal |
| [client_common.py](client_common.py) | Shared connection, session-file, and input-handling helpers |

Sign in once to save a session, then pass the same session file to either client. Use that file sequentially, not from concurrent commands. Passwords are prompted privately, not supplied as command-line arguments.

## Setup

You need Python 3.11+, a deployed SOC Bot CloudFront address, and a confirmed, enabled email/password account. No additional packages or AWS credentials are required. Google sign-in is browser-only; any dev IP allowlist must permit your connection.

Run the examples from the repository root. Replace the example address with your deployment's address. Use `python3` on Bash or `python` on PowerShell, adjusting the executable name if needed on your system.

**Session files contain credentials.** Keep them in a private directory outside the repository and cloud-synchronized folders. Verify that other users cannot read the directory; detailed Windows permission steps remain in [README.temp](README.temp).

### Bash

```bash
base='https://dexample.cloudfront.net'
private="$HOME/.local/state/soc-bot"
umask 077
mkdir -p "$private"
chmod 700 "$private"
session="$private/.soc-bot-chat-session.json"
read -r -p 'Account email: ' email
```

### PowerShell

```powershell
$base = 'https://dexample.cloudfront.net'
$private = Join-Path $env:LOCALAPPDATA 'SOC_BOT\ManualChat'
New-Item -ItemType Directory -Path $private -Force | Out-Null
$session = Join-Path $private '.soc-bot-chat-session.json'
$email = Read-Host 'Account email'
```

The examples choose local storage locations; check their permissions and synchronization settings before signing in.

## Flags

`API` means `api_client.py`; `Chat` means `chat_client.py`.

| Flag | Client | What it does |
| --- | --- | --- |
| `-h`, `--help` | Both | Show available options without contacting the application |
| `--base-url` | Both | Required deployment address, such as `https://dexample.cloudfront.net`; use the generated CloudFront address, not an API path or custom domain |
| `--session-file` | Both | Private saved-session file; required for login and used for authenticated requests. Login can create the file in an existing directory |
| `--email` | Both | Login email; required with `--action login` and not accepted for other actions |
| `--action` | API | Required: `login`, `me`, `logout`, or `request` for a supported endpoint |
| `--action` | Chat | `chat` (default) or `login` |
| `--message` | Chat | Question to send; required for a chat request |
| `--conversation-id` | Chat | Continue the reported conversation; omit to start a new one |
| `--turn-id` | Chat | Set the request UUID; omit for a new question. For deliberate retry/replay, retain the original ID, message, conversation context and account |
| `--method` | API | `GET` or `POST`; required with `--action request` |
| `--path` | API | Supported `/api/...` endpoint; required with `--action request`, without a query string |
| `--cursor` | API | Fetch the next conversation-list or messages page using its returned `nextCursor` |
| `--body-file` | API | JSON file for a request-action POST; use `-` to read stdin. GET requests take no body |

## Usage

Run each command only after the previous one succeeds. The sequence below signs in, checks the session, sends one question, lists saved conversations, and signs out. **Chat uses the deployed application and can incur model/query costs.**

### Bash

```bash
python3 scripts/api_client.py --action login --base-url "$base" --session-file "$session" --email "$email"
python3 scripts/api_client.py --action me --base-url "$base" --session-file "$session"
python3 scripts/chat_client.py --base-url "$base" --session-file "$session" --message 'Which playbook IDs are available?'
python3 scripts/api_client.py --action request --base-url "$base" --session-file "$session" --method GET --path /api/conversations
python3 scripts/api_client.py --action logout --base-url "$base" --session-file "$session"
```

### PowerShell

```powershell
python scripts/api_client.py --action login --base-url $base --session-file $session --email $email
python scripts/api_client.py --action me --base-url $base --session-file $session
python scripts/chat_client.py --base-url $base --session-file $session --message 'Which playbook IDs are available?'
python scripts/api_client.py --action request --base-url $base --session-file $session --method GET --path /api/conversations
python scripts/api_client.py --action logout --base-url $base --session-file $session
```

To ask a follow-up before signing out, add `--conversation-id` with the ID reported by the chat client. For other options, run either script with `--help`; help does not contact the application.

If a request times out or is interrupted, backend work may still be running. Do not blindly resend it; retain the reported turn ID and original request details before deciding how to retry. Deleting a session file is not a substitute for signing out.

## More Request Examples

These are alternatives, not a sequence to run in full. Use the setup variables above and sign in again if you already ran logout. Replace conversation IDs and cursors with values returned by your own account.

### Chat and History

Health needs no session. Reading messages and sending a follow-up use the saved session. Add a cursor only when the corresponding history response contains a non-null `nextCursor`.

**Bash**

```bash
conversation='REPLACE_WITH_CONVERSATION_ID'
cursor='REPLACE_WITH_NEXT_CURSOR'
python3 scripts/api_client.py --action request --base-url "$base" --method GET --path /api/health
python3 scripts/api_client.py --action request --base-url "$base" --session-file "$session" --method GET --path "/api/conversations/$conversation/messages"
python3 scripts/api_client.py --action request --base-url "$base" --session-file "$session" --method GET --path "/api/conversations/$conversation/messages" --cursor "$cursor"
python3 scripts/chat_client.py --base-url "$base" --session-file "$session" --conversation-id "$conversation" --message 'Summarize the evidence gathered so far.'
```

**PowerShell**

```powershell
$conversation = 'REPLACE_WITH_CONVERSATION_ID'
$cursor = 'REPLACE_WITH_NEXT_CURSOR'
python scripts/api_client.py --action request --base-url $base --method GET --path /api/health
python scripts/api_client.py --action request --base-url $base --session-file $session --method GET --path "/api/conversations/$conversation/messages"
python scripts/api_client.py --action request --base-url $base --session-file $session --method GET --path "/api/conversations/$conversation/messages" --cursor $cursor
python scripts/chat_client.py --base-url $base --session-file $session --conversation-id $conversation --message 'Summarize the evidence gathered so far.'
```

### Account Requests

Prepare only the JSON files you need in the private directory from setup. The contents below are example shapes: replace the email and code with your own values. Keep codes and passwords out of shell history and tracked files. Omitted password fields are prompted privately.

| Request | Private file | Example JSON contents | Password prompt |
| --- | --- | --- | --- |
| Create account: `POST /api/auth/signup` | `signup.json` | `{"email":"you@example.com"}` | New password |
| Confirm account: `POST /api/auth/confirm-signup` | `confirm.json` | `{"email":"you@example.com","code":"YOUR_CODE"}` | None |
| Resend confirmation: `POST /api/auth/resend-confirmation` | `email.json` | `{"email":"you@example.com"}` | None |
| Request reset code: `POST /api/auth/forgot-password` | `email.json` | `{"email":"you@example.com"}` | None |
| Reset password: `POST /api/auth/reset-password` | `reset.json` | `{"email":"you@example.com","code":"YOUR_CODE"}` | New password |
| Change password: `POST /api/auth/change-password` | `change.json` | `{}` | Current and new passwords |

Choose one matching command below. These operations can create accounts, send email or change credentials; they are not setup checks. Only change-password requires an existing session. Signup/confirmation/recovery do not sign you in; log in separately afterward. A generic acceptance message does not guarantee email delivery.

**Bash**

```bash
python3 scripts/api_client.py --action request --base-url "$base" --method POST --path /api/auth/signup --body-file "$private/signup.json"
python3 scripts/api_client.py --action request --base-url "$base" --method POST --path /api/auth/confirm-signup --body-file "$private/confirm.json"
python3 scripts/api_client.py --action request --base-url "$base" --method POST --path /api/auth/resend-confirmation --body-file "$private/email.json"
python3 scripts/api_client.py --action request --base-url "$base" --method POST --path /api/auth/forgot-password --body-file "$private/email.json"
python3 scripts/api_client.py --action request --base-url "$base" --method POST --path /api/auth/reset-password --body-file "$private/reset.json"
python3 scripts/api_client.py --action request --base-url "$base" --session-file "$session" --method POST --path /api/auth/change-password --body-file "$private/change.json"
```

**PowerShell**

```powershell
python scripts/api_client.py --action request --base-url $base --method POST --path /api/auth/signup --body-file (Join-Path $private 'signup.json')
python scripts/api_client.py --action request --base-url $base --method POST --path /api/auth/confirm-signup --body-file (Join-Path $private 'confirm.json')
python scripts/api_client.py --action request --base-url $base --method POST --path /api/auth/resend-confirmation --body-file (Join-Path $private 'email.json')
python scripts/api_client.py --action request --base-url $base --method POST --path /api/auth/forgot-password --body-file (Join-Path $private 'email.json')
python scripts/api_client.py --action request --base-url $base --method POST --path /api/auth/reset-password --body-file (Join-Path $private 'reset.json')
python scripts/api_client.py --action request --base-url $base --session-file $session --method POST --path /api/auth/change-password --body-file (Join-Path $private 'change.json')
```

After a successful password reset/change, sign in again. If the result is uncertain or says session revocation could not be confirmed, review the outcome rather than automatically repeating the mutation; the retained reference explains those cases.

## Further Reading

The previous detailed guide is preserved unchanged in [README.temp](README.temp) for the future documentation website. It contains advanced commands, permission setup, protocol details, and error/retry behavior. The [local evaluator](../evaluation/README.md) is a separate tool with its own requirements.
