import React, {useEffect, useRef, useState} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import spec from '../data/api/frontend.openapi.json';
import coverage from '../data/api/coverage.json';
import styles from './ApiReference.module.css';
import LoginOperationReference from './LoginOperationReference';
import SessionOperationReference from './SessionOperationReference';
import {Download} from 'lucide-react';

export const document = spec;
type Node = Record<string, unknown>;
export interface Operation {operationId: string; summary: string; description: string; security: Node[];
  parameters: (Node & {name: string; required: boolean; description: string})[];
  requestBody?: {required: boolean; description: string; content: Node}; responses: Record<string, Node>;
  "x-codeSamples": {lang: string; label: string; source: string}[]}
export const allOperations = Object.entries(spec.paths).flatMap(([path, methods]) =>
  Object.entries(methods).map(([method, operation]) => ({path, method, operation: operation as Operation})));
// Explicit H01 scope: adding another API group must not change published models or owners.
export const operations = allOperations.filter(({operation}) => ['passwordLogin', 'getCurrentSession', 'logoutCurrentSession'].includes(operation.operationId));
const h01Schemas = ['PasswordLogin', 'PublicSession', 'EmptyObject', 'AuthError', 'GatewayError', 'INVALID_INPUT', 'AUTHENTICATION_FAILED',
  'AUTHENTICATION_CHALLENGE', 'AUTHENTICATION_REQUIRED', 'INVALID_ORIGIN', 'ACCOUNT_NOT_CONFIRMED', 'ACCOUNT_CONTEXT_CHANGED',
  'BODY_TOO_LARGE', 'UNSUPPORTED_MEDIA_TYPE', 'THROTTLED', 'INVALID_CONFIGURATION', 'SESSION_UNAVAILABLE'];
const h01Components = {...spec.components, schemas: Object.fromEntries(Object.entries(spec.components.schemas).filter(([name]) => h01Schemas.includes(name))),
  headers: Object.fromEntries(Object.entries(spec.components.headers).filter(([name]) => ['NoStore', 'NoSniff', 'SessionCookie'].includes(name)))};
