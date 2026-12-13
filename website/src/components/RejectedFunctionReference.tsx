import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import {scenarios, type ExampleJson, type RejectedScenario} from '../data/reference/rejected';
import styles from './RejectedFunctionReference.module.css';

/** Highlights inert complete values; wrapping changes presentation, never serialized text. */
function Json({label, value}: {label: string; value: ExampleJson}): React.JSX.Element {
  return <div className={styles.object} data-pagefind-ignore><p className={styles.label}>{label}</p>
    <CodeBlock language="json" showLineNumbers={false}>{JSON.stringify(value, null, 2)}</CodeBlock></div>;
}

/** Pairs each operation with its complete synthetic effect, preserving SSR reading order. */
function Scenario({scenario}: {scenario: RejectedScenario}): React.JSX.Element {
  return <section className={styles.scenario} aria-label={scenario.title}>
    <h3 id={`${scenario.id}-input`}>{scenario.title}</h3>
    <div className={styles.pair}>
      <div><p className={styles.eyebrow}>Input boundary</p><h4>Two direct arguments</h4>
        <p><code>call</code> is an already-saved legacy <code>ToolCall</code>, including its event envelope. <code>code</code> is selected by the caller. These are the only direct arguments.</p>
        <p>The instance already holds <code>store</code>, <code>lease</code>, <code>config</code> and <code>emit</code>. The callable collaborators are not JSON arguments. Contextual configuration fact: <code>config.environment = '{scenario.environment}'</code>; this is not a full Configuration object.</p>
        <p>Immediately before this append, META's <code>last_event_sequence</code> is {scenario.priorSequence}. The live owner/attempt fence matches this lease, and its expiry is after the illustrated write.</p>
        {scenario.id === 'queued' ? <p>In this synthetic legacy queue, USER_MESSAGE is sequence 1, the earlier call is 2, this call is 3, and the earlier call's result is 4. The caller has stopped later dispatch; this method saves sequence 5.</p>
          : <p>The USER_MESSAGE is sequence 1 and this saved rejected call is 2. Its sanitized <code>arguments</code> are exactly an empty object; the saved hint identifies the invalid table choice without preserving its rejected value. No original input is revalidated here.</p>}
      </div>
      <div><Json label="Direct arguments: { call, code }" value={scenario.direct}/>
        <details><summary>Complete instance Lease</summary><Json label="Lease (already held by this instance)" value={scenario.lease}/></details>
      </div>
    </div>
    <div className={styles.pair}>
      <div><p className={styles.eyebrow}>1 → Storage</p><h4>Build the bounded error, then await append</h4>
        <p><code>rejectedToolOutput(call, code)</code> runs while constructing the payload, before <code>store.append</code> is called. Its fixed message does not claim that any external execution was cancelled.</p>
        <p>The caller supplies the complete EventPayload shown here. Storage supplies the PK/SK, schema version, conversation/event/turn/attempt identity, sequence and timestamp. It checks ownership and the live lease fence, then atomically appends the audit event with the META sequence/index update.</p>
        <p>This TOOL_RESULT does not create a HIST record or transition TURN. The returned ChatEvent confirms this illustrative acknowledged write, but <code>rejected()</code> ignores that return value.</p>
      </div>
      <div><Json label="rejectedToolOutput result" value={scenario.output}/><Json label="Complete EventPayload supplied to store.append(this.lease, payload)" value={scenario.payload}/>
        <details><summary>Complete persisted ChatEvent returned by append</summary><Json label="Storage return value (ignored by rejected)" value={scenario.appended}/></details>
      </div>
    </div>
    <div className={styles.pair}>
      <div><p className={styles.eyebrow}>2 → Conditional diagnostic</p><h4>Report only saved, safe dev hints</h4>
        <p>After append fulfills, <code>reportRejectedToolInput</code> runs synchronously. It logs only when environment is dev, code is INVALID_TOOL_INPUT, the tool name is allowlisted and valid saved validation exists.</p>
        {scenario.diagnostic ? <p>All four gates pass here. The complete log object contains fixed event/code/tool names, correlation IDs and schema-owned correction metadata. It excludes raw arguments, provider messages, SQL and rejected values.</p>
          : <p>This case stops at the code gate. NOT_EXECUTED is not invalid input, so no diagnostic is logged, even in dev.</p>}
        <p>If logging throws, that error propagates and the next emission is not attempted. The already-saved event is not rolled back.</p>
      </div>
      <div>{scenario.diagnostic ? <Json label="Complete object serialized to console.info" value={scenario.diagnostic}/>
        : <div className={styles.noEffect}><strong>No log object</strong><p>The helper returns without calling console.info.</p></div>}</div>
    </div>
    <div className={styles.pair}>
      <div><p className={styles.eyebrow}>3 → Activity, then return</p><h4>Await emit; fulfill with undefined</h4>
        <p><code>rejectedToolActivity</code> derives an allowlisted tool name, stage and fixed message; <code>emit</code> receives the exact activity object shown here.</p>
        <p>An emit rejection propagates after persistence. Fulfillment does not guarantee browser delivery: production <code>NdjsonStream.emit</code> may suppress writes after a transport failure.</p>
        <p>There is no tool dispatch, query cancellation, counter increment or finalization-policy decision inside this method. There is no JSON success response.</p>
      </div>
      <div><Json label="Exact StreamEvent supplied to emit" value={scenario.activity}/>
        <div className={styles.object} data-pagefind-ignore><p className={styles.label}>Method result · TypeScript, not JSON</p>
          <CodeBlock language="typescript" showLineNumbers={false}>{'// Promise<void> fulfills after the awaited effects.\nundefined'}</CodeBlock></div>
      </div>
    </div>
  </section>;
}

/** One function pilot, with no selectors, simulated execution, state or network behavior. */
export default function RejectedFunctionReference(): React.JSX.Element {
  return <div className={styles.root}>
    <ol className={styles.flow} aria-label="Ordered method operations">
      <li><strong>1 · Persist</strong><span>bounded error → await append</span></li>
      <li><strong>2 · Report conditionally</strong><span>safe saved dev hints only</span></li>
      <li><strong>3 · Emit</strong><span>await activity → undefined</span></li>
    </ol>
    <h2 id="input">Complete synthetic inputs and effects</h2>
    <p>These invented legacy-format examples demonstrate readable stored history, not the new grouped response format. They deliberately contain <code>arguments</code> and omit grouped-only fields such as <code>model_input</code> and <code>response_format</code>. They are inert documentation, never requests sent to an application.</p>
    <Scenario scenario={scenarios[0]}/>
    <details className={styles.variant}><summary>Second complete scenario: dev INVALID_TOOL_INPUT with saved validation</summary>
      <Scenario scenario={scenarios[1]}/>
    </details>
  </div>;
}
