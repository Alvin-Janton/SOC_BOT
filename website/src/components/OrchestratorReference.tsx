import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import RejectedFunctionReference, {Code, Json, Pair} from './RejectedFunctionReference';
import {orchestratorExamples as e} from '../data/reference/orchestrator-examples';
import styles from './RejectedFunctionReference.module.css';

const targets = new Set(['orchestrator-constructor', 'orchestrator-run', 'orchestrator-run-round', 'orchestrator-run-finalization',
  'orchestrator-has-headroom', 'orchestrator-prepare', 'rejected', 'input', 'processing', 'outcomes',
  'queued-input', 'invalid-input', 'queued-event', 'invalid-event', 'queued-lease', 'invalid-lease', 'queued-group', 'invalid-group',
  'rejected-invalid-variant', 'saved-hints-and-activity-branches', 'orchestrator-context', 'orchestrator-context-compaction']);

/** Reuses the page-local guarded disclosure approach without routing/history changes. */
function useMethodTargets(root: React.RefObject<HTMLDivElement | null>): void {
  const location = useLocation();
  useEffect(() => {
    let frame = 0;
    const reveal = (): void => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        let id: string;
        try {id = decodeURIComponent(window.location.hash.slice(1));} catch {return;}
        if (!targets.has(id)) return;
        const target = document.getElementById(id);
        if (!target || !root.current?.contains(target)) return;
        if (target instanceof HTMLDetailsElement) target.open = true;
        for (let parent = target.parentElement; parent && parent !== root.current; parent = parent.parentElement) {
          if (parent instanceof HTMLDetailsElement) parent.open = true;
        }
        target.tabIndex = -1; target.scrollIntoView({block: 'start'}); target.focus({preventScroll: true});
      });
    };
    const sameTargetClick = (event: MouseEvent): void => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!anchor) return;
      const url = new URL(anchor.getAttribute('href')!, window.location.href);
      if (url.origin === window.location.origin && url.pathname === window.location.pathname && url.search === window.location.search
        && url.hash && url.hash === window.location.hash) reveal();
    };
    reveal(); window.addEventListener('hashchange', reveal); window.addEventListener('popstate', reveal);
    document.addEventListener('click', sameTargetClick);
    return () => {window.cancelAnimationFrame(frame); window.removeEventListener('hashchange', reveal);
      window.removeEventListener('popstate', reveal); document.removeEventListener('click', sameTargetClick);};
  }, [location.pathname, location.hash, root]);
}
/** Native independent method disclosure, without controlled open state or exclusive accordion. */
function Method({id, name, access, signature, children}: {id: string; name: string; access: string; signature: string; children: React.ReactNode}): React.JSX.Element {
  return <details id={id} className={styles.method}><summary><strong>{name}</strong><span className={styles.access}>{access}</span><code>{signature}</code></summary>
    <div className={styles.methodBody}>{children}</div></details>;
}
/** Describes constructor collaborators without instantiating them. */
function ConstructorReference(): React.JSX.Element {
  return <Method id="orchestrator-constructor" name="constructor" access="public" signature="(config: Configuration, store: ConversationStore, lease: Lease, budget: TurnBudget, emit: (event: StreamEvent) => Promise<void>, cleanupStore = store)">
    <Code label="Actual constructor declaration" text={'public constructor(private readonly config: Configuration, private readonly store: ConversationStore,\n  private readonly lease: Lease, private readonly budget: TurnBudget,\n  private readonly emit: (event: StreamEvent) => Promise<void>, cleanupStore = store)'}/>
    <Pair step="1 → Bind" title="Bind one already-admitted attempt" objects={<><Json label="Complete Configuration" value={e.config}/><Json label="Complete Lease" value={e.lease}/></>}>
      <p>handler constructs this class after durable admission and cancellation-monitor startup. These are the complete eight-field Configuration and five-field Lease in the synthetic family.</p>
      <p>store is an authorized ConversationStore instance; budget is a TurnBudget with cancellation control; emit is an async StreamEvent callback. cleanupStore is the optional sixth collaborator, defaulting to store. These non-JSON values are described, not serialized.</p>
      <p>cleanupStore goes to ToolExecutor, while this.store remains the normal-work store. Binding a reference does not copy a database or acquire a new lease.</p>
    </Pair>
    <Pair step="2 → Construct local collaborators" title="Initialize state without dispatch" objects={<>
      <Json label="JSON-compatible field projection, not a full instance" value={{phase:'recovery',toolCalls:0,inputTokens:0,outputTokens:0,finalizationOnly:false,active:[]}}/>
      <Code label="Non-JSON state / collaborator diagram" language="text" text={'toolIds → empty Set<string>\nmodel → ModelRunner bound to config and usage callback\ntools → ToolExecutor bound to config, budget, store, lease, emit, cleanupStore'}/>
    </>}>
      <p>ModelRunner constructs its local Bedrock client, pinned instructions and tool definitions. ToolExecutor constructs its local Lambda client and empty tracking state. No model request, storage operation or tool dispatch occurs during construction.</p>
      <p>State starts in recovery with zero counters, empty active messages, empty tool IDs and finalizationOnly false. model and tools are collaborator references, not JSON response properties.</p>
    </Pair>
    <Pair step="3 → Later usage callback" title="Accumulate reported usage" objects={<>
      <Code label="Exact callback behavior (not invoked here)" text={'(input, output) => { this.inputTokens += input; this.outputTokens += output; }'}/>
      <Json label="Counter projection after an independent hypothetical callback(100, 15)" value={{inputTokens:100,outputTokens:15}}/>
    </>}><p>The constructor supplies this callback but does not call it. Later model or summary usage adds to the counters rather than resetting them.</p></Pair>
  </Method>;
}
/** Shows a minimal return and a separate native tool exchange with stipulated collaborator outcomes. */
function RunReference(): React.JSX.Element {
  return <Method id="orchestrator-run" name="run" access="public async" signature="(initialEvents: readonly ChatEvent[]): Promise<ModelResponse>">
    <p>handler calls run for the admitted attempt. The branches below share the complete Configuration/Lease but are independent alternatives. Measurements, callback traces and recovery results are stipulated, not generated by executing the methods.</p>
    <Pair step="1 → Recovery and entry context" title="Count durable calls; recover before model work" objects={<>
      <Json label="Complete direct argument: initialEvents" value={e.initialEvents}/><Json label="context(true, true) return before control metadata" value={e.baseMessages}/><Json label="Initial active context after initialContext(..., 0, true)" value={e.active}/>
    </>}>
      <p>This branch has one USER_MESSAGE, no summary, passing checkpoints/checks and recover returning false. Remaining time is 500,000 ms and full-request size is stipulated as 20,000 bytes.</p>
      <p>run counts this turn's TOOL_CALL records across all attempts and collects tool-use IDs from every initial event, including other turns. Here both are empty. It checkpoints cancellation, recovers pending work and calls context(entryAllowsTools, true).</p>
      <p>Tools require !finalizationOnly, fewer than eight calls and canDispatch(200,000): remaining time strictly greater than 290,000 ms. The loop also reserves MAX_GROUP_BYTES = 65,536 against MAX_CONTEXT_BYTES = 262,144. These are byte/time gates, not token counts.</p>
      <p>initialContext copies messages and adds a private TOOL_BUDGET_V1 snapshot. Historical snapshots are never rewritten to carry later counters.</p>
    </Pair>
    <Pair step="2 → Minimal no-tool outcome" title="Emit chosen text; return ModelResponse" objects={<>
      <Json label="Complete model.respond result, also run's return value" value={e.noTool.response}/><Json label="Chosen emit trace, not inferred from final blocks alone" value={e.noTool.emitted}/>
      <details><summary>Complete dev log and ending field projection</summary><Json label="Dev-only budget log before respond" value={e.noTool.budgetLog}/><Json label="Selected JSON-compatible ending fields" value={e.noTool.afterProjection}/></details>
    </>}>
      <p>The loop emits investigating and logs a bounded budget in dev, then awaits model.respond. This chosen collaborator calls emitText once and reports 110 input / 12 output tokens. No thinking callback is stipulated.</p>
      <p>A thinking callback, when actually reported, emits activity/thinking; text callbacks emit text_delta. Their ordering is a chosen collaborator trace, not guaranteed by ModelResponse alone.</p>
      <p>With no toolUses, run returns immediately; phase remains model. It does not persist the final response/ASSISTANT_MESSAGE, release the lease or emit complete.</p>
    </Pair>
    <details id="orchestrator-run-round"><summary>Independent full branch: one bounded RAG round, then an answer</summary>
      <Pair step="1 → Prepare before dispatch" title="Commit the original tool group before execution" objects={<>
        <Json label="Complete first ModelResponse" value={e.toolRound.response}/><Json label="Complete group returned by appendResponse, sequence 2" value={e.toolRound.group}/><Json label="Validated ToolRequest, separate from original {} input" value={e.toolRound.prepared.request}/>
      </>}>
        <p>This branch starts from the exact initialEvents and active context above. The first model response reports usage 100/15 and no text/thinking callbacks. prepare counts/validates and saves its entire group before dispatch.</p>
        <p>One block means response_block_count one, content_block_index zero. model_input retains canonical JSON text for the original empty object; validation adds operation describe_documents.</p>
      </Pair>
      <Pair step="2 → Ordered execution and persistence" title="A RAG application error is a terminal tool result" objects={<>
        <Json label="Complete ToolExecutor return and persisted output" value={e.toolRound.result.output}/><Json label="Complete saved TOOL_RESULT, sequence 3" value={e.toolRound.result}/>
        <details><summary>Complete reload, native blocks and helper log</summary><Json label="store.reload returns the complete audit array" value={e.toolRound.reload}/><Json label="nativeBlocks assistant argument" value={e.toolRound.nativeAssistant}/><Json label="Ordered native results" value={e.toolRound.nativeResults}/><Json label="ToolExecutor log (25 ms duration stipulated)" value={e.toolRound.toolLog}/></details>
      </>}>
        <p>Cancellation is checked before dispatch. The chosen schema-valid backend READ_FAILED envelope is persisted with status error. ToolExecutor owns its RAG activities/log and returns the complete output.</p>
        <p>The confirmed-failure shortcut only applies to non-RAG requests with confirmed FAILED/CANCELLED query state. This RAG error does not set finalizationOnly. run reloads and selects the matching terminal record, then creates an ordered native error toolResult.</p>
      </Pair>
      <Pair step="3 → Append exchange" title="Preserve historical snapshots and append a new one" objects={<Json label="Complete active Message[] after appendExchange" value={e.toolRound.nextActive}/>}>
        <p>Only when !finalizationOnly and all prepared results exist does run append the assistant tool-use and user toolResult/control messages. The entry snapshot still says used 0; the appended one says used 1. Neither is evidence.</p>
        <p>Here headroom passes with a stipulated full-request size of 31,000 plus 32,768 minus two placeholder bytes. At the next loop, stipulated size is 35,000 and remaining time 480,000 ms, so tools remain allowed.</p>
      </Pair>
      <Pair step="4 → Next response" title="Return the answer; handler owns durable completion" objects={<>
        <Json label="Complete second response and actual run return" value={e.toolRound.return}/><Json label="Complete chosen emit trace" value={e.toolRound.emitted}/>
        <details><summary>Two complete dev logs and selected ending counters</summary><Json label="Budget logs for both iterations" value={e.toolRound.budgetLogs}/><Json label="Relevant ending projection (active shown above)" value={{phase:'model',toolCalls:1,inputTokens:240,outputTokens:35,finalizationOnly:false}}/></details>
      </>}>
        <p>The final response has no toolUses, purpose investigation because tools remained enabled, and usage 140/20. Counters total 240/35. The chosen callback emits its answer once; run emits no complete event.</p>
        <p>handler next checkpoints, sets phase persistence, atomically saves the final private group/public answer with appendResponse, stops monitoring, releases through cleanupStore and finishes NDJSON. Failures there follow handler's outcome path.</p>
      </Pair>
    </details>
    <details id="orchestrator-run-finalization"><summary>Separate branch: fresh evidence-only finalization</summary>
      <Pair step="Alternate branch" title="Fresh messages; active prefix not rewritten" objects={<Json label="Complete hypothetical fresh finalization Message[]" value={e.toolRound.freshFinalization}/>}>
        <p>If later time/call/context/failure gates disable tools with the saved result present, run uses context(false, false) and adds a disabled snapshot. This is not the actual second request of the one-round branch.</p>
        <p>buildContext emits labeled tool-reference text and safe arguments, not old native toolUse/toolResult/reasoning blocks. The original active array and historical snapshots are not edited. The new request has tools disabled and activity finalizing.</p>
      </Pair>
    </details>
    <h3>Other run boundaries</h3>
    <ul><li>Prepared rejections use rejected. INVALID_TOOL sets finalizationOnly; other rejection codes do not automatically do so. Time/headroom refusal records FINALIZATION_REQUIRED, sets finalizationOnly and halts the queue.</li>
      <li>Confirmed non-RAG query failure or headroom halt records later calls NOT_EXECUTED. A caught iteration error does the same before rethrow; cleanup persistence may itself fail.</li>
      <li>ToolUses while disabled, missing/nonterminal saved results, protocol errors, unknown dispatch, storage failure and unconfirmed cancellation stay fatal. Reload/select and the final result-count check sit outside the per-item catch, so not every failure invokes that catch's cleanup.</li>
      <li>Only entry context permits compaction; later fresh contexts use compact=false. The return is ModelResponse, not tool output or HTTP completion.</li></ul>
  </Method>;
}

