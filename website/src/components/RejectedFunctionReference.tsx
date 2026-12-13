import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import {scenarios, type ExampleJson, type RejectedScenario} from '../data/reference/rejected';
import styles from './RejectedFunctionReference.module.css';

/** Highlights a complete inert JSON value; no application helper is invoked. */
export function Json({label, value}: {label: string; value: ExampleJson}): React.JSX.Element {
  return <div className={styles.object} data-pagefind-ignore><p className={styles.label}>{label}</p>
    <CodeBlock language="json" showLineNumbers={false}>{JSON.stringify(value, null, 2)}</CodeBlock></div>;
}
/** Keeps non-JSON values visibly separate from data contracts. */
export function Code({label, text, language = 'typescript'}: {label: string; text: string; language?: 'typescript' | 'text'}): React.JSX.Element {
  return <div className={styles.object} data-pagefind-ignore><p className={styles.label}>{label}</p>
    <CodeBlock language={language} showLineNumbers={false}>{text}</CodeBlock></div>;
}
/** Provides the approved paired prose/object layout for this one module reference. */
export function Pair({step, title, children, objects}: {step: string; title: string; children: React.ReactNode; objects: React.ReactNode}): React.JSX.Element {
  return <div className={styles.pair}><div><p className={styles.eyebrow}>{step}</p><h4>{title}</h4>{children}</div><div>{objects}</div></div>;
}
/** Shows a single extracted current call alongside its complete containing group and effects. */
function Scenario({scenario}: {scenario: RejectedScenario}): React.JSX.Element {
  return <section aria-label={scenario.title}>
    <h3 id={`${scenario.id}-input`}>{scenario.title}</h3>
    <Pair step="Input boundary" title="Two direct arguments; dependencies already bound" objects={<>
      <Json label="Complete direct arguments: { call, code }" value={scenario.direct}/>
      <details id={`${scenario.id}-lease`}><summary>Complete instance Lease</summary><Json label="Lease" value={scenario.lease}/></details>
      <details id={`${scenario.id}-group`}><summary>Complete containing persisted response group</summary><Json label="All blocks of this current group (not just the extracted call)" value={scenario.group}/></details>
    </>}>
      <p>The caller has already chosen the code. The complete call uses <code>response_format: 1</code> and the original <code>json_text_v1</code> input, without a legacy arguments field. The extracted call is one block; its complete containing group is available here.</p>
      <p>The constructor binds store, emit, config and lease. These are not additional direct arguments. Both examples use the full dev Configuration shown in the constructor section.</p>
      <p>The live owner/attempt fence matches the Lease. Before append, META sequence is {scenario.priorSequence}; the illustrated write precedes lease expiry.</p>
      {scenario.id === 'queued' ? <p>The complete group holds two calls at sequences 2 and 3. The first call throws before a terminal result is saved; run's catch marks this later approved describe_table call NOT_EXECUTED at sequence 4. This is a separate branch from the successful one-round example.</p>
        : <p>The one-block rejected group is sequence 2. Its original encodable input still contains the unsupported table value. Only a separate safeArguments projection would return an empty object; storage has not replaced the private input with that projection.</p>}
    </Pair>
    <Pair step="1 → Storage" title="Construct the bounded error, then await append" objects={<>
      <Json label="rejectedToolOutput result" value={scenario.output}/>
      <Json label="Complete EventPayload supplied to append(this.lease, payload)" value={scenario.payload}/>
      <details id={`${scenario.id}-event`}><summary>Complete persisted ChatEvent returned by append</summary><Json label="Acknowledged storage return, ignored by rejected()" value={scenario.appended}/></details>
    </>}>
      <p>rejectedToolOutput is evaluated before append is called. Invalid saved validation throws STORAGE_ERROR before that write or emission. The fixed error does not claim any external query was cancelled.</p>
      <p>Storage adds the full audit envelope and atomically updates META's sequence/index under the owner, attempt, lease and observed sequence/projection fences. This TOOL_RESULT creates no HIST record and does not transition TURN.</p>
      <p>The returned event is ignored. A storage rejection prevents reporting and activity; unknown acknowledgement does not prove that no write occurred. There is no local catch or rollback.</p>
    </Pair>
    <Pair step="2 → Conditional diagnostic" title="Report saved, safe dev hints synchronously" objects={scenario.diagnostic
      ? <Json label="Complete object serialized to console.info" value={scenario.diagnostic}/>
      : <p><strong>No log object.</strong> This code is not INVALID_TOOL_INPUT.</p>}>
      <p>After acknowledged append, reportRejectedToolInput runs synchronously. All gates must pass: dev, INVALID_TOOL_INPUT, allowlisted tool name and valid saved hints. Legacy decisions without hints omit validation and logging; absence is not null.</p>
      <p>Hints contain only schema-owned paths/codes/messages and correlation IDs, with at most three issues and 2,048 UTF-8 bytes. Raw input, SQL and provider diagnostics are excluded. A thrown reporting error propagates and prevents emit while leaving the saved result intact.</p>
    </Pair>
    <Pair step="3 → Activity, then return" title="Await emit and fulfill with undefined" objects={<>
      <Json label="Exact StreamEvent supplied to emit" value={scenario.activity}/>
      <Code label="Actual method result (TypeScript, not JSON)" text="undefined"/>
    </>}>
      <p>rejectedToolActivity normalizes tool names to the allowlist or unsupported and chooses fixed stage/message values. An emit rejection propagates after persistence. Fulfillment is not confirmed browser delivery: NdjsonStream may suppress writes after transport failure.</p>
      <p>This method chooses no policy, changes no counters, dispatches/cancels no tool and returns no event or JSON success object.</p>
    </Pair>
  </section>;
}
/** Documents rejected() only; its enclosing class page owns disclosure/navigation behavior. */
export default function RejectedFunctionReference(): React.JSX.Element {
  return <>
    <ol className={styles.flow} aria-label="Rejected method processing order"><li><strong>1 · Persist</strong><span>bounded error → await append</span></li><li><strong>2 · Report conditionally</strong><span>saved safe dev hints</span></li><li><strong>3 · Emit</strong><span>await activity → undefined</span></li></ol>
    <h3 id="input">Current grouped inputs and effects</h3>
    <p>These are independent synthetic branches, not consecutive executions. Full Configuration and Lease are class dependencies; the objects beside each step are complete concrete values.</p>
    <Scenario scenario={scenarios[0]}/>
    <details id="rejected-invalid-variant"><summary>Second complete branch: dev INVALID_TOOL_INPUT</summary><Scenario scenario={scenarios[1]}/></details>
    <h3 id="processing">Ordering and failure boundaries</h3>
    <p>Output construction → awaited append → synchronous reporting → activity construction → awaited emit → undefined. Only the storage write has its own transaction; all three effects are not atomic together.</p>
    <h4 id="saved-hints-and-activity-branches">Saved hints and activity branches</h4>
    <table><thead><tr><th>Code</th><th>Activity rule</th></tr></thead><tbody>
      <tr><td>INVALID_TOOL / INVALID_TOOL_INPUT</td><td>tool_request_rejected. describe_documents uses “Playbook discovery request rejected.”; every other normalized name uses “Tool request rejected before invocation.”</td></tr>
      <tr><td>TOOL_LIMIT_REACHED / FINALIZATION_REQUIRED / NOT_EXECUTED</td><td>tool_not_executed, with “Tool call was not executed under the current turn policy.” A skipped call is not necessarily invalid.</td></tr>
    </tbody></table>
    <p>Unsupported names are never echoed. Valid saved hints use exact contract messages and allowed paths (indices 0–127); they are correction metadata, not successful investigation evidence.</p>
    <h3 id="outcomes">Caller policy remains in run()</h3>
    <p>run uses this method for prepared rejections and headroom/time refusals, and for later queued calls after an iteration error or confirmed query failure. It owns finalizationOnly, queue halting and rethrowing. If cleanup persistence fails, that failure can interrupt cleanup. tools.recover uses the same helpers to restore saved decisions, not this private method.</p>
  </>;
}