/** Matches the pinned renderer's document/tag/custom-operation slug construction. */
export function operationAnchor(id: string): string {return `h01/tag/sessions/${id}`;}
/** Resolves only canonical local components; there is no network resolver. */
export function resolved(value: unknown): Node {
  const node = value as Node;
  if (typeof node?.$ref !== 'string') return node;
  return node.$ref.slice(2).split('/').reduce((at, key) => (at as Node)[key], spec as unknown) as Node;
}
/** Displays complete, copyable canonical JSON; synthetic values stay out of search. */
export function JsonValue({value}: {value: unknown}): React.JSX.Element {
  return <pre tabIndex={0} data-pagefind-ignore><code>{JSON.stringify(value, null, 2)}</code></pre>;
}
/** Copies only inert documentation text, reporting failure without contacting a service. */
export function CopyText({text, label}: {text: string; label: string}): React.JSX.Element {
  const [status, setStatus] = useState('');
  return <><button type="button" onClick={() => {void navigator.clipboard.writeText(text).then(() => setStatus('Copied'), () => setStatus('Copy unavailable; select the text.'));}}>{label}</button><span role="status"> {status}</span></>;
}
/** Shows the selected native HTTP boundaries from the canonical description, without proxy wrappers. */
export function HttpExamples({excludeLogin = false}: {excludeLogin?: boolean}): React.JSX.Element {
  return <section data-pagefind-ignore><h2>Complete fictional HTTP boundaries</h2>
    <p>{spec['x-example-boundary']}</p>
    {spec['x-http-exchanges'].filter(example => operations.some(({operation}) => operation.operationId === example.operationId) && (!excludeLogin || example.operationId !== 'passwordLogin')).map(example => <details key={example.name}><summary>{example.name}</summary>
      <p>{example.note}</p><h3>Request</h3><JsonValue value={example.request}/>
      <CopyText text={JSON.stringify(example.request, null, 2)} label="Copy request observation"/>
      <h3>Response</h3><JsonValue value={example.response}/>
      {example.response.status === 204 && <p><strong>Response body: zero bytes.</strong> No application Content-Type.</p>}
      <CopyText text={JSON.stringify(example.response, null, 2)} label="Copy response observation"/>
    </details>)}
  </section>;
}
/** Renders a compact schema property table from canonical data, retaining full definitions in disclosures. */
function Schema({value}: {value: unknown}): React.JSX.Element {
  const schema = resolved(value);
  const properties = schema.properties as Record<string, Node> | undefined;
  const required = schema.required as string[] | undefined;
  return <>{properties && <div className={styles.scroll}><table><thead><tr><th>Field</th><th>Required</th><th>Type / meaning</th></tr></thead><tbody>
    {Object.entries(properties).map(([name, property]) => <tr key={name}><td><code>{name}</code></td><td>{required?.includes(name) ? 'Required' : 'Optional'}</td><td>{String(property.type ?? 'See schema')} — {String(property.description ?? 'See complete schema constraints below.')}</td></tr>)}
  </tbody></table></div>}<details><summary>Complete schema</summary><JsonValue value={schema}/></details></>;
}
/** Provides the same canonical operation contracts for SSR, loading, errors and no-JavaScript readers. */
export function StaticReference({message}: {message?: string}): React.JSX.Element {
  const brokenLinks = useBrokenLinks();
  for (const {operation} of operations) brokenLinks.collectAnchor(operationAnchor(operation.operationId));
  return <section aria-label="Static API reference">{message && <p role="status">{message}</p>}
    {operations.map(({path, method, operation}) => <section key={operation.operationId} id={operationAnchor(operation.operationId)} tabIndex={-1} className={styles.operation}>
      <h2><span className={styles.method}>{method.toUpperCase()}</span> <code>{path}</code></h2><h3>{operation.summary}</h3><p>{operation.description}</p>
      <p><strong>Identity:</strong> {operation.security.length ? 'A valid opaque application cookie is required.' : 'No unconditionally valid prior session required; conditional cookie/binding rules still apply.'}</p>
      <div className={styles.scroll}><table><thead><tr><th>Header parameter</th><th>Requirement</th><th>Meaning</th></tr></thead><tbody>
        {operation.parameters.map(parameter => <tr key={parameter.name}><td><code>{parameter.name}</code></td><td>{parameter.required ? 'Required' : 'Optional'}</td><td>{parameter.description}</td></tr>)}
      </tbody></table></div>
      {operation.requestBody ? <><h3>Request body ({operation.requestBody.required ? 'required' : 'optional'})</h3><p>{operation.requestBody.description}</p>
        {Object.entries(operation.requestBody.content).map(([media, details]) => <section key={media}><h4>{media}</h4><Schema value={(details as Node).schema}/><details><summary>Complete body examples</summary><JsonValue value={(details as Node).examples}/></details></section>)}</>
        : <p><strong>No request body.</strong> No path or query parameters.</p>}
      <details data-pagefind-ignore><summary>Copyable fictional request sample</summary><p>POSIX shell cURL, not browser JavaScript or PowerShell; .invalid is non-routable and every credential is documentation-only. There is no run button.</p>
        {operation['x-codeSamples'].map(sample => <div key={sample.label}><pre tabIndex={0}><code>{sample.source}</code></pre><CopyText text={sample.source} label="Copy fictional cURL"/></div>)}
      </details>
      <h3>Responses</h3>{Object.entries(operation.responses).map(([status, response]) => <details key={status}><summary><strong>{status}</strong> — {status === 'default' ? 'Unlisted configured gateway statuses' : 'Status-selected response variants'}</summary>
        <p>{String(response.description)}</p><h4>Application response headers</h4>
        {Object.entries((response.headers ?? {}) as Node).map(([name, definition]) => <div key={name}><strong>{name}</strong><JsonValue value={resolved(definition)}/></div>)}
        {response.content ? Object.entries(response.content as Node).map(([media, details]) => <section key={media}><h4>{media}</h4><Schema value={(details as Node).schema}/><h4>Each distinct complete body example</h4><JsonValue value={(details as Node).examples}/></section>)
          : <p><strong>Zero-byte response body. No application Content-Type.</strong></p>}
      </details>)}
    </section>)}
    <details><summary>Reusable schemas and cookie security definition</summary><JsonValue value={h01Components}/></details>
    <details><summary>Field and schema link definitions</summary>{Array.from(targetDefinitions.entries()).map(([id, value]) => <section key={id} id={id} tabIndex={-1} className={styles.operation}>
      <h3><code>{id}</code></h3><JsonValue value={value}/></section>)}</details>
    <HttpExamples/>
  </section>;
}
/** Keeps a failed local render readable without falling back to a remote renderer or request service. */
class ReferenceBoundary extends React.Component<{children: React.ReactNode}, {failed: boolean}> {
  state = {failed: false};
  static getDerivedStateFromError(): {failed: boolean} {return {failed: true};}
  render(): React.ReactNode {return this.state.failed ? <StaticReference message="The visual reference is unavailable. The complete static contract remains below."/> : this.props.children;}
}
/** Lists future groups as coverage metadata; only current operation links enter the implemented reference. */
export function ApiInventory(): React.JSX.Element {
  return <div className={styles.scroll}><table><thead><tr><th>Group</th><th>Method / application path</th><th>Formal reference</th></tr></thead><tbody>
    {coverage.groups.flatMap(group => group.operations.map(entry => <tr key={entry}><td>{group.id} — {group.title}</td><td><code>{entry}</code></td><td>{group.formalized
      ? <Link to={`${group.id === 'H01' ? '/api/authentication-sessions/' : group.id === 'H02' ? '/api/account-registration-recovery/' : group.id === 'H03' ? '/api/google-login-linking/' : group.id === 'H04' ? '/api/chat-streaming/' : group.id === 'H05' ? '/api/conversations-messages/' : group.id === 'H06' ? '/api/retry-cancellation/' : '/api/health/'}#${group.id === 'H01'
        ? operationAnchor(allOperations.find(item => `${item.method.toUpperCase()} ${item.path}` === entry)!.operation.operationId)
        : `${group.id === 'H02' ? 'h02/tag/accounts' : group.id === 'H03' ? 'h03/tag/google' : group.id === 'H04' ? 'h04/tag/chat' : group.id === 'H05' ? 'h05/tag/history' : group.id === 'H06' ? 'h06/tag/turn-control' : 'h07/tag/health'}/${allOperations.find(item => `${item.method.toUpperCase()} ${item.path}` === entry)!.operation.operationId}`}`}>Source-reviewed {group.id}</Link>
      : 'Planned — not in OpenAPI yet'}</td></tr>))}
  </tbody></table></div>;
}
/** Links the actual reviewed owners and records local equivalence rather than claiming fresh remote validation. */
export function ApiSources(): React.JSX.Element {
  return <details><summary>Source ownership and review provenance</summary><p>Initial login presentation and gateway correction reviewed {coverage.presentationReview.date} at <code>{coverage.presentationReview.revision}</code>. Session/logout presentation reviewed {coverage.presentationReview.sessionLogout.date} at <code>{coverage.presentationReview.sessionLogout.revision}</code>; canonical contracts unchanged. Runtime source review remains below.</p><p>Reviewed {coverage.reviewDate} at <code>{coverage.reviewRevision}</code>. {coverage.citationNote}</p><ul>
    {coverage.sources.map(source => <li key={source.path}><a href={`https://github.com/Alvin-Janton/SOC_BOT/blob/${coverage.citationRevision}/${source.path}`}>{source.path}</a></li>)}
  </ul></details>;
}
/** Finite canonical destinations; arbitrary hash text never becomes a selector or operation name. */
export const referenceTargets = new Map<string, string>();
export const targetDefinitions = new Map<string, unknown>();
/** Enumerates only finite, documented object properties, including composed error envelopes. */
export function schemaFields(value: unknown, prefix = ''): [string, unknown][] {
  const schema = resolved(value);
  if (!schema) return [];
  const own = Object.entries((schema.properties ?? {}) as Node).flatMap(([name, field]) => {
    const path = prefix ? `${prefix}.${name}` : name;
    return [[path, field] as [string, unknown], ...schemaFields(field, path)];
  });
  return [...own, ...(['allOf', 'oneOf'] as const).flatMap(key => ((schema[key] ?? []) as unknown[]).flatMap(child => schemaFields(child, prefix)))];
}
for (const {operation} of operations) {
  const base = operationAnchor(operation.operationId);
  referenceTargets.set(base, operation.operationId);
  for (const parameter of operation.parameters) {
    for (const kind of ['headers', 'header']) {
      const id = `${base}.${kind}.${parameter.name}`;
      referenceTargets.set(id, operation.operationId); targetDefinitions.set(id, parameter);
    }
  }
  if (operation.requestBody) {
    const body = resolved((operation.requestBody.content['application/json'] as Node).schema);
    for (const [name, value] of schemaFields(body)) {const id = `${base}.body.${name}`; referenceTargets.set(id, operation.operationId); targetDefinitions.set(id, value);}
  }
  for (const [status, response] of Object.entries(operation.responses)) {
    const schema = resolved(((response.content as Node | undefined)?.['application/json'] as Node | undefined)?.schema);
    const responseId = `${base}.responses.${status}`;
    referenceTargets.set(responseId, operation.operationId); targetDefinitions.set(responseId, response);
    for (const [name, value] of schemaFields(schema)) {const id = `${responseId}.${name}`; referenceTargets.set(id, operation.operationId); targetDefinitions.set(id, value);}
  }
}
for (const [name, schema] of Object.entries(h01Components.schemas)) {
  const base = `h01/models/${name.replaceAll('_', '-')}`;
  const owner = name === 'PasswordLogin' ? 'passwordLogin' : 'getCurrentSession';
  referenceTargets.set(base, owner); targetDefinitions.set(base, schema);
  for (const [key, value] of schemaFields(schema)) {referenceTargets.set(`${base}.${key}`, owner); targetDefinitions.set(`${base}.${key}`, value);}
}
referenceTargets.set('h01/models', 'getCurrentSession');
referenceTargets.set('h01/description/introduction', 'getCurrentSession');
referenceTargets.set('h01/tag/sessions', 'passwordLogin');
targetDefinitions.set('h01/models', h01Components.schemas);
targetDefinitions.set('h01/description/introduction', spec['x-reference-pages'].h01.info);
targetDefinitions.set('h01/tag/sessions', spec['x-reference-pages'].h01.tags);
/** Decodes only known fragments; malformed and unknown values leave the current selection intact. */
export function requestedTarget(): string | undefined {
  try {const id = decodeURIComponent(window.location.hash.slice(1)); return referenceTargets.has(id) ? id : undefined;}
  catch {return undefined;}
}
/** Opens containing native disclosures and focuses an exact ID inside this reference only. */
export function revealTarget(root: HTMLDivElement | null): void {
  const id = requestedTarget();
  const target = id ? window.document.getElementById(id) : null;
  if (!target || !root?.contains(target)) return;
  if (target instanceof HTMLDetailsElement) target.open = true;
  for (let parent = target.parentElement; parent && parent !== root; parent = parent.parentElement) {
    if (parent instanceof HTMLDetailsElement) parent.open = true;
  }
  target.tabIndex = -1; target.scrollIntoView({block: 'start'}); target.focus({preventScroll: true});
}
/** Owns operation selection and native history; only intentional anchor navigation adds history. */
function InteractiveReference(): React.JSX.Element {
  const routeLocation = useLocation();
  const [selected, setSelected] = useState('passwordLogin');
  const [staticMode, setStaticMode] = useState(false);
  const [navigation, setNavigation] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const brokenLinks = useBrokenLinks();
  for (const id of Array.from(referenceTargets.keys())) brokenLinks.collectAnchor(id);
  useEffect(() => {
    const sync = (): void => {
      const target = requestedTarget();
      if (window.location.hash === '') setSelected('passwordLogin');
      else if (target) setSelected(referenceTargets.get(target)!);
      setNavigation(value => value + 1);
    };
    sync(); window.addEventListener('hashchange', sync); window.addEventListener('popstate', sync);
    return () => {window.removeEventListener('hashchange', sync); window.removeEventListener('popstate', sync);};
  // Same-page Docusaurus links can remove the fragment without a native hashchange.
  }, [routeLocation]);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => revealTarget(root.current));
    return () => window.cancelAnimationFrame(frame);
  }, [selected, staticMode, navigation]);
  return <div ref={root} className={styles.root}><nav aria-label="Authentication operations" className={styles.operationNav}>
    {operations.map(({method, path, operation}) => <a key={operation.operationId} href={`#${operationAnchor(operation.operationId)}`}
      aria-current={selected === operation.operationId ? 'page' : undefined} onClick={event => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        setStaticMode(false); setSelected(operation.operationId);
        if (window.location.hash === `#${operationAnchor(operation.operationId)}`) {event.preventDefault(); setNavigation(value => value + 1);}
      }}>{method.toUpperCase()} {path}</a>)}
  </nav>
    {staticMode ? <StaticReference/> : <ReferenceBoundary key={selected}>
      {selected === 'passwordLogin' ? <LoginOperationReference/> : <SessionOperationReference key={selected} operationId={selected as 'getCurrentSession' | 'logoutCurrentSession'}/>}
    </ReferenceBoundary>}
    <details data-pagefind-ignore><summary>Complete contract and local download</summary>
      <p>Canonical OpenAPI {spec.info.version}. Complete nineteen-operation mapped frontend contract, including H01–H07 and optional dev-only Google routes; non-routable documentation only.</p>
      <a download="soc-bot-frontend-partial-local-review.openapi.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(spec, null, 2))}`} title="Download complete canonical OpenAPI JSON"><Download size={16} aria-hidden="true"/> Download OpenAPI JSON</a>{' '}
      <CopyText text={JSON.stringify(spec, null, 2)} label="Copy OpenAPI JSON"/>{' '}
      <button type="button" onClick={() => setStaticMode(value => !value)}>{staticMode ? 'Open visual reference' : 'Read static contract'}</button>
    </details>
  </div>;
}
/** Keeps complete canonical-data SSR/no-JavaScript coverage without competing with the interactive pilot. */
export default function ApiReference(): React.JSX.Element {
  const brokenLinks = useBrokenLinks();
  for (const id of Array.from(referenceTargets.keys())) brokenLinks.collectAnchor(id);
  return <BrowserOnly fallback={<div className={styles.root}><StaticReference message="Complete static contract; the optional operation views load locally with JavaScript."/></div>}>{() => <InteractiveReference/>}</BrowserOnly>;
}
