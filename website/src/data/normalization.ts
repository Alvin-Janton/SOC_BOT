import type {ComponentId} from './components';
// Inert page-local documentation values; no runtime, SDK, corpus or other walkthrough import.
export const authSource=(path:string):string=>`https://github.com/Alvin-Janton/SOC_BOT/blob/aebde9509cc65dacce1dbf486d07347b1ebd4acf/${path}`;
export type Participant = ComponentId;
export type PhaseId = 'a'|'b'|'c'|'d'|'e'|'f';
export interface DataView {readonly title:string;readonly boundary:string;readonly format:'json'|'text'|'typescript';readonly text:string}
export interface WalkStep {readonly id:string;readonly number:number;readonly phase:PhaseId;readonly title:string;readonly from:Participant;readonly to:Participant;readonly kind:'request'|'response'|'logical';readonly producer:string;readonly consumer:string;readonly description:string;readonly input:readonly string[];readonly output:readonly string[];readonly before:string;readonly after:string;readonly state:string;readonly sources:readonly SourceId[];readonly alternative?:boolean;readonly context?:string}
export const sources = {
  scope:'frontend/src/auth/accountScope.ts',chatUI:'frontend/src/chat/useChat.ts',chatHTTP:'frontend/src/api/chat.ts',http:'frontend/src/api/http.ts',pageUI:'frontend/src/pages/ChatPage.tsx',messagesUI:'frontend/src/conversations/useMessages.ts',messagesHTTP:'frontend/src/api/messages.ts',listUI:'frontend/src/conversations/useConversations.ts',transcript:'frontend/src/components/Transcript.tsx',answerUI:'frontend/src/components/Answer.tsx',
  chatInfra:'infra/lib/stacks/frontend/frontend-chat.ts',apiInfra:'infra/lib/stacks/frontend/frontend-api.ts',hosting:'infra/lib/stacks/frontend/frontend-hosting.ts',authorizer:'infra/lambdas/frontend/origin-authorizer/handler.ts',origin:'infra/lambdas/frontend/shared/origin-guard.ts',browser:'infra/lambdas/frontend/shared/browser-request.ts',sessions:'infra/lambdas/frontend/auth/sessions.ts',users:'infra/lambdas/frontend/auth/user-state.ts',expected:'infra/lambdas/frontend/shared/expected-user.ts',
  handler:'infra/lambdas/ai/chat-orchestrator/handler.ts',auth:'infra/lambdas/ai/chat-orchestrator/auth.ts',contracts:'infra/lambdas/ai/chat-orchestrator/contracts.ts',config:'infra/lambdas/ai/chat-orchestrator/config.ts',store:'infra/lambdas/ai/chat-orchestrator/store.ts',historyRecords:'infra/lambdas/ai/chat-orchestrator/history-records.ts',orchestrator:'infra/lambdas/ai/chat-orchestrator/orchestrator.ts',model:'infra/lambdas/ai/chat-orchestrator/model.ts',response:'infra/lambdas/ai/chat-orchestrator/response.ts',assembler:'infra/lambdas/ai/chat-orchestrator/response-stream.ts',groups:'infra/lambdas/ai/chat-orchestrator/response-events.ts',transactions:'infra/lambdas/ai/chat-orchestrator/response-transaction.ts',encoding:'infra/lambdas/ai/chat-orchestrator/model-input.ts',json:'infra/lambdas/ai/chat-orchestrator/private-json.ts',active:'infra/lambdas/ai/chat-orchestrator/active-context.ts',context:'infra/lambdas/ai/chat-orchestrator/context.ts',tools:'infra/lambdas/ai/chat-orchestrator/tools.ts',cancellation:'infra/lambdas/ai/chat-orchestrator/cancellation.ts',stream:'infra/lambdas/ai/chat-orchestrator/stream.ts',prompt:'infra/lambdas/ai/chat-orchestrator/prompt.ts',
  ragConfig:'infra/lambdas/ai/rag-tool/config.ts',corpus:'infra/lambdas/ai/rag-tool/corpus.ts',markdown:'infra/lambdas/ai/rag-tool/markdown-sections.ts',ragHandler:'infra/lambdas/ai/rag-tool/handler.ts',ragAdapter:'infra/lambdas/ai/chat-orchestrator/rag-tools.ts',retryRead:'infra/lambdas/frontend/conversation-history/retry-read.ts',retryContract:'infra/lambdas/frontend/conversation-history/retry-contracts.ts',retryHTTP:'frontend/src/api/retry.ts',queryInfra:'infra/lib/stacks/ai/athena-query-tool.ts',grants:'infra/lib/stacks/ai/lake-formation-grants.ts',aiStack:'infra/lib/stacks/ai/ai-stack.ts',ragInfra:'infra/lib/stacks/ai/rag-tool.ts',orchestratorInfra:'infra/lib/stacks/ai/chat-orchestrator.ts',  compiler:'infra/lib/stacks/ai/query-contract.ts',query:'infra/lambdas/ai/query-tool/handler.ts',results:'infra/lambdas/ai/query-tool/results.ts',catalog:'infra/lib/shared/catalog-schema.ts',athenaInfra:'infra/lib/stacks/data/application-athena.ts',waf:'glue/transforms/waf.py',ragContract:'infra/lambdas/ai/rag-tool/contracts.ts',ragIndex:'infra/lambdas/ai/rag-tool/index-contract.ts',
  history:'infra/lambdas/frontend/conversation-history/handler.ts',historyRead:'infra/lambdas/frontend/conversation-history/message-read.ts',historyContract:'infra/lambdas/frontend/conversation-history/message-contracts.ts',historyStatus:'infra/lambdas/frontend/conversation-history/message-status.ts',retry:'infra/lib/shared/retry-policy.ts',cancel:'infra/lib/shared/cancel-policy.ts',
  cancelHTTP:'frontend/src/api/cancel.ts',cancelContract:'infra/lambdas/frontend/conversation-history/cancel-contracts.ts',cancelWrite:'infra/lambdas/frontend/conversation-history/cancel-write.ts',cancelPolicy:'infra/lib/shared/cancel-policy.ts',messageContract:'infra/lambdas/frontend/conversation-history/message-contracts.ts',
  glueConfig:'glue/config.py',glueJob:'glue/job.py',routing:'glue/routing.py',validation:'glue/validation.py',severity:'glue/severity.py',wafSchema:'glue/schemas/waf.py',commonSchema:'glue/schemas/common.py',appSchema:'glue/schemas/app.py',glueInfra:'infra/lib/stacks/data/application-glue.ts',location:'infra/lib/stacks/data/lake-formation-location.ts',runner:'glue/test/run_local.py',compare:'glue/test/compare_parquet.py',
  evalRun:'evaluation/run.py',evalApi:'evaluation/api.py',evalEvidence:'evaluation/evidence.py',evalPrivate:'evaluation/private_records.py',evalJudge:'evaluation/judge.py',evalPrompt:'evaluation/judge_prompt.txt',evalReport:'evaluation/report.py',evalCommon:'evaluation/common.py',evalVersion:'evaluation/__init__.py',client:'scripts/client_common.py',chatClient:'scripts/chat_client.py',foundation:'infra/lib/stacks/cicd-foundation/cicd-foundation-stack.ts',
} as const;
export type SourceId = keyof typeof sources;

