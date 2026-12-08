import React, {lazy, Suspense, useState} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Link from '@docusaurus/Link';
import spec from '../data/api/frontend.openapi.json';
import coverage from '../data/api/coverage.json';
import styles from './ApiReference.module.css';

export const document = spec;
type Node = Record<string, unknown>;
export interface Operation {operationId: string; summary: string; description: string; security: Node[];
  parameters: (Node & {name: string; required: boolean; description: string})[];
  requestBody?: {required: boolean; description: string; content: Node}; responses: Record<string, Node>;
  "x-codeSamples": {lang: string; label: string; source: string}[]}
export const operations = Object.entries(spec.paths).flatMap(([path, methods]) =>
  Object.entries(methods).map(([method, operation]) => ({path, method, operation: operation as Operation})));
/** Matches the pinned renderer's document/tag/custom-operation slug construction. */
export const operationAnchor = (id: string): string => `h01/tag/sessions/${id}`;
const Client = lazy(() => import('./ApiReferenceClient'));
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
export function HttpExamples(): React.JSX.Element {
  return <section data-pagefind-ignore><h2>Complete fictional HTTP boundaries</h2>
    <p>{spec['x-example-boundary']}</p>
    {spec['x-http-exchanges'].map(example => <details key={example.name}><summary>{example.name}</summary>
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
      <h3>Responses</h3>{Object.entries(operation.responses).map(([status, response]) => <details key={status}><summary><strong>{status}</strong> — {status === 'default' ? 'Gateway / intermediary alternatives' : 'Authored response'}</summary>
        <p>{String(response.description)}</p><h4>Application response headers</h4>
        {Object.entries((response.headers ?? {}) as Node).map(([name, definition]) => <div key={name}><strong>{name}</strong><JsonValue value={resolved(definition)}/></div>)}
        {response.content ? Object.entries(response.content as Node).map(([media, details]) => <section key={media}><h4>{media}</h4><Schema value={(details as Node).schema}/><h4>Each distinct complete body example</h4><JsonValue value={(details as Node).examples}/></section>)
          : <p><strong>Zero-byte response body. No application Content-Type.</strong></p>}
      </details>)}
    </section>)}
    <details><summary>Reusable schemas and cookie security definition</summary><JsonValue value={spec.components}/></details>
    <HttpExamples/>
  </section>;
}
/** Keeps a failed lazy import/render readable without falling back to a remote renderer or request service. */
class ReferenceBoundary extends React.Component<{children: React.ReactNode}, {failed: boolean}> {
  state = {failed: false};
  static getDerivedStateFromError(): {failed: boolean} {return {failed: true};}
  render(): React.ReactNode {return this.state.failed ? <StaticReference message="The visual reference is unavailable. The complete static contract remains below."/> : this.props.children;}
}
/** Lists future groups as coverage metadata; only current operation links enter the implemented reference. */
export function ApiInventory(): React.JSX.Element {
  return <div className={styles.scroll}><table><thead><tr><th>Group</th><th>Method / application path</th><th>Formal reference</th></tr></thead><tbody>
    {coverage.groups.flatMap(group => group.operations.map(entry => <tr key={entry}><td>{group.id} — {group.title}</td><td><code>{entry}</code></td><td>{group.formalized
      ? <Link to={`/api/authentication-sessions/#${operationAnchor(operations.find(item => `${item.method.toUpperCase()} ${item.path}` === entry)!.operation.operationId)}`}>Source-reviewed H01</Link>
      : 'Planned — not in OpenAPI yet'}</td></tr>))}
  </tbody></table></div>;
}
/** Links the actual reviewed owners and records local equivalence rather than claiming fresh remote validation. */
export function ApiSources(): React.JSX.Element {
  return <details><summary>Source ownership and review provenance</summary><p>Reviewed {coverage.reviewDate} at <code>{coverage.reviewRevision}</code>. {coverage.citationNote}</p><ul>
    {coverage.sources.map(source => <li key={source.path}><a href={`https://github.com/Alvin-Janton/SOC_BOT/blob/${coverage.citationRevision}/${source.path}`}>{source.path}</a></li>)}
  </ul></details>;
}
/** Mounts the client-only renderer behind the canonical server/loading/error contract; no runtime imports. */
export default function ApiReference(): React.JSX.Element {
  const [staticMode, setStaticMode] = useState(false);
  return <div className={styles.root}><nav aria-label="Authentication operations" className={styles.operationNav}>
    {operations.map(({method, path, operation}) => <a key={operation.operationId} href={`#${operationAnchor(operation.operationId)}`}>{method.toUpperCase()} {path}</a>)}
  </nav><button type="button" onClick={() => setStaticMode(value => !value)}>{staticMode ? 'Open visual reference' : 'Read static contract'}</button>
    <BrowserOnly fallback={<StaticReference message="Complete static contract; the optional visual explorer loads locally with JavaScript."/>}>{() => staticMode ? <StaticReference/> : <ReferenceBoundary><Suspense fallback={<StaticReference message="Loading the locally bundled explorer; complete contracts remain readable."/>}><Client/></Suspense></ReferenceBoundary>}</BrowserOnly>
  </div>;
}
