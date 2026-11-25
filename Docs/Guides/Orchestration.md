# Chat Orchestration

The chat orchestrator runs SOC Bot's read-only investigation loop. It loads owned conversation state, asks Bedrock to investigate, validates proposed tools, saves execution evidence and streams the public answer. The model proposes actions; application code controls execution.

Authenticated chat, saved history, retry and Stop are implemented. Public-release readiness and explicitly deferred features are separate questions; older specifications are not current capability lists.

## Turn Lifecycle

1. Validate trusted gateway/session context and the bounded question. User-supplied identity/history is not accepted.
2. Check conversation ownership, turn identity and the attempt lease. A completed exact retry replays its saved answer without new model/tool work.
3. Build bounded context from persisted evidence and eligible summaries; recover recorded tool work without blindly repeating uncertain Athena submissions.
4. Run the Bedrock loop with three query and three playbook tools. Validate inputs and commit the complete response/preparation group before sequential execution.
5. Persist the final answer or outcome before attempting its terminal stream event. A disconnected client may miss that event even though backend work completed.

A turn is one question; an attempt is an execution/retry of that turn. Retry is explicit and preserves the logical request. Stop records cooperative intent for an exact attempt, not guaranteed immediate provider termination.

## Source Map

Paths below are within [the orchestrator folder](../../infra/lambdas/ai/chat-orchestrator/).

| Modules | Responsibility |
| --- | --- |
| [handler.ts](../../infra/lambdas/ai/chat-orchestrator/handler.ts), [auth.ts](../../infra/lambdas/ai/chat-orchestrator/auth.ts), [contracts.ts](../../infra/lambdas/ai/chat-orchestrator/contracts.ts) | Admission, request/tool validation and outer lifecycle |
| [orchestrator.ts](../../infra/lambdas/ai/chat-orchestrator/orchestrator.ts), [tools.ts](../../infra/lambdas/ai/chat-orchestrator/tools.ts), [rag-tools.ts](../../infra/lambdas/ai/chat-orchestrator/rag-tools.ts) | Model/tool coordination, query recovery and private retrieval adapter |
| [store.ts](../../infra/lambdas/ai/chat-orchestrator/store.ts), [history-records.ts](../../infra/lambdas/ai/chat-orchestrator/history-records.ts), [context.ts](../../infra/lambdas/ai/chat-orchestrator/context.ts) | Owned persistence, public history, context and compaction |
| [model.ts](../../infra/lambdas/ai/chat-orchestrator/model.ts), [response-stream.ts](../../infra/lambdas/ai/chat-orchestrator/response-stream.ts), [response.ts](../../infra/lambdas/ai/chat-orchestrator/response.ts) | Bedrock requests and complete stream/response validation |
| [response-events.ts](../../infra/lambdas/ai/chat-orchestrator/response-events.ts), [response-transaction.ts](../../infra/lambdas/ai/chat-orchestrator/response-transaction.ts), [model-input.ts](../../infra/lambdas/ai/chat-orchestrator/model-input.ts), [private-json.ts](../../infra/lambdas/ai/chat-orchestrator/private-json.ts), [active-context.ts](../../infra/lambdas/ai/chat-orchestrator/active-context.ts) | Private groups, exact input encoding, atomic-size bounds and active exchange |
| [stream.ts](../../infra/lambdas/ai/chat-orchestrator/stream.ts), [cancellation.ts](../../infra/lambdas/ai/chat-orchestrator/cancellation.ts), [config.ts](../../infra/lambdas/ai/chat-orchestrator/config.ts) | Public transport, cooperative cancellation and bounded runtime configuration |
| [prompt.ts](../../infra/lambdas/ai/chat-orchestrator/prompt.ts) | Current `soc_bot_system_v10` investigation policy; not deterministic correctness enforcement |
| [parser-diagnostics.ts](../../infra/lambdas/ai/chat-orchestrator/parser-diagnostics.ts) | Active, bounded parser diagnostics; privacy/temporary-dev limits remain explicit |
| [dev-retry-fault.ts](../../infra/lambdas/ai/chat-orchestrator/dev-retry-fault.ts) | Retained inactive helper with no runtime caller; activation requires separate approval |

Read handler/admission, store ownership, then orchestrator/tools/model. The [retained Code Guide](../../documentation-archive/2026-11-25/Docs/AIStack/Lambdas/ChatOrchestrator/Code-Guide.md) preserves selected function names; the future website still needs the complete type/function reference.

## Use and Boundaries

Use the [browser](../../frontend/README.md) or [manual clients](../../scripts/README.md), not direct model access. Query/retrieval Lambdas stay private. The orchestrator role has no direct Athena or security-log S3 access, and tools do not remediate.

Public NDJSON carries conversation/activity/heartbeat/text and terminal outcomes, not private reasoning, raw tools, SQL or prompts. Private groups remain in controlled audit storage and are excluded from public history, routine logs and evaluator/judge projections. The temporary unredacted dev public-answer preview is a separate accepted exception: synthetic data only; see [Security](../Security.md#privacy-recovery-and-verification-limits).

One shared logical tool budget spans attempts and tool families. Complete evidence is not silently clipped to fit. Truncation, unknown dispatch, malformed results and unconfirmed persistence must not become fabricated successful findings.

## Compatibility and Verification

Follow [coordinated runtime changes](../Operations.md#coordinated-runtime-changes) before changing writer/reader formats, model permissions or Stop support. Routine documentation changes require no migration or data clearing. Logout or stream abort does not undo already-admitted work.

The [archive index](../../documentation-archive/README.md) links detailed request/streaming, loop, persistence, retrieval, cancellation and private-response originals. They are retained authoring inputs with historical limits, not a newly certified baseline. Existing offline checks and operator observations do not establish every live race or model outcome.