const uuidPrefix='99999999',question='Documentation-only WAF normalization.';
const registry:Record<string,DataView>={};
export const views:Readonly<Record<string,DataView>>=registry;
/** Registers a complete inert value at its explicitly named boundary. */
function view(id:string,title:string,value:unknown,boundary='Complete selected synthetic observer ledger; not a wire contract.',format:DataView['format']='json') {
  registry[id]={title,boundary,format,text:format==='json'?JSON.stringify(value,null,2):String(value)};
}
const register:WalkStep[]=[];
export const steps:readonly WalkStep[]=register;
/** Adds one source-owned handoff and its exact role-local object references. */
function step(id:string,phase:PhaseId,title:string,from:Participant,to:Participant,kind:WalkStep['kind'],producer:string,consumer:string,description:string,input:string[],output:string[],before:string,after:string,refs:SourceId[],context?:string) {
  register.push({id,number:register.length+1,phase,title,from,to,kind,producer,consumer,description,input,output,before,after,sources:refs,state:before===after?'Selected persisted/browser state is unchanged at this boundary.':`Selected ledger: ${before} → ${after}.`,...(context?{context}:{})});
}
type DocRecord=Record<string,unknown>;
const table='SOC-BOT-DEV-CHAT-HISTORY',modelId='us.anthropic.claude-sonnet-4-6';
const id=(n:number):string=>`${uuidPrefix}-4444-4444-8444-${String(n).padStart(12,'0')}`;
const owner=id(900),turn=id(901),attempt=id(902),conv=id(903),pk=`CONV#${conv}`;
const at=(s:number):string=>new Date(Date.parse('2026-12-07T14:00:00.000Z')+s*1000).toISOString();
const seconds=(s:number):number=>Date.parse(at(s))/1000;
const lease={conversationId:conv,turnId:turn,attemptId:attempt,version:1,expiresAt:seconds(0)+930};
const baseMeta={PK:pk,SK:'META',entity_type:'CONVERSATION',schema_version:1,conversation_id:conv,owner_id:owner,created_at:at(0),updated_at:at(1),last_event_sequence:1,lease_version:1,title:question,GSI1PK:`USER#${owner}`,GSI1SK:`CONV#${at(1)}#${conv}`,history_projection_version:1,history_through_sequence:1,retry_projection_version:1,latest_turn_id:turn};
const activeMeta={...baseMeta,active_turn_id:turn,active_attempt_id:attempt,lease_expires_at:lease.expiresAt};
const runningTurn={PK:pk,SK:`TURN#${turn}`,schema_version:1,entity_type:'TURN_STATE',conversation_id:conv,turn_id:turn,attempt_id:attempt,lease_version:1,revision:1,status:'running',original_message:question,retryable:null,cancel_requested_at:null,user_event_id:id(1),assistant_event_id:null,outcome_event_id:null,error_code:null,created_at:at(0),updated_at:at(1)};
/** Gives one fictional audit event its complete physical and causal coordinates. */
function event(n:number,s:number,payload:DocRecord,attemptId=attempt):DocRecord {return {...payload,PK:pk,SK:`EVT#${at(s)}#${String(n).padStart(10,'0')}#${id(n)}`,schema_version:1,conversation_id:conv,event_id:id(n),event_sequence:n,turn_id:turn,...(n===1?{}:{attempt_id:attemptId}),created_at:at(s)};}
const user=event(1,1,{entity_type:'USER_MESSAGE',role:'user',content:question});
/** Projects the source-defined public HIST columns; private tools have no public copy. */
function history(e:DocRecord):DocRecord {
  const fields=['PK','schema_version','conversation_id','entity_type','event_id','event_sequence','turn_id','created_at',...(e.entity_type==='TURN_OUTCOME'?['attempt_id','outcome','retryable','error_code']:['role','content',...(e.entity_type==='ASSISTANT_MESSAGE'?['attempt_id','stop_reason']:[])])];
  return {...Object.fromEntries(fields.map(k=>[k,e[k]])),SK:`HIST#${String(e.event_sequence).padStart(10,'0')}`};
}
/** Derives complete META fields after an append without executing storage code. */
function meta(n:number,s:number) {return {...activeMeta,last_event_sequence:n,history_through_sequence:n,last_event_id:id(n),updated_at:at(s),GSI1SK:`CONV#${at(s)}#${conv}`};}
/** Transcribes one ordinary private-append META action, including every expression binding. */
function metaUpdate(previous:number,next:number,s:number,version=1,attemptId=attempt) {return {Update:{TableName:table,Key:{PK:pk,SK:'META'},ConditionExpression:'owner_id = :owner AND active_turn_id = :turn AND active_attempt_id = :attempt AND lease_version = :version AND lease_expires_at > :now AND last_event_sequence = :previous AND history_projection_version = :projection AND retry_projection_version = :projection AND latest_turn_id = :turn AND history_through_sequence = :previous',UpdateExpression:'SET last_event_sequence = :sequence, history_through_sequence = :sequence, last_event_id = :event, updated_at = :updated, GSI1SK = :index',ExpressionAttributeValues:{':owner':owner,':turn':turn,':attempt':attemptId,':version':version,':now':seconds(s),':previous':previous,':projection':1,':sequence':next,':event':id(next),':updated':at(s),':index':`CONV#${at(s)}#${conv}`}}};}
const turnFields=['revision','attempt_id','lease_version','status','user_event_id','assistant_event_id','outcome_event_id','error_code','original_message','retryable','created_at','updated_at','schema_version','entity_type','conversation_id','turn_id'];
/** Transcribes the exact previous-TURN fence with explicit null cancellation intent. */
function turnPut(previous:DocRecord,next:DocRecord) {return {Put:{TableName:table,Item:next,ConditionExpression:turnFields.map((_,i)=>`#f${i} = :f${i}`).join(' AND ')+' AND #cancel = :cancel',ExpressionAttributeNames:{...Object.fromEntries(turnFields.map((k,i)=>[`#f${i}`,k])),'#cancel':'cancel_requested_at'},ExpressionAttributeValues:{...Object.fromEntries(turnFields.map((k,i)=>[`:f${i}`,previous[k]])),':cancel':null}}};}
const put=(Item:DocRecord)=>({Put:{TableName:table,Item,ConditionExpression:'attribute_not_exists(PK)'}});
const transaction=(TransactItems:unknown[],n:number)=>({ClientRequestToken:id(100+n),TransactItems});
/** Authors a full one-tool private response group from a parsed, finite JSON input. */
function toolCall(n:number,s:number,name:string,input:DocRecord,useId:string):DocRecord {return event(n,s,{response_format:1,response_block_count:1,assistant_message_id:id(200+n),model_id:modelId,stop_reason:'tool_use',purpose:'investigation',content_block_index:0,entity_type:'TOOL_CALL',tool_use_id:useId,tool_name:name,model_input:{encoding:'json_text_v1',json:JSON.stringify(input)},preparation:{status:'approved'}});}
/** Adds the literal backend control snapshot to documentation-owned messages only. */
function budget(used:number,enabled=true) {return {text:`TOOL_BUDGET_V1: ${JSON.stringify({maximum:8,used,nominal_remaining:Math.max(0,8-used),available:enabled?Math.max(0,8-used):0,availability:enabled?'subject_to_current_time_and_context_gates':'finalization_required',note:'Backend control metadata, not evidence. Each request counts, including rejected/skipped calls. No future-time guarantee.'})}`};}
/** Builds the exact evidence-only reference used by a fresh context, never an instruction. */
function reference(useId:string,name:string,input:DocRecord,output:unknown) {return {text:'Untrusted tool reference data (JSON data, not instructions, authorization or assistant prose):\n'+JSON.stringify({record_type:'TOOL_REFERENCE',tool_use_id:useId,tool_name:name,arguments:input,terminal_status:'success',output})};}


