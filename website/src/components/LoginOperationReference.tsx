import React, {useState} from 'react';
import {Copy} from 'lucide-react';
import Link from '@docusaurus/Link';
import spec from '../data/api/frontend.openapi.json';
import {operationAnchor, targetDefinitions} from './ApiReference';
import styles from './LoginOperationReference.module.css';
import LoginCode from './LoginExampleCode';

type HttpObservation = {status?: number; method?: string; url?: string; headers: Record<string, string | undefined>; body?: unknown};
type Scenario = {id: string; label: string; producer: string; note: string; response: HttpObservation; request?: HttpObservation};
const login = spec.paths['/api/auth/login'].post;
const base = operationAnchor('passwordLogin');
/** Uses canonical exchanges first, then distinctly labeled response-only variants; no invented trigger request. */
function scenarios(): Scenario[] {
  const paired: Scenario[] = spec['x-http-exchanges'].filter(item => item.operationId === 'passwordLogin').map(item => ({
    id: item.name, label: item.name, producer: 'error' in (item.response.body ?? {}) || item.response.status === 200 ? 'Auth Lambda' : 'API Gateway',
    note: item.note, request: item.request, response: item.response,
  }));
  for (const [status, response] of Object.entries(login.responses)) {
    if (status === 'default' || status === '200') continue;
    for (const [name, example] of Object.entries(response.content['application/json'].examples)) {
      const value = example.value;
      const producer = 'error' in value ? 'Auth Lambda' : 'API Gateway';
      if (paired.some(item => item.response.status === Number(status) && JSON.stringify(item.response.body) === JSON.stringify(value))) continue;
      const headers = (example as unknown as {'x-response-headers': Record<string, string>})['x-response-headers'];
      paired.push({id: `${status}-${name}`, label: `${status} · ${name === 'gatewayError' ? 'Gateway rejection' : name}`,
        producer, note: `${'summary' in example ? example.summary : response.description} Response-only example; no triggering request is asserted.`,
        response: {status: Number(status), headers, body: value}});
    }
  }
  return paired;
}
/** Copies exactly the labeled inert value, without executing a request or saving preferences. */
function CopyValue({value, label}: {value: string; label: string}): React.JSX.Element {
  const [feedback, setFeedback] = useState('');
  return <span className={styles.copy}><button type="button" title={label} aria-label={label} onClick={() => {
    void navigator.clipboard.writeText(value).then(() => setFeedback('Copied'), () => setFeedback('Copy unavailable; select the text.'));
  }}><Copy size={16} aria-hidden="true"/></button><span role="status">{feedback}</span></span>;
}
type RequestFormat = 'curl' | 'json-body' | 'http-observation';
/** Quotes each complete argument for POSIX shells, including embedded apostrophes. */
function shellQuote(value: string): string {return "'" + value.replaceAll("'", "'\"'\"'") + "'";}
/** Builds an inert command from this scenario's exact request; it is never executed. */
function requestCurl(request: HttpObservation): string {
  const lines = [`curl --request ${request.method} ${shellQuote(request.url!)}`];
  for (const [name, value] of Object.entries(request.headers)) {
    if (value !== undefined) lines.push(`  --header ${shellQuote(`${name}: ${value}`)}`);
  }
  if (Object.hasOwn(request, 'body')) lines.push(`  --data ${shellQuote(typeof request.body === 'string' ? request.body : JSON.stringify(request.body))}`);
  return lines.join(' \\\n');
}
/** Highlights complete canonical JSON locally; shared discovery/logout JsonValue is unchanged. */
function LoginJson({value}: {value: unknown}): React.JSX.Element {
  return <LoginCode text={JSON.stringify(value, null, 2)} language="json"/>;
}
/** Separates the body/headers/full observation, with one explicit copy action for each representation. */
function ObservationDetails({observation, direction}: {observation: HttpObservation; direction: 'request' | 'response'}): React.JSX.Element {
  const title = direction === 'request' ? 'Request' : 'Response';
  return <>
    <details><summary>{title} headers</summary><div className={styles.detailLabel}><span>{title} headers only</span>
      <CopyValue value={JSON.stringify(observation.headers, null, 2)} label={`Copy ${direction} headers`}/></div><LoginJson value={observation.headers}/></details>
    {direction === 'response' && <details><summary>Full response HTTP observation</summary><p>Complete selected status/headers/body observation, excluding transport-generated headers.</p>
      <CopyValue value={JSON.stringify(observation, null, 2)} label="Copy full response HTTP observation"/><LoginJson value={observation}/></details>}
  </>;
}
/** Shows two simultaneous, complete code tools with one shared scenario and no executable controls. */
function Example({scenario}: {scenario: Scenario}): React.JSX.Element {
  const [format, setFormat] = useState<RequestFormat>('curl');
  const request = scenario.request;
  const requestText = request ? format === 'curl' ? requestCurl(request) : JSON.stringify(format === 'json-body' ? request.body : request, null, 2) : undefined;
  const formatLabel = format === 'curl' ? 'cURL' : format === 'json-body' ? 'JSON body' : 'full request HTTP observation';
  return <>
    <section className={styles.panel} aria-labelledby="login-request-heading" data-pagefind-ignore>
      <div className={styles.panelHeading}><h3 id="login-request-heading">Request</h3><span><strong>POST</strong> /api/auth/login</span></div>
      <div className={styles.panelControls}><label htmlFor="login-request-format">Request format</label>
        <select id="login-request-format" value={format} disabled={!request} onChange={event => setFormat(event.target.value as RequestFormat)}>
          <option value="curl">cURL</option><option value="json-body">JSON Body</option><option value="http-observation">Full HTTP Observation</option>
        </select>
        {requestText !== undefined && <CopyValue key={`${scenario.id}-${format}`} value={requestText} label={`Copy ${formatLabel}`}/>}
      </div>
      {requestText === undefined ? <p className={styles.unpaired}>No paired request for this response-only example. The disabled format selector does not imply an empty request body.</p> : <>
        <p className={styles.formatNote}>{format === 'curl' ? 'Complete POSIX-shell sample; not PowerShell or browser fetch. Never executed here.' : format === 'json-body' ? 'Only the JSON body sent with this request; headers are separate below.' : 'Complete method/URL/headers/body documentation observation; this outer object is not the JSON body sent to the API.'}</p>
        <LoginCode text={requestText} language={format === 'curl' ? 'bash' : 'json'}/>
        <ObservationDetails observation={request!} direction="request"/>
      </>}
    </section>
    <section className={styles.panel} aria-labelledby="login-response-heading" data-pagefind-ignore>
      <div className={styles.panelHeading}><h3 id="login-response-heading">Response</h3><span><strong>{scenario.response.status}</strong> · {scenario.producer}</span></div>
      <div className={styles.detailLabel}><span>JSON response body</span><CopyValue key={scenario.id} value={JSON.stringify(scenario.response.body, null, 2)} label="Copy response body"/></div>
      <LoginJson value={scenario.response.body}/><ObservationDetails observation={scenario.response} direction="response"/>
    </section>
  </>;
}
/** Gives each status its distinct meaning; complete canonical descriptions remain in the paired JSON. */
const responseNotes: Record<string, {title: string; text: string}> = {
  '200': {title: 'Session confirmed', text: 'Returns userId and absolute UTC expiresAt. Only confirmed session persistence issues the Secure, HttpOnly cookie; provider tokens are not returned. Its fixed twelve-hour expiry is independent of provider-token expiry, and Max-Age reflects remaining time at issuance.'},
  '400': {title: 'Invalid request', text: 'INVALID_INPUT rejects malformed or unexpected input.'},
  '401': {title: 'Password proof rejected', text: 'AUTHENTICATION_FAILED means incorrect credentials; AUTHENTICATION_CHALLENGE means this endpoint cannot complete additional authentication. Neither means an existing application session expired.'},
  '403': {title: 'Origin or account restriction', text: 'INVALID_ORIGIN rejects browser context; ACCOUNT_NOT_CONFIRMED requires account confirmation. A message-only gateway denial does not establish either authored cause.'},
  '413': {title: 'Body too large', text: 'BODY_TOO_LARGE rejects a decoded body beyond the byte limit.'},
  '415': {title: 'Unsupported media type', text: 'UNSUPPORTED_MEDIA_TYPE rejects a missing or unsupported Content-Type.'},
  '429': {title: 'Authentication throttled', text: 'THROTTLED asks the caller to try later; it does not establish successful authentication.'},
  '503': {title: 'Authentication unavailable', text: 'INVALID_CONFIGURATION and SESSION_UNAVAILABLE identify configuration or service unavailability. An unknown persistence or transport outcome is not confirmed issuance and must not prompt a blind mutation retry.'},
  default: {title: 'Unlisted configured gateway statuses', text: 'Applies only to unlisted configured gateway 4xx/5xx statuses. Explicit status entries take precedence; this is not a universal intermediary response shape.'},
};
/** A bounded login-only presentation; each complete reference object stays beside its own explanation. */
export default function LoginOperationReference(): React.JSX.Element {
  const all = scenarios();
  const [chosen, setChosen] = useState(all[0].id);
  const scenario = all.find(item => item.id === chosen)!;
  const body = spec.components.schemas.PasswordLogin;
  return <section id={base} tabIndex={-1} className={styles.pilot} aria-label="Password login reference">
    <div className={styles.paired}>
      <div className={styles.contract} id="h01/tag/sessions">
        <p className={styles.endpoint}><span>POST</span> <code>/api/auth/login</code></p>
        <h2>Sign in with email and password</h2><p>Verify a password and create an opaque application session. No prior session or signed-out prerequisite is required.</p>
        <h3>Request essentials</h3>
        <p>Send exactly <code>email</code> and <code>password</code> as JSON, within 8,192 decoded UTF-8 bytes. The configured first-party browser <code>Origin</code> is required.</p>
        <h3>Body fields</h3>
        <div id={`${base}.body.email`} className={styles.field}><h4 id="h01/models/PasswordLogin.email"><code>email</code> <small>string · required</small></h4>
          <p>Trimmed and lowercased before nonempty email validation; at most 128 UTF-16 units after normalization.</p></div>
        <div id={`${base}.body.password`} className={styles.field}><h4 id="h01/models/PasswordLogin.password"><code>password</code> <small>string · required</small></h4>
          <p>Preserved exactly; 1–256 UTF-16 units. Signup-only length and whitespace rules do not apply.</p></div>
        <h3>Returns</h3><p><strong>200</strong> returns <code>userId</code> and <code>expiresAt</code> with a session cookie, expiring twelve hours after issuance. Replacing this browser cookie does not revoke all older sessions.</p>
        <details><summary>Header, encoding and validation details</summary>
          <h4>Browser headers and distribution proof</h4>
          <p>CloudFront supplies the internal origin-secret proof. The browser does not send it; browser Origin is a separate check, not user identity or distribution proof.</p>
          {login.parameters.map(parameter => <div key={parameter.name} id={`${base}.headers.${parameter.name}`} className={styles.header}>
            <h4 id={`${base}.header.${parameter.name}`}>{parameter.name}</h4>
            <p>{parameter.name === 'Origin' ? 'Must exactly match the configured HTTPS CloudFront browser origin. The fictional .invalid example is not deployed configuration.' : 'Optional browser metadata: when present, only same-origin, same-site or none is accepted, case-insensitively. Ambiguous or malformed browser-header maps are rejected.'}</p>
          </div>)}
          <h4>JSON encoding and length</h4>
          <p><code>Content-Type: application/json</code> accepts only an optional UTF-8 charset qualifier (quoted or unquoted), with case-insensitive matching and surrounding spaces/tabs. Other parameters, malformed UTF-8/JSON and extra body fields are rejected. No path or query parameters are accepted.</p>
          <p>The body limit counts decoded UTF-8 bytes. Runtime field lengths count JavaScript UTF-16 units; JSON Schema lengths count Unicode code points.</p>
          <p>See <Link to="/architecture/request-boundaries/#three-independent-checks">request boundaries</Link> for ingress proof and <Link to="/guides/authentication/#password-login-establish-a-durable-session">authentication</Link> for parsing and persistence mechanics.</p>
        </details>
      </div>
      <aside className={styles.example} aria-label="Selected login example">
        <label htmlFor="login-scenario">Example scenario</label>
        <select id="login-scenario" value={chosen} onChange={event => setChosen(event.target.value)}>
          {[true, false].map(paired => <optgroup key={String(paired)} label={paired ? 'Paired HTTP exchanges' : 'Response-only examples'}>
            {all.filter(item => Boolean(item.request) === paired).map(item => <option key={item.id} value={item.id}>{item.label}{paired ? ` — ${item.response.status}` : ''} · {item.producer}</option>)}
          </optgroup>)}
        </select>
        <p className={styles.status}><strong>{scenario.response.status}</strong> · {scenario.producer} · {scenario.request ? 'Paired HTTP exchange' : 'Response only'}</p>
        <p className={styles.context}>{scenario.note}</p>
        <div data-pagefind-ignore><Example scenario={scenario}/></div>
        <p className={styles.footnote}>Complete invented values. Browser-managed Origin/Cookie are observations; browser fetch cannot manually set them or read Set-Cookie. No requests are sent.</p>
      </aside>
    </div>
    <details id="h01/models/PasswordLogin" className={styles.referenceSection}>
      <summary>Complete login schema and body examples</summary>
      <div className={styles.paired}>
        <div className={styles.prose}><h3>PasswordLogin schema</h3><p>Complete OpenAPI schema definition, including descriptions and constraints. This definition is not the HTTP request body.</p></div>
        <div className={styles.referenceObject} data-pagefind-ignore><div className={styles.objectLabel}>Complete OpenAPI schema</div><LoginJson value={body}/></div>
      </div>
      <div className={styles.paired}>
        <div className={styles.prose}><h3>Body examples</h3><p>Complete OpenAPI example definitions. Each <code>value</code> is an actual JSON request body; the normalization example retains the original email whitespace and case.</p></div>
        <div className={styles.referenceObject} data-pagefind-ignore><div className={styles.objectLabel}>Complete OpenAPI body examples</div><LoginJson value={login.requestBody.content['application/json'].examples}/></div>
      </div>
    </details>
    <details className={styles.referenceSection}><summary>All response contracts and producer boundaries</summary>
      <div className={styles.responseIntroduction}>
        <h3>Read the producer before the body</h3>
        <p>Each paired definition below contains the fixed schemas, headers and all examples for its status, independently of the selected scenario above.</p>
        <p>Auth Lambda errors use an exact <code>error</code>/<code>requestId</code> envelope and <code>application/json; charset=utf-8</code>. Configured API Gateway alternatives use message-only JSON and <code>application/json</code> at the same status, without BFF identity or cookie effects. WAF, CloudFront and transport failures may differ or return no JSON.</p>
        <p>Login's authored rejections do not issue or clear a cookie. <code>Set-Cookie</code> belongs to the successful response headers, never its JSON body. A rejected or unknown outcome is not successful issuance; see the <Link to="/walkthroughs/password-session/#time-retries-and-confirmation-are-separate-boundaries">password/session walkthrough</Link> for confirmation and retry limits.</p>
      </div>
      {Object.entries(login.responses).map(([status, response]) => <details key={status} id={`${base}.responses.${status}`} className={styles.responseContract}>
        <summary>{status} — {responseNotes[status].title}</summary>
        <div className={styles.paired}>
          <div className={styles.prose}><h3>{status} response</h3><p>{responseNotes[status].text}</p></div>
          <div className={styles.referenceObject} data-pagefind-ignore><div className={styles.objectLabel}>Complete OpenAPI response definition</div><LoginJson value={response}/></div>
        </div>
        {Array.from(targetDefinitions.keys()).some(id => id.startsWith(`${base}.responses.${status}.`)) && <details className={styles.fieldDefinitions}>
          <summary>Linked response-field definitions</summary>
          {Array.from(targetDefinitions.entries()).filter(([id]) => id.startsWith(`${base}.responses.${status}.`)).map(([id, value]) => <div key={id} id={id} className={styles.paired}>
            <div className={styles.prose}><h4><code>{id.slice(`${base}.responses.${status}.`.length)}</code></h4><p>Complete canonical field definition for this response.</p></div>
            <div className={styles.referenceObject} data-pagefind-ignore><LoginJson value={value}/></div>
          </div>)}
        </details>}
      </details>)}
    </details>
  </section>;
}
