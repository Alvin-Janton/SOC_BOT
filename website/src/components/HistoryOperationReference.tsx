import React, {useState} from 'react';
import {historyAnchor, historyDefinitions, historyScenarios, historyTargets, type HistoryOperation} from './history-reference';
import {Example} from './OperationExamplePanels';
import {AccountDefinition} from './AccountOperationReference';
import styles from './LoginOperationReference.module.css';

/** Presents one read-only history contract using complete inert observations and the existing paired tools. */
export default function HistoryOperationReference({operation, path, method}: {operation: HistoryOperation; path: string; method: string}): React.JSX.Element {
  const id = operation.operationId, base = historyAnchor(id), prefix = `h05-${id}`;
  const scenarios = historyScenarios(operation);
  const [chosen, setChosen] = useState(scenarios[0].id);
  const scenario = scenarios.find(item => item.id === chosen)!;
  const linked = Array.from(historyDefinitions.entries()).filter(([target]) => historyTargets.get(target) === id && !target.startsWith(`${base}.`));
  return <section id={base} tabIndex={-1} className={styles.pilot} aria-label={`${operation.summary} reference`}>
    <div className={styles.paired}>
      <div className={styles.contract}>
        <p className={styles.endpoint}><span>{method.toUpperCase()}</span> <code>{path}</code></p>
        <h2>{operation.summary}</h2><p>{operation.description}</p>
        <h3>Proof and prerequisites</h3><p>{operation['x-reference'].proof}</p>
        <h3>Returns and limits</h3><p>{operation['x-reference'].returns}</p>
        <p>No request body: exactly zero bytes. Only the optional cursor query is accepted; messages additionally require the exact conversationId path. Cookie identity and server ownership checks remain independent of both.</p>
        <p>Retry and cancellation fields are advisory observations. Reading history neither submits a retry nor requests Stop; H06 owns those separate endpoints.</p>
      </div>
      <aside className={styles.example} aria-label={`Selected ${operation.summary.toLowerCase()} example`}>
        <label htmlFor={`${prefix}-scenario`}>Example scenario</label>
        <select id={`${prefix}-scenario`} value={chosen} onChange={event => setChosen(event.target.value)}>
          {[true, false].map(paired => <optgroup key={String(paired)} label={paired ? 'Paired HTTP exchanges' : 'Response-only examples'}>
            {scenarios.filter(item => Boolean(item.request) === paired).map(item => <option key={item.id} value={item.id}>{item.label} — {item.response.status} · {item.producer}</option>)}
          </optgroup>)}
        </select>
        <p className={styles.status}><strong>{scenario.response.status}</strong> · {scenario.producer} · {scenario.request ? 'Paired HTTP exchange' : 'Response only'}</p>
        <p className={styles.context}>{scenario.note}</p>
        <div data-pagefind-ignore><Example scenario={scenario} prefix={prefix} method={method.toUpperCase()} path={path}/></div>
        <p className={styles.footnote}>Complete invented .invalid-host observations. No live request, credential input, cookie mutation, execution or automatic retry occurs. JSON Body shows no value or copy action when no body exists.</p>
      </aside>
    </div>
    <details className={styles.referenceSection}><summary>Complete path, query and header definitions</summary>
      {operation.parameters.map(parameter => <div key={`${parameter.in}-${parameter.name}`} id={`${base}.${parameter.in === 'query' ? 'query' : parameter.in === 'path' ? 'path' : 'headers'}.${parameter.name}`}>
        <h4 id={parameter.in === 'header' ? `${base}.header.${parameter.name}` : undefined}><code>{parameter.name}</code> · {String(parameter.in)} · {parameter.required ? 'required' : 'optional'}</h4>
        <AccountDefinition title={parameter.name} text={parameter.description} value={parameter}/>
      </div>)}
    </details>
    <details className={styles.referenceSection}><summary>Opaque cursor bindings and complete decoded fiction</summary>
      <div id={`${base}.cursor`}><AccountDefinition title="Position, not authority" text="Decoded shape is implementation explanation only; clients copy the opaque nextCursor unchanged. This is not a public cursor-construction API or a signed token." value={operation['x-cursor-explanation']}/></div>
      <div id={`${base}.cursor.decoded`}><AccountDefinition title="Complete fictional decoded position" text="Server configuration and authenticated owner independently validate the position; list and message bindings differ." value={operation['x-cursor-explanation'].decoded}/></div>
    </details>
    <details className={styles.referenceSection}><summary>All status-selected JSON contracts</summary>
      {Object.entries(operation.responses).map(([status, response]) => <details key={status} id={`${base}.responses.${status}`} className={styles.responseContract}>
        <summary>{status} — {status === '200' ? 'Complete public page' : 'Producer-specific failure'}</summary>
        <AccountDefinition title={`${status} response`} text={String(response.description)} value={response}/>
        {Array.from(historyDefinitions.entries()).filter(([target]) => target.startsWith(`${base}.responses.${status}.`)).map(([target, value]) => <div key={target} id={target}>
          <AccountDefinition title={target.slice(`${base}.responses.${status}.`.length)} text="Complete canonical field/header definition. Error envelope and status metadata are separate contracts." value={value}/>
        </div>)}
      </details>)}
    </details>
    {linked.length > 0 && <details className={styles.referenceSection}><summary>Shared H05 models and page definitions</summary>
      {linked.map(([target, value]) => <details key={target} id={target}><summary>{target.replace('h05/', '')}</summary>
        <AccountDefinition title={target.replace('h05/', '')} text="Complete page-owned local definition; linked ownership selects the operation that renders it." value={value}/>
      </details>)}
    </details>}
  </section>;
}
