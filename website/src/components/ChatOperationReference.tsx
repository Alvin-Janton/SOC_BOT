import React, {useState} from 'react';
import {chatAnchor, chatDefinitions, chatOperation, chatScenarios} from './chat-reference';
import {AccountDefinition} from './AccountOperationReference';
import {Example} from './OperationExamplePanels';
import ChatStreamResponse from './ChatStreamResponse';
import styles from './LoginOperationReference.module.css';

/** Presents the single public chat POST without importing the orchestrator or executing a stream. */
export default function ChatOperationReference(): React.JSX.Element {
  const scenarios = chatScenarios();
  const [chosen, setChosen] = useState(scenarios[0].id);
  const scenario = scenarios.find(x => x.id === chosen)!;
  const fields = Array.from(chatDefinitions.entries()).filter(([id]) => id.startsWith(`${chatAnchor}.body.`));
  return <section id={chatAnchor} tabIndex={-1} className={styles.pilot} aria-label="Chat turn reference">
    <div className={styles.paired}>
      <div className={styles.contract}>
        <p className={styles.endpoint}><span>POST</span> <code>/api/chat</code></p><h2>{chatOperation.summary}</h2><p>{chatOperation.description}</p>
        <h3>Proof and prerequisites</h3><p>{chatOperation['x-reference'].proof}</p>
        <h3>Request fields</h3>{fields.map(([id, value]) => <div key={id} id={id} className={styles.field}>
          <h4><code>{id.slice(`${chatAnchor}.body.`.length)}</code> · {id.endsWith('.conversationId') ? 'optional' : 'required'}</h4>
          <p>{String((value as {description: string}).description)}</p>
        </div>)}
        <h3>Returns and limits</h3><p>{chatOperation['x-reference'].returns}</p>
        <p>Retry submits this same POST with the exact original request. Preparation and Stop remain separate H06 contracts; no attempt ID, revision or retry token is accepted here.</p>
      </div>
      <aside className={styles.example} aria-label="Selected chat exchange">
        <label htmlFor="h04-scenario">Example scenario</label><select id="h04-scenario" value={chosen} onChange={event => setChosen(event.target.value)}>
          {[true, false].map(paired => <optgroup key={String(paired)} label={paired ? 'Paired HTTP exchanges' : 'Response-only examples'}>
            {scenarios.filter(x => Boolean(x.request) === paired).map(x => <option key={x.id} value={x.id}>{x.label} — {x.response.status} · {x.producer}</option>)}
          </optgroup>)}
        </select><p className={styles.status}><strong>{scenario.response.status}</strong> · {scenario.producer} · {scenario.request ? 'Paired HTTP exchange' : 'Response only'}</p>
        <p className={styles.context}>{scenario.note}</p>
        <Example scenario={scenario} prefix="h04" method="POST" path="/api/chat" responsePanel={<ChatStreamResponse scenario={scenario}/>}/>
        <p className={styles.footnote}>Complete synthetic .invalid-host observations; no authentication, model call, timer, request execution or replay occurs. Browser-managed Origin/Cookie are observations, not editable credentials.</p>
      </aside>
    </div>
    <details className={styles.referenceSection}><summary>Complete request header definitions</summary>
      {chatOperation.parameters.map(parameter => <div key={parameter.name} id={`${chatAnchor}.headers.${parameter.name}`}>
        <h4 id={`${chatAnchor}.header.${parameter.name}`}><code>{parameter.name}</code></h4><AccountDefinition title={parameter.name} text={parameter.description} value={parameter}/>
      </div>)}
    </details>
    <details className={styles.referenceSection}><summary>Complete request schema, variants and framing contract</summary>
      <AccountDefinition title="Request body" text={chatOperation.requestBody!.description} value={chatOperation.requestBody}/>
      <AccountDefinition title="NDJSON framing" text="Sequence/framing constraints are separate from individual-record JSON Schema validation." value={(chatOperation.responses['200'].content as Record<string, unknown>)['application/x-ndjson']}/>
    </details>
    <details className={styles.referenceSection}><summary>Public event definitions and complete individual examples</summary>
      {Object.entries(chatOperation['x-public-events']).map(([kind]) => <details key={kind} id={`${chatAnchor}.events.${kind}`}>
        <summary><code>{kind}</code></summary><AccountDefinition title={`${kind} record`} text="Complete current producer shape, not a private provider/tool event or entire stream." value={chatDefinitions.get(`${chatAnchor}.events.${kind}`)}/>
        {Array.from(chatDefinitions.entries()).filter(([id]) => id.startsWith(`${chatAnchor}.events.${kind}.`)).map(([id, value]) => <div key={id} id={id}>
          <AccountDefinition title={id.slice(`${chatAnchor}.events.${kind}.`.length)} text="Complete linked public field definition; identifiers differ by event type." value={value}/>
        </div>)}
      </details>)}
    </details>
    <details className={styles.referenceSection}><summary>All status-selected response contracts</summary>
      {Object.entries(chatOperation.responses).map(([status, response]) => <details key={status} id={`${chatAnchor}.responses.${status}`}>
        <summary>{status} — {status === '200' ? 'NDJSON records and terminal distinctions' : 'Ordinary JSON producer boundaries'}</summary>
        <AccountDefinition title={`${status} response`} text={String(response.description)} value={response}/>
        {Array.from(chatDefinitions.entries()).filter(([id]) => id.startsWith(`${chatAnchor}.responses.${status}.`)).map(([id, value]) => <div key={id} id={id}>
          <AccountDefinition title={id.slice(`${chatAnchor}.responses.${status}.`.length)} text="Complete canonical response/header field definition." value={value}/>
        </div>)}
      </details>)}
    </details>
    <details className={styles.referenceSection}><summary>Shared H04 models and reference definitions</summary>
      {Array.from(chatDefinitions.entries()).filter(([id]) => !id.startsWith(`${chatAnchor}.`)).map(([id, value]) => <details key={id} id={id}>
        <summary>{id.replace('h04/', '')}</summary><AccountDefinition title={id.replace('h04/', '')} text="Complete page-owned local definition, without private storage/provider shapes." value={value}/>
      </details>)}
    </details>
  </section>;
}