/** Separates original input, durable decisions and exact JS PreparedCall[] properties. */
function PrepareReference(): React.JSX.Element {
  return <Method id="orchestrator-prepare" name="prepare" access="private async" signature="(response: ModelResponse): Promise<PreparedCall[]>">
    <Pair step="1 → Original response" title="Reserve IDs/counts before validation" objects={<>
      <Json label="Complete direct response argument" value={e.prepare.response}/><Code label="Relevant starting state, not a full instance" text={'this.toolCalls = 0;\nthis.toolIds = new Set<string>();'}/>
    </>}>
      <p>run has set phase tools. This independent branch starts from the same USER_MESSAGE with no used IDs/counts. It contains one text block and two tool-use blocks in exact index order.</p>
      <p>For each tool: budget.check, duplicate-ID guard, add ID, increment count, then call cap, dispatch time and validation. Rejected calls count too. Memory changes are not rolled back if later validation or persistence fails.</p>
    </Pair>
    <Pair step="2 → Decisions and storage" title="Validated request is not the original input" objects={<>
      <Code label="Complete decisions Map, TypeScript not JSON Map serialization" text={'new Map(' + JSON.stringify(e.prepare.decisions, null, 2) + ')'}/><Json label="Complete group returned by appendResponse(this.lease, response, decisions)" value={e.prepare.group}/>
    </>}>
      <p>describe_documents accepts the original empty object and yields a request with operation. describe_table with table not_a_table yields INVALID_TOOL_INPUT and saved safe hints.</p>
      <p>appendResponse commits every original block before execution. Even rejected private model_input preserves the original encodable input in json_text_v1, while a separate safeArguments projection would be empty.</p>
      <p>The three records have sequences 2–4 and matching count three/indexes 0–2. The text block is stored but not returned in PreparedCall[]. prepare dispatches nothing and saves no tool result.</p>
    </Pair>
    <Pair step="3 → Exact return" title="Match stored calls to in-memory preparation" objects={<>
      <Code label="Complete exact JS return, with explicit undefined properties" text={e.prepare.exactReturn}/><Code label="Selected ending Set/count state" text={'this.toolCalls = 2;\nthis.toolIds = ' + e.prepare.toolIdsCode + ';'}/>
    </>}>
      <p>The first returned item has a validated request and explicitly undefined rejection; the second has explicitly undefined request and INVALID_TOOL_INPUT rejection. JSON would omit those undefined-valued properties, so the exact return uses TypeScript.</p>
    </Pair>
    <table><thead><tr><th>Branch</th><th>Order / consequence</th></tr></thead><tbody>
      <tr><td>Duplicate tool-use ID</td><td>Protocol error before adding/counting that duplicate; earlier changes remain.</td></tr>
      <tr><td>Count exceeds eight</td><td>TOOL_LIMIT_REACHED before time or input validation.</td></tr>
      <tr><td>canDispatch(200,000) fails</td><td>FINALIZATION_REQUIRED before input validation, if still within the cap.</td></tr>
      <tr><td>Recognized rejection</td><td>Save rejected preparation; validation hints only for INVALID_TOOL_INPUT.</td></tr>
      <tr><td>Unexpected validation, budget or append error</td><td>Propagate; no dispatch or compensating in-memory rollback.</td></tr>
    </tbody></table>
  </Method>;
}
/** Shows complete headroom projection and explicitly stipulated full-request measurements. */
function HeadroomReference(): React.JSX.Element {
  return <Method id="orchestrator-has-headroom" name="hasHeadroom" access="private" signature="(assistant: readonly ContentBlock[], results: readonly ContentBlock[], prepared: readonly PreparedCall[], index: number): boolean">
    <Code label="Actual full signature" text={'private hasHeadroom(assistant: readonly ContentBlock[], results: readonly ContentBlock[],\n  prepared: readonly PreparedCall[], index: number): boolean'}/>
    <Pair step="1 → Four arguments" title="Current approved call and remaining queue" objects={<>
      <Json label="assistant: complete native blocks" value={e.headroom.assistant}/><Json label="results: complete current results" value={e.headroom.results}/><Code label="prepared: exact complete JS argument" text={e.headroom.preparedCode}/><Json label="index argument" value={e.headroom.index}/>
      <details><summary>Relevant active/count starting state</summary><Json label="Field projection, not a full instance" value={e.headroom.stateProjection}/></details>
    </>}>
      <p>run calls this only with an approved current request and valid index. Here prepare's mixed group has current approved RAG, later rejected table, results empty, index zero and already-counted toolCalls two.</p>
      <p>The helper does not validate its own index/request assumptions. It maps prepared.slice(index) to a first success placeholder with an empty object, followed by bounded errors using each saved rejection or NOT_EXECUTED.</p>
    </Pair>
    <Pair step="2 → Projection" title="Measure the prospective SDK request" objects={<>
      <Json label="Complete remaining queue envelopes" value={e.headroom.rest}/><Json label="Exact budgetSnapshot(2, true)" value={e.headroom.snapshot}/><Json label="Complete projected Message[]" value={e.headroom.projected}/>
    </>}>
      <p>Append native assistant blocks and then existing results, remaining placeholders and the new budget snapshot to this.active. This projection does not mutate active, counters or prepared calls and dispatches nothing.</p>
      <p>model.bytes(projected, true) measures the full SDK request, including instructions, tools and serialization. Message-array JSON length is not model.bytes, and bytes are not tokens.</p>
    </Pair>
    <Pair step="3 → Boolean" title="Inclusive bound after reservation" objects={<Code label="Independent stipulated measurements, not computed from these short objects" text={'// Current approved request is RAG: maximum = 32_768\n229_378 + 32_768 - 2 <= 262_144; // true: exact boundary\n229_380 + 32_768 - 2 <= 262_144; // false: 262_146\n\n// Independent approved non-RAG request: maximum = 65_536\n196_610 + 65_536 - 2 <= 262_144; // true\n196_611 + 65_536 - 2 <= 262_144; // false'}/>}>
      <p>The two subtracted bytes are the success placeholder's serialized empty object. RAG reserves 32,768, other approved requests 65,536; later exact errors/control envelopes are already measured.</p>
      <p>These stipulated collaborator sizes explain the threshold, not actual measurements of the short data. True guarantees no future time/headroom. Invalid saved hints or request sizing can throw; there is no local catch.</p>
    </Pair>
  </Method>;
}
/** Documents direct context return and a bounded older-history compaction branch. */
function ContextReference(): React.JSX.Element {
  const c = e.contextCompaction;
  return <Method id="orchestrator-context" name="context" access="private async" signature="(allowTools: boolean, compact: boolean): Promise<Message[]>">
    <Pair step="1 → Reload once" title="Read history and optional summary under the Lease" objects={<>
      <Json label="Complete direct argument values" value={e.contextPrimary.arguments}/><Json label="Complete store.reload(this.lease) result" value={e.contextPrimary.reload}/><Code label="Complete initial loadSummary result (TypeScript)" text="undefined"/>
    </>}>
      <p>run uses compact=true on entry and false for later fresh finalization. context sets phase=context, reloads once and loads the summary once; it does not reload on every loop iteration.</p>
      <p>This primary branch uses the constructor Lease, toolCalls zero and no saved summary. allowTools affects full-request sizing/control, not the returned message shape. All checks pass.</p>
    </Pair>
    <Pair step="2 → Build and size" title="Return without the sizing snapshot" objects={<Json label="Complete returned Message[]" value={e.contextPrimary.return}/>}>
      <p>buildContext produces the one user message. compact=true sizes initialContext(messages, toolCalls, allowTools) through model.bytes. Stipulated 20,000 full-request bytes is within 98,304, so the original messages return without a budget block.</p>
      <p>No summarizing activity or storage mutation occurs; phase stays context. Only StoreError CONTEXT_LIMIT from buildContext is swallowed; other errors, including sizing failures, propagate.</p>
    </Pair>
    <details id="orchestrator-context-compaction"><summary>Independent branch: seven completed turns, six retained, one summarized</summary>
      <Pair step="1 → Eligible prefix" title="Keep recent completed turns and current work" objects={<>
        <Json label="Complete direct argument values" value={c.arguments}/><Json label="Complete independent-conversation Lease" value={c.lease}/><Code label="Initial loadSummary result" text="undefined"/>
        <details><summary>Complete 22-event reload and pre-summary messages</summary><Json label="Full audit array: every grouped block/public answer plus current user" value={c.reload}/><Json label="Complete before-compaction Message[]" value={c.beforeMessages}/></details>
      </>}>
        <p>The seven old turns each have a USER_MESSAGE, complete private ASSISTANT_TEXT group and matching public ASSISTANT_MESSAGE. The current user is sequence 22. Default retention is six completed turns.</p>
        <p>For this method-level branch, request sizes are stipulated as 100,000 before and 20,000 after compaction, not measured from these short objects. canDispatch(90,000) is true and toolCalls is zero.</p>
        <p>The plan covers only turn one's assistant at sequence 3. It preserves current/unresolved retry barriers and overlapping turn ranges, and considers at most twelve candidate completed turns per bounded chunk.</p>
      </Pair>
      <Pair step="2 → Summarize selected evidence" title="A selected view is not a full stored group" objects={<>
        <Json label="Complete eligibleEvents selected view, not a full audit/group array" value={c.plan.eligibleEvents}/><Json label="Exact summarizing activity" value={c.activity}/><Json label="Complete Message[] argument supplied to model.summarize" value={c.summaryMessages}/><Json label="Complete stipulated string returned by summarize" value={c.summaryText}/>
        <details><summary>Complete CompactionPlan, including remaining audit events</summary><Json label="Plan with selected context evidence and remaining records" value={c.plan}/></details>
      </>}>
        <p>The selected view contains the original user and public assistant. Private text at sequence 2 remains in audit; completedContextEvents does not copy it into eligibleEvents. This is not claimed to be another complete persisted group.</p>
        <p>context emits summarizing and calls model.summarize on these messages, without tools/private native reasoning. ModelRunner owns the additional summary instruction and tools-off, thinking-disabled summary request, bounded to 1,024 tokens / 8,192 output bytes. Storage separately accepts summary text up to 16,384 UTF-8 bytes. The displayed argument is not the whole SDK request.</p>
      </Pair>
      <Pair step="3 → Save and loop" title="Write summary pointers, preserve all events" objects={<>
        <Json label="Complete saveSummary argument values (labels, not a wire envelope)" value={{lease:c.lease,text:c.summaryText,coversThroughEvent:c.plan.coversThrough}}/><Json label="Complete ContextSummary returned by saveSummary" value={c.savedSummary}/><Json label="Relevant META projection, not full metadata" value={c.metadataProjection}/>
      </>}>
        <p>saveSummary checks the actual checkpoint and live owner/turn/attempt/sequence fence, then atomically writes the summary and META's two pointers. It deletes no audit events and does not advance their sequence.</p>
        <p>The returned summary replaces the local variable. Rebuild uses the original events with the new checkpoint and may compact another safe chunk. Summary-model usage may increment the constructor's token counters.</p>
      </Pair>
      <Pair step="4 → Return" title="Summary, retained turns and current user" objects={<Json label="Complete returned Message[] after the second sizing pass" value={c.afterMessages}/>}>
        <p>The summary starts a user-role message; the next retained user content coalesces into that same role. Retained assistants/users and the current question follow. Stipulated 20,000 bytes ends the loop.</p>
      </Pair>
    </details>
    <table><thead><tr><th>Condition</th><th>Actual behavior</th></tr></thead><tbody>
      <tr><td>compact=false, buildContext succeeds</td><td>Return without the 98,304 sizing check. The later ModelRunner still enforces its full-request limit.</td></tr>
      <tr><td>compact=false, buildContext raises CONTEXT_LIMIT</td><td>Nonretryable ChatError CONTEXT_LIMIT, 413.</td></tr>
      <tr><td>No safe checkpoint / eligible events</td><td>Return existing messages even above soft target, if built; otherwise CONTEXT_LIMIT.</td></tr>
      <tr><td>Cannot fit 90,000 ms plus finalization reserve</td><td>Return existing messages if built; otherwise TURN_TIMED_OUT, 504.</td></tr>
      <tr><td>Hard limits / repeated compaction</td><td>buildContext bounds 128 messages / 262,144 JSON bytes. The 98,304 soft target measures the entire request. Not every oversized history gets summarized, and no audit records are deleted.</td></tr>
    </tbody></table>
  </Method>;
}
/** This module's inert, native, independently collapsible reference; no simulated execution. */
export default function OrchestratorReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null);
  useMethodTargets(root);
  return <div ref={root} className={styles.root}>
    <nav aria-label="Orchestrator method directory"><ul className={styles.directory}>
      <li><a href="#orchestrator-constructor">constructor · public</a></li><li><a href="#orchestrator-run">run · public</a></li><li><a href="#orchestrator-has-headroom">hasHeadroom · private</a></li><li><a href="#orchestrator-prepare">prepare · private</a></li><li><a href="#rejected">rejected · private</a></li><li><a href="#orchestrator-context">context · private</a></li>
    </ul></nav>
    <ConstructorReference/><RunReference/><HeadroomReference/><PrepareReference/>
    <Method id="rejected" name="rejected" access="private async" signature="(call: ToolCall, code: ToolRejectionCode | 'NOT_EXECUTED'): Promise<void>"><RejectedFunctionReference/></Method>
    <ContextReference/>
  </div>;
}
