import React, {useState} from 'react';
import {googleAnchor, googleDefinitions, googleScenarios, googleTargets, type GoogleOperation} from './google-reference';
import {Example} from './OperationExamplePanels';
import {AccountDefinition} from './AccountOperationReference';
import styles from './LoginOperationReference.module.css';

/** Presents one optional Google operation from canonical data with complete inert observations. */
export default function GoogleOperationReference({operation, path, method}: {operation: GoogleOperation; path: string; method: string}): React.JSX.Element {
  const id = operation.operationId, base = googleAnchor(id), prefix = `h03-${id}`;
  const scenarios = googleScenarios(operation);
  const [chosen, setChosen] = useState(scenarios[0].id);
  const scenario = scenarios.find(item => item.id === chosen)!;
  const linked = Array.from(googleDefinitions.entries()).filter(([target]) => googleTargets.get(target) === id && !target.startsWith(`${base}.`));
  return <section id={base} tabIndex={-1} className={styles.pilot} aria-label={`${operation.summary} reference`}>
    <div className={styles.paired}>
      <div className={styles.contract}>
        <p className={styles.endpoint}><span>{method.toUpperCase()}</span> <code>{path}</code></p>
        <h2>{operation.summary}</h2><p>{operation.description}</p>
        <h3>Proof and prerequisites</h3><p>{operation['x-reference'].proof}</p>
        <h3>Returns and limits</h3><p>{operation['x-reference'].returns}</p>
        <p>A 303 is not success proof. The result page performs fresh session discovery; it does not repair unknown provider associations.</p>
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
        <p className={styles.footnote}>Complete fictional .invalid hosts and invented values. All authorization URLs are inert code, never external links. No requests, redirect following or cookie mutation occurs. Shell examples are observations, not instructions to complete OAuth.</p>
      </aside>
    </div>
    <details className={styles.referenceSection}><summary>Complete request headers and callback query parameters</summary>
      {operation.parameters.map(parameter => <div key={`${parameter.in}-${parameter.name}`} id={`${base}.${parameter.in === 'query' ? 'query' : 'headers'}.${parameter.name}`}>
        <h4 id={parameter.in === 'query' ? undefined : `${base}.header.${parameter.name}`}><code>{parameter.name}</code> · {String(parameter.in)} · {parameter.required ? 'required' : 'optional'}</h4>
        <AccountDefinition title={parameter.name} text={parameter.description} value={parameter}/>
      </div>)}
    </details>
    {operation.requestBody ? <details className={styles.referenceSection}><summary>Complete JSON input and body fields</summary>
      <AccountDefinition title="Linking-start body" text={operation.requestBody.description} value={operation.requestBody}/>
      {Array.from(googleDefinitions.entries()).filter(([target]) => target.startsWith(`${base}.body.`)).map(([target, value]) => <div key={target} id={target}>
        <AccountDefinition title={target.slice(`${base}.body.`.length)} text="Preserved existing application password; no provider or destination selection." value={value}/>
      </div>)}
    </details> : <p>No request body: exactly zero bytes. Code/error exclusivity and bound server proof apply to callbacks; no JSON is invented for navigation.</p>}
    <details className={styles.referenceSection}><summary>All status, redirect, header and JSON contracts</summary>
      {Object.entries(operation.responses).map(([status, response]) => <details key={status} id={`${base}.responses.${status}`} className={styles.responseContract}>
        <summary>{status} — {status === 'default' ? 'Unlisted configured gateway errors' : 'Status-selected producer and phase'}</summary>
        <AccountDefinition title={`${status} response`} text={String(response.description)} value={response}/>
        {Array.from(googleDefinitions.entries()).filter(([target]) => target.startsWith(`${base}.responses.${status}.`)).map(([target, value]) => <div key={target} id={target}>
          <AccountDefinition title={target.slice(`${base}.responses.${status}.`.length)} text="Complete canonical field/header definition; absent response bodies stay absent." value={value}/>
        </div>)}
      </details>)}
    </details>
    {linked.length > 0 && <details className={styles.referenceSection}><summary>Shared H03 model and page definitions</summary>
      {linked.map(([target, value]) => <details key={target} id={target}><summary>{target.replace('h03/', '')}</summary>
        <AccountDefinition title={target.replace('h03/', '')} text="Complete page-owned definition; following its link selects this operation." value={value}/>
      </details>)}
    </details>}
  </section>;
}
