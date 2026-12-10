import React, {useState} from 'react';
import {Copy} from 'lucide-react';
import styles from './LoginOperationReference.module.css';
import LoginCode from './LoginExampleCode';

export type HttpObservation = {status?: number; method?: string; url?: string; headers: Record<string, string | readonly string[] | undefined>; body?: unknown};
export type Scenario = {id: string; label: string; producer: string; note: string; response: HttpObservation; request?: HttpObservation};
/** Copies exactly the labeled inert value, without executing a request or saving preferences. */
export function CopyValue({value, label}: {value: string; label: string}): React.JSX.Element {
  const [feedback, setFeedback] = useState('');
  return <span className={styles.copy}><button type="button" title={label} aria-label={label} onClick={() => {
    void navigator.clipboard.writeText(value).then(() => setFeedback('Copied'), () => setFeedback('Copy unavailable; select the text.'));
  }}><Copy size={16} aria-hidden="true"/></button><span role="status">{feedback}</span></span>;
}
type RequestFormat = 'curl' | 'json-body' | 'http-observation';
/** Quotes each complete argument for POSIX shells, including embedded apostrophes. */
function shellQuote(value: string): string {return "'" + value.replaceAll("'", "'\"'\"'") + "'";}
/** Builds an inert command from this scenario's exact request; it is never executed. */
export function requestCurl(request: HttpObservation): string {
  const lines = [`curl --request ${request.method} ${shellQuote(request.url!)}`];
  for (const [name, value] of Object.entries(request.headers)) {
    if (value !== undefined) for (const item of typeof value === 'string' ? [value] : value) lines.push(`  --header ${shellQuote(`${name}: ${item}`)}`);
  }
  if (Object.hasOwn(request, 'body')) lines.push(`  --data ${shellQuote(typeof request.body === 'string' ? request.body : JSON.stringify(request.body))}`);
  return lines.join(' \\\n');
}
/** Highlights complete canonical JSON through the approved JSON-only soft-wrapped viewer. */
export function LoginJson({value}: {value: unknown}): React.JSX.Element {
  return <LoginCode text={JSON.stringify(value, null, 2)} language="json"/>;
}
/** Separates the body/headers/full observation, with one explicit copy action for each representation. */
export function ObservationDetails({observation, direction}: {observation: HttpObservation; direction: 'request' | 'response'}): React.JSX.Element {
  const title = direction === 'request' ? 'Request' : 'Response';
  return <>
    <details><summary>{title} headers</summary><div className={styles.detailLabel}><span>{title} headers only</span>
      <CopyValue value={JSON.stringify(observation.headers, null, 2)} label={`Copy ${direction} headers`}/></div><LoginJson value={observation.headers}/></details>
    {direction === 'response' && <details><summary>Full response HTTP observation</summary><p>Complete selected status/headers/body observation, excluding transport-generated headers.</p>
      <CopyValue value={JSON.stringify(observation, null, 2)} label="Copy full response HTTP observation"/><LoginJson value={observation}/></details>}
  </>;
}
/** Shows two simultaneous, complete code tools with one shared scenario and no executable controls. */
export function Example({scenario, prefix = 'login', method = 'POST', path = '/api/auth/login', responsePanel}: {scenario: Scenario; prefix?: string; method?: string; path?: string; responsePanel?: React.ReactNode}): React.JSX.Element {
  const [format, setFormat] = useState<RequestFormat>('curl');
  const request = scenario.request;
  const hasJsonBody = request !== undefined && Object.hasOwn(request, 'body') && request.body !== '';
  const requestText = request ? format === 'curl' ? requestCurl(request) : format === 'json-body' && !hasJsonBody ? undefined : JSON.stringify(format === 'json-body' ? request.body : request, null, 2) : undefined;
  const formatLabel = format === 'curl' ? 'cURL' : format === 'json-body' ? 'JSON body' : 'full request HTTP observation';
  return <>
    <section className={styles.panel} aria-labelledby={`${prefix}-request-heading`} data-pagefind-ignore>
      <div className={styles.panelHeading}><h3 id={`${prefix}-request-heading`}>Request</h3><span><strong>{method}</strong> {path}</span></div>
      <div className={styles.panelControls}><label htmlFor={`${prefix}-request-format`}>Request format</label>
        <select id={`${prefix}-request-format`} value={format} disabled={!request} onChange={event => setFormat(event.target.value as RequestFormat)}>
          <option value="curl">cURL</option><option value="json-body">JSON Body</option><option value="http-observation">Full HTTP Observation</option>
        </select>
        {requestText !== undefined && <CopyValue key={`${scenario.id}-${format}`} value={requestText} label={`Copy ${formatLabel}`}/>}
      </div>
      {!request ? <p className={styles.unpaired}>No paired request for this response-only example. The disabled format selector does not imply an empty request body.</p> : <>
        <p className={styles.formatNote}>{format === 'curl' ? 'Complete POSIX-shell sample; not PowerShell or browser fetch. Never executed here.' : format === 'json-body' ? hasJsonBody ? 'Only the JSON body sent with this request; headers are separate below.' : 'This paired request transmits no JSON body; headers are separate below.' : 'Complete method/URL/headers/body documentation observation; this outer object is not the JSON body sent to the API.'}</p>
        {requestText === undefined ? <p className={styles.unpaired}>{Object.hasOwn(request, 'body') ? 'Empty request body: zero bytes. No JSON value is transmitted.' : 'No request body: zero bytes. No JSON value is transmitted.'}</p> : <LoginCode text={requestText} language={format === 'curl' ? 'bash' : 'json'}/>}
        <ObservationDetails observation={request!} direction="request"/>
      </>}
    </section>
    {responsePanel ?? <section className={styles.panel} aria-labelledby={`${prefix}-response-heading`} data-pagefind-ignore>
      <div className={styles.panelHeading}><h3 id={`${prefix}-response-heading`}>Response</h3><span><strong>{scenario.response.status}</strong> · {scenario.producer}</span></div>
      {scenario.response.status !== undefined && scenario.response.status >= 300 && scenario.response.status < 400 && <><div className={styles.detailLabel}><span>Redirect Location and independent header fields</span><CopyValue value={JSON.stringify(scenario.response.headers, null, 2)} label="Copy redirect headers"/></div><LoginJson value={scenario.response.headers}/><p className={styles.unpaired}>Location is never followed here. Separate Set-Cookie array values represent separate wire header fields.</p></>}
      {Object.hasOwn(scenario.response, 'body') ? <><div className={styles.detailLabel}><span>JSON response body</span><CopyValue key={scenario.id} value={JSON.stringify(scenario.response.body, null, 2)} label="Copy response body"/></div>
        <LoginJson value={scenario.response.body}/></> : <p className={styles.unpaired}>Empty response: exactly zero body bytes. No application Content-Type. Headers and the complete HTTP observation remain available below.</p>}
      <ObservationDetails observation={scenario.response} direction="response"/>
    </section>}
  </>;
}
