import React, {useState} from 'react';
import {resolved} from './ApiReference';
import {accountAnchor, accountDefinitions, accountScenarios, accountTargets, type AccountOperation} from './account-reference';
import {Example, LoginJson} from './OperationExamplePanels';
import styles from './LoginOperationReference.module.css';

/** Pairs one concise explanation with its corresponding complete canonical object. */
export function AccountDefinition({title, text, value}: {title: string; text: string; value: unknown}): React.JSX.Element {
  return <div className={styles.paired}>
    <div className={styles.prose}><h3>{title}</h3><p>{text}</p></div>
    <div className={styles.referenceObject} data-pagefind-ignore><div className={styles.objectLabel}>Complete canonical definition</div><LoginJson value={value}/></div>
  </div>;
}

/** Presents one account operation using only the canonical contract and shared inert example tools. */
export default function AccountOperationReference({operation, path}: {operation: AccountOperation; path: string}): React.JSX.Element {
  const id = operation.operationId;
  const base = accountAnchor(id);
  const prefix = `h02-${id}`;
  const all = accountScenarios(operation);
  const [chosen, setChosen] = useState(all[0].id);
  const scenario = all.find(item => item.id === chosen)!;
  const body = operation.requestBody!.content['application/json'] as {schema: {$ref: string}; examples: unknown};
  const schema = resolved(body.schema);
  const modelId = `h02/models/${body.schema.$ref.split('/').pop()}`;
  const fields = schema.properties as Record<string, {type: string; description: string}>;
  const linked = Array.from(accountDefinitions.entries()).filter(([target]) => accountTargets.get(target) === id
    && !target.startsWith(`${base}.`) && target !== modelId && !target.startsWith(`${modelId}.`));
  return <section id={base} tabIndex={-1} className={styles.pilot} aria-label={`${operation.summary} reference`}>
    <div className={styles.paired}>
      <div className={styles.contract}>
        <p className={styles.endpoint}><span>POST</span> <code>{path}</code></p>
        <h2>{operation.summary}</h2><p>{operation.description}</p>
        <h3>Proof and prerequisites</h3><p>{operation['x-reference'].proof}</p>
        <h3>Body fields</h3>
        {Object.entries(fields).map(([name, field]) => <div key={name} id={`${base}.body.${name}`} className={styles.field}>
          <h4 id={`${modelId}.${name}`}><code>{name}</code> <small>{field.type} · required</small></h4><p>{field.description}</p>
        </div>)}
        <h3>Returns and limits</h3><p>{operation['x-reference'].returns}</p>
      </div>
      <aside className={styles.example} aria-label={`Selected ${operation.summary.toLowerCase()} example`}>
        <label htmlFor={`${prefix}-scenario`}>Example scenario</label>
        <select id={`${prefix}-scenario`} value={chosen} onChange={event => setChosen(event.target.value)}>
          {[true, false].map(paired => <optgroup key={String(paired)} label={paired ? 'Paired HTTP exchanges' : 'Response-only examples'}>
            {all.filter(item => Boolean(item.request) === paired).map(item => <option key={item.id} value={item.id}>{item.label}{paired ? ` — ${item.response.status}` : ''} · {item.producer}</option>)}
          </optgroup>)}
        </select>
        <p className={styles.status}><strong>{scenario.response.status}</strong> · {scenario.producer} · {scenario.request ? 'Paired HTTP exchange' : 'Response only'}</p>
        <p className={styles.context}>{scenario.note}</p>
        <div data-pagefind-ignore><Example scenario={scenario} prefix={prefix} method="POST" path={path}/></div>
        <p className={styles.footnote}>Complete invented values on a non-routable host. Browser-managed Origin/Cookie are observations; browser fetch cannot manually set them or read Set-Cookie. No requests are sent.</p>
      </aside>
    </div>
    <details className={styles.referenceSection}><summary>Complete header definitions</summary>
      {operation.parameters.map(parameter => <div key={parameter.name} id={`${base}.headers.${parameter.name}`} className={styles.header}>
        <h4 id={`${base}.header.${parameter.name}`}>{parameter.name}</h4>
        <AccountDefinition title={`${parameter.name} header`} text={parameter.description} value={parameter}/>
      </div>)}
    </details>
    <details id={modelId} className={styles.referenceSection}><summary>Complete input schema and body examples</summary>
      <AccountDefinition title="Input schema" text="Complete OpenAPI schema, not a transmitted body. Runtime normalization, decoded UTF-8 bounds and additional UTF-16 limits remain authoritative as described." value={schema}/>
      <AccountDefinition title="JSON body examples" text="Each value is a complete transmitted JSON body. Passwords and codes are preserved; only email is trimmed/lowercased before validation." value={body.examples}/>
      <AccountDefinition title="Request-body contract" text="Supported media type, required body and parser boundaries for this operation." value={operation.requestBody}/>
    </details>
    <details className={styles.referenceSection}><summary>All response contracts and producer boundaries</summary>
      {Object.entries(operation.responses).map(([status, response]) => <details key={status} id={`${base}.responses.${status}`} className={styles.responseContract}>
        <summary>{status} — {status === 'default' ? 'Unlisted configured gateway errors' : Number(status) < 300 ? 'Authored success' : 'Status-selected outcomes'}</summary>
        <AccountDefinition title={`${status} response`} text={String(response.description)} value={response}/>
        {Array.from(accountDefinitions.keys()).some(target => target.startsWith(`${base}.responses.${status}.`)) && <details className={styles.fieldDefinitions}>
          <summary>Linked response-field and header definitions</summary>
          {Array.from(accountDefinitions.entries()).filter(([target]) => target.startsWith(`${base}.responses.${status}.`)).map(([target, value]) => <div key={target} id={target}>
            <AccountDefinition title={target.slice(`${base}.responses.${status}.`.length)} text="Complete canonical definition for this linked response field or header." value={value}/>
          </div>)}
        </details>}
      </details>)}
    </details>
    {linked.length > 0 && <details className={styles.referenceSection}><summary>Shared model and reference definitions</summary>
      <p>Shared definitions keep their finite H02 owner; following a model link may select that operation. They do not change a route’s allowed response codes.</p>
      {linked.map(([target, value]) => <details key={target} id={target}>
        <summary>{target.replace('h02/', '')}</summary><AccountDefinition title={target.replace('h02/', '')} text="Complete canonical definition for this published H02 destination." value={value}/>
      </details>)}
    </details>}
  </section>;
}