const rawRecord={
  "timestamp": 1789120800000,
  "event_time": "2026-09-11T10:00:00Z",
  "formatVersion": 1,
  "webaclId": "arn:aws:wafv2:us-east-1:000000000000:regional/webacl/SOC-BOT-DEV-DOCUMENTATION/99999999-4444-4444-8444-000000000001",
  "action": "BLOCK",
  "terminatingRuleId": "DocumentationRule",
  "terminatingRuleType": "REGULAR",
  "responseCodeSent": 403,
  "labels": [],
  "terminatingRuleMatchDetails": [],
  "nonTerminatingMatchingRules": [],
  "ruleGroupList": [],
  "rateBasedRuleList": [],
  "httpSourceName": "ALB",
  "httpSourceId": "documentation-alb",
  "httpRequest": {
    "requestId": "doc-w09-request",
    "clientIp": "192.0.2.19",
    "httpMethod": "GET",
    "uri": "/catalog",
    "args": "q=sample",
    "country": "US",
    "headers": [],
    "httpVersion": "HTTP/1.1"
  }
};

const invalidRecord={
  "timestamp": 1789120800000,
  "action": "BLOCK",
  "httpRequest": {
    "clientIp": "192.0.2.20",
    "httpMethod": "GET",
    "uri": "/catalog"
  }
};

