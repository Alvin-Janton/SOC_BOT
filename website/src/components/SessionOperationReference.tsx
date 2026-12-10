import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import spec from '../data/api/frontend.openapi.json';
import {operationAnchor, referenceTargets, resolved, targetDefinitions, type Operation} from './ApiReference';
import {Example, LoginJson, type HttpObservation, type Scenario} from './OperationExamplePanels';
import styles from './LoginOperationReference.module.css';

type SessionOperation = 'getCurrentSession' | 'logoutCurrentSession';
type ResponseExample = {value: unknown; summary?: string; 'x-producer': string; 'x-response-headers': Record<string, string>};
type ResponseContract = {content?: {'application/json': {examples: Record<string, ResponseExample>}}};
type StatusNote = {title: string; text: string};
const commonNotes: Record<string, StatusNote> = {
  '400': {title: 'Invalid request', text: 'INVALID_INPUT rejects malformed or unexpected input. A message-only gateway response has a different producer.'},
  '403': {title: 'Browser or ingress restriction', text: 'Auth Lambda INVALID_ORIGIN rejects browser context. A configured gateway denial does not prove a session expired or a cookie was cleared.'},
  '413': {title: 'Body too large', text: 'BODY_TOO_LARGE rejects more than 8,192 decoded UTF-8 bytes.'},
  '429': {title: 'Request throttled', text: 'THROTTLED is not proof of expiry, issuance or revocation.'},
  '503': {title: 'Service unavailable', text: 'INVALID_CONFIGURATION and SESSION_UNAVAILABLE identify configuration or service failures. Unknown persistence or transport outcomes require reconciliation, not blind mutation retries.'},
  default: {title: 'Unlisted configured gateway statuses', text: 'Only unlisted configured gateway 4xx/5xx statuses use this definition. Explicit statuses take precedence; no numeric default-status exchange is invented.'},
};
const sessionNotes: Record<string, StatusNote> = {
  ...commonNotes,
  '200': {title: 'Current session confirmed', text: 'Returns only userId and absolute UTC expiresAt after session and USER-state validation. Discovery does not refresh provider tokens, extend the fixed twelve-hour session or issue Set-Cookie.'},
  '401': {title: 'Authentication required or gateway rejection', text: 'Auth Lambda AUTHENTICATION_REQUIRED with a missing cookie does not clear one. Presented invalid or ambiguous cookie input may produce a clearing Set-Cookie. A gateway 401 has no BFF cookie effect.'},
};
const logoutNotes: Record<string, StatusNote> = {
  ...commonNotes,
  '204': {title: 'Current-cookie logout complete', text: 'Exactly zero response-body bytes and no application Content-Type. A syntactically valid current token is revoked before success; missing, malformed or ambiguous cookie input can be cleared without a storage deletion or authenticated identity.'},
  '401': {title: 'Gateway rejection only', text: 'Rejected before the logout handler. No authored AUTHENTICATION_REQUIRED prerequisite and no clearing cookie are implied.'},
  '409': {title: 'Account context changed', text: 'If an independent current principal resolves and differs from X-Soc-Bot-Expected-User, ACCOUNT_CONTEXT_CHANGED leaves that session and the newer account cookie intact. The hint never authenticates a user.'},
  '415': {title: 'Unsupported media type', text: 'Supported JSON Content-Type is required even when the request body is absent or zero bytes.'},
};

