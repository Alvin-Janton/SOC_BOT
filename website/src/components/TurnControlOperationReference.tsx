import React, {useState} from 'react';
import {turnControlAnchor, turnControlDefinitions, turnControlScenarios, turnControlTargets, type TurnControlOperation} from './turn-control-reference';
import {Example} from './OperationExamplePanels';
import {AccountDefinition} from './AccountOperationReference';
import styles from './LoginOperationReference.module.css';

/** Presents one preparation or Stop contract using complete inert observations and the existing paired tools. */
export default function TurnControlOperationReference({operation, path, method}: {operation: TurnControlOperation; path: string; method: string}): React.JSX.Element {
  const id = operation.operationId, base = turnControlAnchor(id), prefix = `h06-${id}`;
  const scenarios = turnControlScenarios(operation);
  const [chosen, setChosen] = useState(scenarios[0].id);
  const scenario = scenarios.find(item => item.id === chosen)!;
  const linked = Array.from(turnControlDefinitions.entries()).filter(([target]) => turnControlTargets.get(target) === id && !target.startsWith(`${base}.`));
  return <section id={base} tabIndex={-1} className={styles.pilot} aria-label={`${operation.summary} reference`}>
    <div className={styles.paired}>
      <div className={styles.contract}>
        <p className={styles.endpoint}><span>{method.toUpperCase()}</span> <code>{path}</code></p>
        <h2>{operation.summary}</h2><p>{operation.description}</p>
        <h3>Proof and prerequisites</h3><p>{operation['x-reference'].proof}</p>
        <h3>Returns and limits</h3><p>{operation['x-reference'].returns}</p>
        {operation.requestBody ? <p>Exactly one attemptId in a bounded JSON object. Stop targets this captured attempt only; IDs never select the owner.</p> : <p>No request body: exactly zero bytes. Preparation has no query controls, acquires no lease and performs no execution.</p>}
        <p>Preparation is advisory; chat admission is a separate H04 submission. A stopping receipt records durable intent; worker observation and terminal persistence happen separately.</p>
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
    <details className={styles.referenceSection}><summary>Complete path and header definitions</summary>
      {operation.parameters.map(parameter => <div key={`${parameter.in}-${parameter.name}`} id={`${base}.${parameter.in === 'query' ? 'query' : parameter.in === 'path' ? 'path' : 'headers'}.${parameter.name}`}>
        <h4 id={parameter.in === 'header' ? `${base}.header.${parameter.name}` : undefined}><code>{parameter.name}</code> · {String(parameter.in)} · {parameter.required ? 'required' : 'optional'}</h4>
        <AccountDefinition title={parameter.name} text={parameter.description} value={parameter}/>
      </div>)}
    </details>
    {operation.requestBody && <details className={styles.referenceSection}><summary>Complete cancellation body and raw parsing limits</summary>
      <AccountDefinition title="Cancellation body" text={operation.requestBody.description} value={operation.requestBody}/>
      {Array.from(turnControlDefinitions.entries()).filter(([target]) => target.startsWith(`${base}.body.`)).map(([target, value]) => <div key={target} id={target}>
        <AccountDefinition title={target.slice(`${base}.body.`.length)} text="Only the captured attempt ID; no revision, query, retry flag or token is accepted." value={value}/>
      </div>)}
    </details>}
    <details className={styles.referenceSection}><summary>All status-selected JSON contracts</summary>
      {Object.entries(operation.responses).map(([status, response]) => <details key={status} id={`${base}.responses.${status}`} className={styles.responseContract}>
        <summary>{status} — {status === '200' || status === '202' ? 'Status-selected preparation or receipt' : 'Producer-specific failure'}</summary>
        <AccountDefinition title={`${status} response`} text={String(response.description)} value={response}/>
        {Array.from(turnControlDefinitions.entries()).filter(([target]) => target.startsWith(`${base}.responses.${status}.`)).map(([target, value]) => <div key={target} id={target}>
          <AccountDefinition title={target.slice(`${base}.responses.${status}.`.length)} text="Complete canonical field/header definition. Status-selected receipt and error envelopes are separate contracts." value={value}/>
        </div>)}
      </details>)}
    </details>
    {linked.length > 0 && <details className={styles.referenceSection}><summary>Shared H06 models and page definitions</summary>
      {linked.map(([target, value]) => <details key={target} id={target}><summary>{target.replace('h06/', '')}</summary>
        <AccountDefinition title={target.replace('h06/', '')} text="Complete page-owned local definition; linked ownership selects the operation that renders it." value={value}/>
      </details>)}
    </details>}
  </section>;
}