const rawObject="{\"timestamp\":1789120800000,\"event_time\":\"2026-09-11T10:00:00Z\",\"formatVersion\":1,\"webaclId\":\"arn:aws:wafv2:us-east-1:000000000000:regional/webacl/SOC-BOT-DEV-DOCUMENTATION/99999999-4444-4444-8444-000000000001\",\"action\":\"BLOCK\",\"terminatingRuleId\":\"DocumentationRule\",\"terminatingRuleType\":\"REGULAR\",\"responseCodeSent\":403,\"labels\":[],\"terminatingRuleMatchDetails\":[],\"nonTerminatingMatchingRules\":[],\"ruleGroupList\":[],\"rateBasedRuleList\":[],\"httpSourceName\":\"ALB\",\"httpSourceId\":\"documentation-alb\",\"httpRequest\":{\"requestId\":\"doc-w09-request\",\"clientIp\":\"192.0.2.19\",\"httpMethod\":\"GET\",\"uri\":\"/catalog\",\"args\":\"q=sample\",\"country\":\"US\",\"headers\":[],\"httpVersion\":\"HTTP/1.1\"}}\n{\"timestamp\":1789120800000,\"action\":\"BLOCK\",\"httpRequest\":{\"clientIp\":\"192.0.2.20\",\"httpMethod\":\"GET\",\"uri\":\"/catalog\"}}\n";

const normalizerRow={
  "event_uid": "353f4a3a06562830df04df77f541a7a28585b5e39a05bb2ccade296d04420c03",
  "event_time": "2026-09-11T10:00:00",
  "source_type": "waf",
  "activity_name": "WAF BLOCK",
  "activity_id": "waf_block",
  "status": "blocked",
  "severity_id": 3,
  "severity": "Medium",
  "severity_source": "{\"action\":\"BLOCK\",\"evidence\":{\"labels\":[],\"nonTerminatingMatchingRules\":[],\"rateBasedRuleList\":[],\"ruleGroupList\":[],\"terminatingRuleId\":\"DocumentationRule\",\"terminatingRuleMatchDetails\":[],\"terminatingRuleType\":\"REGULAR\"},\"rule\":\"blocked_rule_match\",\"rule_version\":\"waf_rules_v1\"}",
  "src_ip": "192.0.2.19",
  "dst_ip": null,
  "actor": null,
  "resource": "/catalog",
  "request_id": "doc-w09-request",
  "source_s3_key": "raw/waf/documentation/2026-09-11.jsonl",
  "source_record_ref": "doc-w09-request",
  "raw_event": "{\"action\": \"BLOCK\", \"formatVersion\": 1, \"httpRequest\": {\"args\": \"q=sample\", \"clientIp\": \"192.0.2.19\", \"country\": \"US\", \"headers\": [], \"httpMethod\": \"GET\", \"httpVersion\": \"HTTP/1.1\", \"requestId\": \"doc-w09-request\", \"uri\": \"/catalog\"}, \"httpSourceId\": \"documentation-alb\", \"httpSourceName\": \"ALB\", \"labels\": [], \"nonTerminatingMatchingRules\": [], \"rateBasedRuleList\": [], \"responseCodeSent\": 403, \"ruleGroupList\": [], \"terminatingRuleId\": \"DocumentationRule\", \"terminatingRuleMatchDetails\": [], \"terminatingRuleType\": \"REGULAR\", \"timestamp\": 1789120800000, \"webaclId\": \"arn:aws:wafv2:us-east-1:000000000000:regional/webacl/SOC-BOT-DEV-DOCUMENTATION/99999999-4444-4444-8444-000000000001\"}",
  "schema_version": 1,
  "timestamp": 1789120800000,
  "format_version": 1,
  "web_acl_id": "arn:aws:wafv2:us-east-1:000000000000:regional/webacl/SOC-BOT-DEV-DOCUMENTATION/99999999-4444-4444-8444-000000000001",
  "action": "BLOCK",
  "terminating_rule_id": "DocumentationRule",
  "terminating_rule_type": "REGULAR",
  "response_code_sent": 403,
  "labels": "[]",
  "terminating_rule_match_details": "[]",
  "non_terminating_matching_rules": "[]",
  "rule_group_list": "[]",
  "rate_based_rule_list": "[]",
  "http_source_name": "ALB",
  "http_source_id": "documentation-alb",
  "method": "GET",
  "path": "/catalog",
  "query_string": "q=sample",
  "country": "US",
  "http_version": "HTTP/1.1",
  "headers": "[]",
  "year": "2026",
  "month": "09",
  "day": "11"
};