/** Compares complete observations, including header presence, without depending on object key order. */
function observationIdentity(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(observationIdentity).join(',')}]`;
  if (value !== null && typeof value === 'object') return `{${Object.entries(value).sort(([left], [right]) => left.localeCompare(right))
    .map(([key, child]) => `${JSON.stringify(key)}:${observationIdentity(child)}`).join(',')}}`;
  return JSON.stringify(value);
}
/** Retains every paired exchange, then only distinct explicit-status response observations. */
export function sessionScenarios(operationId: SessionOperation, operation: Operation): Scenario[] {
  const all: Scenario[] = spec['x-http-exchanges'].filter(item => item.operationId === operationId).map(item => ({
    id: item.name, label: item.name, producer: item.response.status === 204 || (item.response.body !== null && typeof item.response.body === 'object' && 'error' in item.response.body) || item.response.status === 200 ? 'Auth Lambda' : 'API Gateway',
    note: item.note, request: item.request, response: item.response,
  }));
  for (const [status, response] of Object.entries(operation.responses)) {
    if (status === 'default') continue;
    const examples = (response as ResponseContract).content?.['application/json'].examples ?? {};
    for (const [name, example] of Object.entries(examples)) {
      // Success already has its complete paired observation; only error examples carry producer/header extensions.
      if (!example['x-producer'] || !example['x-response-headers']) continue;
      const observation: HttpObservation = {status: Number(status), headers: example['x-response-headers'], body: example.value};
      if (all.some(item => observationIdentity(item.response) === observationIdentity(observation))) continue;
      all.push({id: `${status}-${name}`, label: `${status} · ${name === 'gatewayError' || name === 'gatewayDenial' ? 'Gateway rejection' : name}`,
        producer: example['x-producer'], note: `${example.summary ?? 'Complete canonical response example.'} Response-only example; no triggering request is asserted.`, response: observation});
    }
  }
  return all;
}

/** Pairs a short explanation with its exact, complete canonical definition. */
function Definition({title, text, value}: {title: string; text: string; value: unknown}): React.JSX.Element {
  return <div className={styles.paired}>
    <div className={styles.prose}><h3>{title}</h3><p>{text}</p></div>
    <div className={styles.referenceObject} data-pagefind-ignore><div className={styles.objectLabel}>Complete canonical definition</div><LoginJson value={value}/></div>
  </div>;
}

/** Shows only the selected session operation, retaining canonical examples and every published local destination. */
export default function SessionOperationReference({operationId}: {operationId: SessionOperation}): React.JSX.Element {
  const discovery = operationId === 'getCurrentSession';
  const path = discovery ? '/api/auth/me' : '/api/auth/logout';
  const method = discovery ? 'GET' : 'POST';
  const operation = (discovery ? spec.paths['/api/auth/me'].get : spec.paths['/api/auth/logout'].post) as Operation;
  const base = operationAnchor(operationId);
  const prefix = discovery ? 'session' : 'logout';
  const all = sessionScenarios(operationId, operation);
  const [chosen, setChosen] = useState(all[0].id);
  const scenario = all.find(item => item.id === chosen)!;
  const notes = discovery ? sessionNotes : logoutNotes;
  const linkedDefinitions = Array.from(targetDefinitions.entries()).filter(([id]) => referenceTargets.get(id) === operationId
    && !id.startsWith(`${base}.header`) && !id.startsWith(`${base}.responses.`));
  return <section id={base} tabIndex={-1} className={styles.pilot} aria-label={discovery ? 'Session discovery reference' : 'Current-session logout reference'}>
    <div className={styles.paired}>
      <div className={styles.contract}>
        <p className={styles.endpoint}><span>{method}</span> <code>{path}</code></p>
        <h2>{discovery ? 'Discover the current session' : 'Sign out this browser session'}</h2>
        <p>{discovery ? 'Read the verified application user and unchanged session expiry. A valid opaque session is required.' : 'Revoke only the current syntactically valid token and clear its browser cookie. No unconditionally valid prior session is required.'}</p>
        <h3>Request essentials</h3>
        {discovery ? <>
          <p>Send no body: whitespace and <code>{'{}'}</code> are also rejected. No path or query parameters are accepted.</p>
          <p>Browser <code>Origin</code> may be absent on this GET. A supplied Origin must match the configured browser origin; supplied Fetch Metadata is validated. CloudFront distribution proof remains independently required.</p>
        </> : <>
          <p>Browser <code>Origin</code> and supported JSON <code>Content-Type</code> are required, even for absent or empty bytes. Only absent bytes, empty bytes or <code>{'{}'}</code> are accepted; whitespace-only, null, arrays, primitives and nonempty objects are rejected.</p>
          <p><code>X-Soc-Bot-Expected-User</code> is optional comparison metadata, never identity. It is compared only when an independent current principal resolves.</p>
        </>}
        <h3>Returns</h3>
        {discovery ? <>
          <p><strong>200</strong> returns only <code>userId</code> and <code>expiresAt</code> after session and USER-state checks. It does not renew the fixed twelve-hour expiry, refresh Cognito tokens or issue <code>Set-Cookie</code>.</p>
          <p>Missing-cookie <strong>401</strong> does not clear a cookie; presented invalid or ambiguous input may be cleared by authored <code>AUTHENTICATION_REQUIRED</code>. Gateway denials and storage failures do not establish expiry or clearing.</p>
        </> : <>
          <p><strong>204</strong> has exactly zero body bytes, no application <code>Content-Type</code>, and a clearing <code>Set-Cookie</code>. Missing, malformed or ambiguous cookie input can be cleared without claiming a stored token was deleted.</p>
          <p>A resolved account mismatch returns <strong>409</strong> without deleting that session or clearing the newer account cookie. Logout does not affect all devices or cancel already admitted chat.</p>
        </>}
        <details><summary>Header, encoding and validation details</summary>
          <p>The browser supplies Origin/Cookie. CloudFront adds independent internal origin proof; never send an origin-secret header from a browser example.</p>
          <p>Critical header maps are reconciled case-insensitively; malformed or ambiguous values are rejected. No path or query parameters are accepted. The decoded UTF-8 body limit is 8,192 bytes; canonical base64 decoding is an internal gateway concern.</p>
          {!discovery && <p><code>application/json</code> allows only an optional UTF-8 charset qualifier, quoted or unquoted, with case-insensitive matching and surrounding spaces/tabs. Unknown persistence or transport outcomes require deliberate reconciliation rather than blind replay.</p>}
          <p>See <Link to="/architecture/request-boundaries/#three-independent-checks">request boundaries</Link>, the <Link to="/guides/authentication/">authentication guide</Link> and the <Link to="/walkthroughs/password-session/">password/session walkthrough</Link> for deeper mechanics.</p>
        </details>
      </div>
      <aside className={styles.example} aria-label={discovery ? 'Selected session example' : 'Selected logout example'}>
        <label htmlFor={`${prefix}-scenario`}>Example scenario</label>
        <select id={`${prefix}-scenario`} value={chosen} onChange={event => setChosen(event.target.value)}>
          {[true, false].map(paired => <optgroup key={String(paired)} label={paired ? 'Paired HTTP exchanges' : 'Response-only examples'}>
            {all.filter(item => Boolean(item.request) === paired).map(item => <option key={item.id} value={item.id}>{item.label}{paired ? ` — ${item.response.status}` : ''} · {item.producer}</option>)}
          </optgroup>)}
        </select>
        <p className={styles.status}><strong>{scenario.response.status}</strong> · {scenario.producer} · {scenario.request ? 'Paired HTTP exchange' : 'Response only'}</p>
        <p className={styles.context}>{scenario.note}</p>
        <div data-pagefind-ignore><Example scenario={scenario} prefix={prefix} method={method} path={path}/></div>
        <p className={styles.footnote}>Complete invented values. Browser-managed Origin/Cookie are observations; browser fetch cannot manually set them or read Set-Cookie. No requests are sent.</p>
      </aside>
    </div>
    <details className={styles.referenceSection}><summary>Complete header definitions</summary>
      {operation.parameters.map(parameter => <div key={parameter.name} id={`${base}.headers.${parameter.name}`} className={styles.header}>
        <h4 id={`${base}.header.${parameter.name}`}>{parameter.name}</h4>
        <Definition title={`${parameter.name} header`} text={parameter.description} value={parameter}/>
      </div>)}
    </details>
    {operation.requestBody && <details className={styles.referenceSection}><summary>Complete logout body contract</summary>
      <Definition title="Optional empty-object JSON" text="This is the complete request-body contract, not bytes to transmit. EmptyObject describes the only accepted JSON value; omitted or empty bytes remain distinct." value={operation.requestBody}/>
      <Definition title="EmptyObject schema" text="Complete local schema. Its existing shared-model anchor remains owned by session discovery for compatibility." value={resolved((operation.requestBody.content['application/json'] as {schema: unknown}).schema)}/>
    </details>}
    <details className={styles.referenceSection}><summary>All response contracts and producer boundaries</summary>
      <div className={styles.responseIntroduction}>
        <h3>Read the producer before the body</h3>
        <p>Auth Lambda errors have exact <code>error</code>/<code>requestId</code> JSON and <code>application/json; charset=utf-8</code>. Configured API Gateway alternatives use message-only JSON and <code>application/json</code>, with no BFF identity or cookie effect. WAF, CloudFront and transport failures may differ or have no JSON.</p>
        <p>{discovery ? 'Clearing Set-Cookie is conditional on authored AUTHENTICATION_REQUIRED with presented invalid input. It is absent for a successful discovery and for a missing-cookie rejection.' : 'Authored 204 has no body or application Content-Type. Logout’s explicit 401 belongs only to the gateway; it is not a requirement to authenticate before clearing a missing cookie.'}</p>
      </div>
      {Object.entries(operation.responses).map(([status, response]) => <details key={status} id={`${base}.responses.${status}`} className={styles.responseContract}>
        <summary>{status} — {notes[status].title}</summary>
        <Definition title={`${status} response`} text={notes[status].text} value={response}/>
        {Array.from(targetDefinitions.keys()).some(id => id.startsWith(`${base}.responses.${status}.`)) && <details className={styles.fieldDefinitions}>
          <summary>Linked response-field definitions</summary>
          {Array.from(targetDefinitions.entries()).filter(([id]) => id.startsWith(`${base}.responses.${status}.`)).map(([id, value]) => <div key={id} id={id}>
            <Definition title={id.slice(`${base}.responses.${status}.`.length)} text="Complete canonical field definition for this response." value={value}/>
          </div>)}
        </details>}
      </details>)}
    </details>
    {linkedDefinitions.length > 0 && <details className={styles.referenceSection}><summary>Shared models and introduction definitions</summary>
      <p>Published shared links retain their session-discovery ownership, including EmptyObject. These complete definitions are documentation objects, not request bodies.</p>
      {linkedDefinitions.map(([id, value]) => <details key={id} id={id}>
        <summary>{id.replace('h01/', '')}</summary><Definition title={id.replace('h01/', '')} text="Complete canonical definition for this published link." value={value}/>
      </details>)}
    </details>}
  </section>;
}
