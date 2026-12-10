import spec from '../data/api/frontend.openapi.json';
import {allOperations, resolved, schemaFields, type Operation} from './ApiReference';
import type {HttpObservation, Scenario} from './OperationExamplePanels';
export interface ChatOperation extends Operation {
  'x-reference': {proof: string; returns: string};
  'x-public-events': Record<string, string>;
  'x-individual-record-examples': readonly Record<string, unknown>[];
}
export const chatOperation = allOperations.find(({operation}) => operation.operationId === 'submitChatTurn')!.operation as ChatOperation;
export const chatOperations = [{path: '/api/chat', method: 'post', operation: chatOperation}];
export const chatAnchor = 'h04/tag/chat/submitChatTurn';
export const chatTargets = new Map<string, string>([[chatAnchor, 'submitChatTurn']]);
export const chatDefinitions = new Map<string, unknown>();
export const chatSchemas = new Map<string, unknown>();
/** Registers exact source-derived values under a single page-local operation owner. */
function register(id: string, value: unknown): void {chatTargets.set(id, 'submitChatTurn'); chatDefinitions.set(id, value);}
/** Collects local component closure without importing runtime, SDK or remote references. */
function collect(value: unknown): void {
  if (Array.isArray(value)) {for (const child of value) collect(child); return;}
  if (!value || typeof value !== 'object') return;
  const node = value as Record<string, unknown>;
  if (typeof node.$ref === 'string' && node.$ref.startsWith('#/components/schemas/')) {
    const name = node.$ref.slice('#/components/schemas/'.length);
    if (!chatSchemas.has(name)) {const schema = resolved(node); chatSchemas.set(name, schema); collect(schema);}
  }
  for (const child of Object.values(node)) collect(child);
}
for (const parameter of chatOperation.parameters) for (const alias of ['headers', 'header']) register(`${chatAnchor}.${alias}.${parameter.name}`, parameter);
const body = chatOperation.requestBody!.content['application/json'] as {schema: unknown};
for (const [name, value] of schemaFields(body.schema)) register(`${chatAnchor}.body.${name}`, value);
for (const [status, response] of Object.entries(chatOperation.responses)) {
  const base = `${chatAnchor}.responses.${status}`; register(base, response);
  const content = response.content as Record<string, {schema: unknown}> | undefined;
  if (content?.['application/json']) for (const [name, value] of schemaFields(content['application/json'].schema)) register(`${base}.${name}`, value);
  for (const [name, value] of Object.entries((response.headers ?? {}) as Record<string, unknown>)) register(`${base}.headers.${name}`, resolved(value));
}
collect(chatOperation);
for (const [kind, name] of Object.entries(chatOperation['x-public-events'])) {
  const schema = resolved({$ref: `#/components/schemas/${name}`}); const base = `${chatAnchor}.events.${kind}`;
  register(base, schema);
  for (const [field, value] of schemaFields(schema)) register(`${base}.${field}`, value);
}
for (const [name, schema] of Array.from(chatSchemas.entries())) {
  const base = `h04/models/${name}`; register(base, schema);
  for (const [field, value] of schemaFields(schema)) register(`${base}.${field}`, value);
}
for (const [id, value] of [['h04/models', Object.fromEntries(Array.from(chatSchemas.entries()))],
  ['h04/description/introduction', spec['x-reference-pages'].h04],
  ['h04/tag/chat', spec.tags.filter(tag => tag.name === 'Chat and streaming')]] as const) register(id, value);
/** Compares full observations including exact raw NDJSON LF bytes, never parsed arrays. */
function key(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(key).join(',')}]`;
  if (value && typeof value === 'object') return `{${Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([name, child]) => `${JSON.stringify(name)}:${key(child)}`).join(',')}}`;
  return JSON.stringify(value);
}
/** Preserves explicit producer/completeness metadata and every distinct status/header/body outcome. */
export function chatScenarios(): Scenario[] {
  const exchanges = spec['x-http-exchanges'] as unknown as {name: string; operationId: string; 'x-producer': string; note: string; request: HttpObservation; response: HttpObservation}[];
  const all: Scenario[] = exchanges.filter(x => x.operationId === 'submitChatTurn').map(x => ({id: x.name, label: x.name, producer: x['x-producer'], note: x.note, request: x.request, response: x.response}));
  for (const [status, response] of Object.entries(chatOperation.responses)) {
    if (status === 'default') continue;
    for (const [media, content] of Object.entries((response.content ?? {}) as Record<string, {examples: Record<string, {value: unknown; summary?: string; 'x-producer': string; 'x-response-headers': HttpObservation['headers']}>}>)) {
      for (const [name, example] of Object.entries(content.examples)) {
        const observation = {status: Number(status), headers: example['x-response-headers'], body: example.value};
        if (all.some(x => key(x.response) === key(observation))) continue;
        all.push({id: `${status}-${name}`, label: `${status} · ${name}`, producer: example['x-producer'], note: `${example.summary ?? media} Response-only; no triggering request asserted.`, response: observation});
      }
    }
  }
  return all;
}