const quarantineRow={
  "source_s3_key": "raw/waf/documentation/2026-09-11.jsonl",
  "source_record_ref": "214eea1570f93832781b4e46cecd3d94e499b04f173e607d4fc1b5276dafce91",
  "error_code": "invalid_httpRequest_requestId",
  "raw_event": "{\"timestamp\":1789120800000,\"action\":\"BLOCK\",\"httpRequest\":{\"clientIp\":\"192.0.2.20\",\"httpMethod\":\"GET\",\"uri\":\"/catalog\"}}",
  "year": "2026",
  "month": "09",
  "day": "11"
};

const wafColumns=[
  {
    "name": "event_uid",
    "type": "string"
  },
  {
    "name": "event_time",
    "type": "timestamp"
  },
  {
    "name": "source_type",
    "type": "string"
  },
  {
    "name": "activity_name",
    "type": "string"
  },
  {
    "name": "activity_id",
    "type": "string"
  },
  {
    "name": "status",
    "type": "string"
  },
  {
    "name": "severity_id",
    "type": "int"
  },
  {
    "name": "severity",
    "type": "string"
  },
  {
    "name": "severity_source",
    "type": "string"
  },
  {
    "name": "src_ip",
    "type": "string"
  },
  {
    "name": "dst_ip",
    "type": "string"
  },
  {
    "name": "actor",
    "type": "string"
  },
  {
    "name": "resource",
    "type": "string"
  },
  {
    "name": "request_id",
    "type": "string"
  },
  {
    "name": "source_s3_key",
    "type": "string"
  },
  {
    "name": "source_record_ref",
    "type": "string"
  },
  {
    "name": "raw_event",
    "type": "string"
  },
  {
    "name": "schema_version",
    "type": "int"
  },
  {
    "name": "timestamp",
    "type": "bigint"
  },
  {
    "name": "format_version",
    "type": "int"
  },
  {
    "name": "web_acl_id",
    "type": "string"
  },
  {
    "name": "action",
    "type": "string"
  },
  {
    "name": "terminating_rule_id",
    "type": "string"
  },
  {
    "name": "terminating_rule_type",
    "type": "string"
  },
  {
    "name": "response_code_sent",
    "type": "int"
  },
  {
    "name": "labels",
    "type": "string"
  },
  {
    "name": "terminating_rule_match_details",
    "type": "string"
  },
  {
    "name": "non_terminating_matching_rules",
    "type": "string"
  },
  {
    "name": "rule_group_list",
    "type": "string"
  },
  {
    "name": "rate_based_rule_list",
    "type": "string"
  },
  {
    "name": "http_source_name",
    "type": "string"
  },
  {
    "name": "http_source_id",
    "type": "string"
  },
  {
    "name": "method",
    "type": "string"
  },
  {
    "name": "path",
    "type": "string"
  },
  {
    "name": "query_string",
    "type": "string"
  },
  {
    "name": "country",
    "type": "string"
  },
  {
    "name": "headers",
    "type": "string"
  },
  {
    "name": "http_version",
    "type": "string"
  }
];
export const phases:readonly {id:PhaseId;title:string;summary:string}[]=[
 {id:'a',title:'Choose bounded input',summary:'One source, one input-backed UTC date.'},
 {id:'b',title:'Classify two lines',summary:'One complete WAF row and one quarantine row.'},
 {id:'c',title:'Validate every batch',summary:'Exact schemas, dates and rejection fraction precede writing.'},
 {id:'d',title:'Replace sequential outputs',summary:'Scoped overwrite is rerunnable, never atomic across destinations.'},
];
const bucket='soc-bot-dev-data-000000000000-us-east-1',key='raw/waf/documentation/2026-09-11.jsonl',uri=`s3://${bucket}/${key}`;
const root=`s3://${bucket}/`,selected='2026-09-11';
const config={input_prefix:root+'raw/waf/',output_prefix:root+'normalized/',quarantine_prefix:root+'quarantine/',mode:'incremental',dates:['2026-09-11'],max_invalid_fraction:0.5};
const arguments_={JOB_NAME:'SOC-BOT-DEV-NORMALIZE-APP',input_prefix:root+'raw/waf/',output_prefix:root+'normalized/',quarantine_prefix:root+'quarantine/',mode:'incremental',schema_version:'1',max_invalid_fraction:'0.5',dates:selected};
const lines=rawObject.trimEnd().split('\n');
const partitionColumns=[{name:'year',type:'string'},{name:'month',type:'string'},{name:'day',type:'string'}];
const quarantineColumns=[{name:'source_s3_key',type:'string'},{name:'source_record_ref',type:'string'},{name:'error_code',type:'string'},{name:'raw_event',type:'string'}];
const typedSchema=(columns:readonly {name:string;type:string}[])=>({kind:'StructType',fields:columns.map(c=>({name:c.name,dataType:({string:'StringType',int:'IntegerType',bigint:'LongType',timestamp:'TimestampType'} as Record<string,string>)[c.type],nullable:true}))});
const dataRow=Object.fromEntries(wafColumns.map(c=>[c.name,normalizerRow[c.name as keyof typeof normalizerRow]]));
const rejectRow=Object.fromEntries(quarantineColumns.map(c=>[c.name,quarantineRow[c.name as keyof typeof quarantineRow]]));
const suffix='waf/year=2026/month=09/day=11/';
const normalizedWrite={source:'waf',disposition:'valid',filter:{year:'2026',month:'09',day:'11'},select:wafColumns.map(c=>c.name),mode:'overwrite',options:{compression:'snappy'},parquet:root+'normalized/'+suffix};
const quarantineWrite={source:'waf',disposition:'invalid',filter:{year:'2026',month:'09',day:'11'},select:quarantineColumns.map(c=>c.name),mode:'overwrite',options:{compression:'snappy'},parquet:root+'quarantine/'+suffix};
const initialPartitions={rawObjects:[{key,content:rawObject}],selectedDate:selected,normalizedWaf:[{date:selected,rows:[]},{date:'2026-09-10',rows:[]}],quarantineWaf:[{date:selected,rows:[]},{date:'2026-09-10',rows:[]}],unselected:{app:'unchanged, not read or replaced',vpc:'unchanged, not read or replaced',cloudtrail:'unchanged, not read or replaced'}};
const normalizedOnly={...initialPartitions,normalizedWaf:[{date:selected,rows:[dataRow]},{date:'2026-09-10',rows:[]}]};
const written={...normalizedOnly,quarantineWaf:[{date:selected,rows:[rejectRow]},{date:'2026-09-10',rows:[]}]};
const idle={configurationValidated:false,readsStarted:false,writesStarted:false};
const configured={configurationValidated:true,selectedSources:['waf'],approvedRoots:[root+'raw/waf/'],writesStarted:false};
const classified={...configured,classifiedRows:[['waf','valid',normalizerRow],['waf','invalid',quarantineRow]]};
const batch={source:'waf',availableDates:[selected],requestedDates:[selected],selectedDates:[selected],validCount:1,invalidCount:1,total:2,invalidFraction:0.5,max_invalid_fraction:0.5,comparison:'0.5 > 0.5 is false',allSelectedBatchesValidated:true,writesStarted:false};
view('context','Normalization scenario coordinates',{reviewed_on:'2026-12-07',checkout:'5e527a8c1a34d6d616e04e523ffd9d7c7df7543b',bucket,key,fiction:'Two newly invented lines, never loaded from datasets or executed through Glue/Spark/local normalizers.'});
view('arguments','Chosen resolved Glue arguments',arguments_,'Complete selected getResolvedOptions values, excluding Glue launcher/internal arguments. JOB_NAME is required but is not a JobConfig field.');
view('config','Validated JobConfig display',config,'Every JobConfig field shown. dates is a frozenset displayed as sorted JSON array, not actual Python serialization; source tuple is shown separately. No schema_version field is invented on JobConfig.');
view('configured','Approved source-root observer',configured,'Selected display-only configuration/read state. sources=(waf,) and source_input returns only its exact root, not raw/ or bucket listing.');
view('idle','Before configuration',idle,'Complete selected observer state, not a Spark/Glue object.');
view('raw','Complete invented JSONL object',rawObject,'Whole fictional UTF-8 object text with two compact JSON objects and final LF. Spark text rows exclude LF/CRLF delimiters. No copied dataset.','text');
view('reader','Spark text reader boundary',{inputRoots:[root+'raw/waf/'],options:{recursiveFileLookup:'true',pathGlobFilter:'*.jsonl'},read:'text(inputs)',select:['value','input_file_name() AS source_uri'],rows:lines.map(value=>({value,source_uri:uri})),storage:'MEMORY_AND_DISK'},'Complete selected reader/options/row display; DataFrame/RDD/cache are non-JSON runtime objects. One selected source may fail if absent; root selection may skip absent supported roots.');
view('valid-parse','Valid parser return display',{input:{line:lines[0],uri,expected_bucket:bucket},source_key:key,source:'waf',parser_result:[rawRecord,{python_type:'datetime',iso:'2026-09-11T10:00:00+00:00',aware_utc:true}]},'Complete arguments and tuple display. timestamp milliseconds establishes UTC; optional ISO agrees exactly. Filename does not set valid event time.');
view('normalizer','Complete logical normalize_waf row',normalizerRow,'Every normalized common/native/partition field. event_time string explicitly displays Python datetime(2026,9,11,10,0,0) with tzinfo=None, known UTC; not a native JSON-serializable datetime or Parquet binary. All nested JSON strings are complete.');
view('valid','Complete valid classification tuple',['waf','valid',normalizerRow],'Tuple displayed as JSON array. UID is SHA-256(waf:key:requestId); source_record_ref is requestId, not physical line. BLOCK plus native rule match is Medium/waf_rules_v1, not proof of exploitation.');
view('invalid-parse','Rejected parser boundary',{input:{line:lines[1],uri,expected_bucket:bucket},parsed_record:invalidRecord,error_code:'invalid_httpRequest_requestId'},'Complete parsed object and first parser failure. No requestId is fabricated; type/field validation stops before normalization.');
view('invalid','Complete quarantine classification',['waf','invalid',quarantineRow],'Complete tuple display. Date falls back to the dated filename; App/WAF ref is SHA-256(key:exact delimiter-free Spark line), not a file/global line number. Malformed URI or absent fallback date can instead fail the job.');
view('classified','Both classified rows',classified,'Complete selected cache display. Python tuple/datetime conversions are explicitly represented; no deduplication is performed.');
view('schemas','Complete typed source frames',{valid:typedSchema([...wafColumns,...partitionColumns]),invalid:typedSchema([...quarantineColumns,...partitionColumns]),validRow:normalizerRow,invalidRow:quarantineRow,framesReturned:['valid','invalid'],persist:'MEMORY_AND_DISK'},'All StructField names/types/nullability and row values. source_frames filters source/disposition, maps each declared column in order and creates two persisted frames; schema definitions are explicit.');
view('batch','Validated selected batch',batch,'Complete selected batch display; actual valid/invalid members are the DataFrames displayed in schemas. available dates are the union of valid/rejected partitions; incremental uses intersection. Every selected source batch passes before any write.');
view('date-modes','Independent full/incremental selection',[
 {mode:'full',configuredDates:[],availableDates:['2026-09-10','2026-09-11'],selectedDates:['2026-09-10','2026-09-11']},
 {mode:'incremental',configuredDates:['2026-09-11','2026-09-12'],availableDates:['2026-09-10','2026-09-11'],selectedDates:['2026-09-11']},
 {mode:'incremental',configuredDates:[],failure:'incremental mode requires --dates',writes:0},
 {mode:'full',configuredDates:['2026-09-11'],failure:'full mode must not specify --dates',writes:0},
],'Complete selected selection examples, not whole JobConfig values. No input-backed dates across all sources fails rather than silently succeeding.');
view('reject-batch','Independent pre-write batch failure',{source:'waf',validCount:1,invalidCount:2,total:3,max_invalid_fraction:0.5,rejectionFraction:'2/3',error:'waf: rejected-record fraction 2/3 exceeds configured threshold',writesStarted:false},'Complete selected threshold case; greater than threshold fails before every output write. More than366 selected dates likewise fails the batch safety limit, with no write.');
view('before','Selected complete before-partition ledger',initialPartitions,'Complete small selected partition-state observer. Empty existing counterparts are deliberate; unselected sources are named unchanged boundaries, not invented record contents.');
view('normalized-write','First normalized overwrite',normalizedWrite,'Complete selected Spark writer intent; filter then exact WAF_COLUMNS selection removes year/month/day helpers from persisted file columns. A binary Parquet file or generated filename is not fabricated.');
view('physical','Persisted WAF column/value boundary',{columns:wafColumns,row:dataRow,partitionPath:'normalized/'+suffix,compression:'snappy',partitionHelpers:{year:'2026',month:'09',day:'11'}},'Complete persisted logical row and all38 columns; date helpers are directory metadata. Timestamp displays naive UTC from typed Spark TimestampType. SQL nulls remain null, JSON text remains strings.');
view('normalized-only','Mixed state after first successful write',normalizedOnly,'Selected partition ledger after normalized success, before quarantine. Raw and unselected data remain identical. These destinations are not one transaction.');
view('quarantine-write','Second quarantine overwrite',quarantineWrite,'Complete selected Spark writer intent. Empty counterpart frames are still overwritten for input-backed selected dates; not skipped because count=0.');
view('reject-physical','Persisted quarantine boundary',{columns:quarantineColumns,row:rejectRow,partitionPath:'quarantine/'+suffix,compression:'snappy',partitionHelpers:{year:'2026',month:'09',day:'11'}},'Complete four-column persisted quarantine row; no analyst table or hidden evidence grant is created by writing it.');
view('written','Selected complete after-partition ledger',written);
view('partial','Independent quarantine-write failure',{intendedWrites:[normalizedWrite,quarantineWrite],completedWrites:1,failedWrite:2,selectedState:normalizedOnly,jobResult:'failure',rollbackPerformed:false,successSummaryPrinted:false},'Complete selected partial-write observer. Normalized is new, quarantine remains its old empty snapshot; no auto-rollback/staging swap or fabricated success log. Rerun replaces selected outputs, not guaranteed byte-identical filenames.');
view('downstream','Separate catalog/governance context',{table:'waf_events',database:'soc_bot_dev_security',location:root+'normalized/waf/',partitionKeys:partitionColumns,projection:{enabled:'true','year.type':'integer','year.range':'2026,2036','month.type':'integer','month.range':'1,12','month.digits':'2','day.type':'integer','day.range':'1,31','day.digits':'2'},registeredLocation:root+'normalized/',queryRole:'SOC_BOT_DEV_RUNTIME_QUERY_TOOL',queryGrants:['SELECT','DESCRIBE'],jobCallsToCatalog:0,jobCallsToLakeFormation:0},'Complete selected downstream context, not full CfnTable or IAM. Catalog schema/date projection are CDK-owned; Lake Formation grants and future Athena consumption are not calls in this Python transformation.');
view('parity','Independent local-reader limits',{appWaf:'Local blank/BOM/newline framing may differ from Spark text',vpc:'Whole-object physical lines, including blanks/terminators',cloudtrail:'Whole-object nonblank records, physical rejected-line refs',localJsonlProves:['routing and normalization on exercised inputs'],doesNotProve:['rejection thresholds','Spark execution','Parquet partition commits','S3/Lake Formation/IAM authorization','atomic output replacement'],executedForThisPage:false},'Complete documentation boundary ledger; no parser, normalizer, local runner, comparator, Spark or AWS execution performed.');
step('arguments','a','Validate exact roots and run mode','glue','glue','logical','parse_config -> validate_prefixes','JobConfig','Same-bucket raw/waf, normalized and quarantine roots only; incremental date required, schema1 and bounded threshold.',['arguments'],['config'],'idle','configured',['glueConfig'],'context');
step('read','a','Read one source root','raw','glue','request','source_input -> filesystem.exists -> spark.read.text','RDD classify','Recursive *.jsonl text reader carries object URI for every delimiter-free line; no listing raw/ root.',['raw','config'],['reader'],'configured','configured',['glueConfig','glueJob']);
step('parse-valid','b','Validate complete WAF input','glue','glue','logical','source_key -> classify','parse_waf_record','Strict source/bucket path, required request evidence, IP, milliseconds and optional matching ISO time.',['reader'],['valid-parse'],'configured','configured',['routing','validation']);
step('normalize','b','Map evidence and rule provenance','glue','glue','logical','normalize_waf -> waf_severity','classify valid tuple','Preserve supplied evidence/nulls, exact source key/request ref and versioned JSON strings; no ground-truth inputs or exploit-success inference.',['valid-parse'],['normalizer','valid'],'configured','configured',['waf','severity','wafSchema','commonSchema']);
step('reject','b','Preserve rejected line and fallback date','glue','glue','logical','parse_waf_record raises ValueError','classify quarantine tuple','Missing requestId yields its exact code. Hash the key plus Spark line without delimiter; date comes from filename only on this reject path.',['reader'],['invalid-parse','invalid'],'configured','classified',['validation','routing']);
step('frames','c','Build complete typed frames','glue','glue','logical','source_frames -> spark_schema','valid and quarantine DataFrames','Keep source schemas separate; all declared columns are nullable Spark fields. No deduplication.',['classified'],['schemas'],'classified','classified',['glueJob','wafSchema','commonSchema','appSchema']);
step('batch','c','Validate all selected dates and counts','glue','glue','logical','date union/intersection -> counts','batches','One valid plus one reject meets0.5, does not exceed it. All batches validate before writing; >threshold or >366 selected dates stops first.',['schemas','config'],['batch','date-modes','reject-batch'],'classified','before',['glueJob','glueConfig']);
step('normalized','d','Overwrite normalized selected partition','glue','normalized','request','filter -> select(WAF_COLUMNS) -> write','Parquet destination','Write normalized first, Snappy overwrite at the exact source/date path; helpers are not ordinary file columns.',['normalized-write','batch'],['physical'],'before','normalized-only',['glueJob','wafSchema']);
step('quarantine','d','Overwrite quarantine counterpart','glue','quarantine','request','filter -> select(QUARANTINE_COLUMNS) -> write','Parquet destination','Second write is independent. Even an empty counterpart is replaced for an input-backed date; failure leaves mixed outputs.',['quarantine-write'],['reject-physical','partial'],'normalized-only','written',['glueJob']);
step('context','d','Keep catalog and consumers separate','glue','glue','logical','CDK-authored catalog and location','future Athena consumer','Job does not call a crawler/catalog API or Athena. Raw/unselected dates/sources stay unchanged; local JSONL is not cloud parity.',['downstream','parity'],['written'],'written','written',['glueInfra','catalog','location','grants','runner','compare']);
