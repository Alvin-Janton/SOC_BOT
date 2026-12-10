import spec from '../data/api/frontend.openapi.json';
import {allOperations, resolved, type Operation} from './ApiReference';
import type {HttpObservation, Scenario} from './OperationExamplePanels';

export interface TurnControlOperation extends Operation {
  'x-reference': {proof: string; returns: string};
}
export const turnControlOperations = allOperations.filter(({operation}) =>
  (spec['x-reference-pages'].h06.operationIds as string[]).includes(operation.operationId))
  .map(entry => ({...entry, operation: entry.operation as TurnControlOperation}));
/** Names only finite page-owned destinations; prior API pages retain their original registries. */
export function turnControlAnchor(id: string): string {return `h06/tag/turn-control/${id}`;}
export const turnControlTargets = new Map<string, string>();
export const turnControlDefinitions = new Map<string, unknown>();
export const turnControlSchemas = new Map<string, unknown>();
/** Resolves the referenced schema closure locally, without importing or executing application code. */
function collectSchemas(value: unknown): void {
  if (Array.isArray(value)) {for (const child of value) collectSchemas(child); return;}
  if (value === null || typeof value !== 'object') return;
  const node = value as Record<string, unknown>;
  if (typeof node.$ref === 'string' && node.$ref.startsWith('#/components/schemas/')) {
    const name = node.$ref.slice('#/components/schemas/'.length);
    if (!turnControlSchemas.has(name)) {const schema = resolved(node); turnControlSchemas.set(name, schema); collectSchemas(schema);}
  }
  for (const child of Object.values(node)) collectSchemas(child);
}
/** Registers one canonical value and the operation that actually renders it. */
function register(id: string, owner: string, value: unknown): void {turnControlTargets.set(id, owner); turnControlDefinitions.set(id, value);}
/** Collects finite nested fields, retaining alternative constraints rather than overwriting a union's first branch. */
function turnControlFields(value: unknown): [string, unknown][] {
  const fields = new Map<string, unknown[]>();
  const visit = (input: unknown, prefix: string): void => {
    const node = resolved(input);
    if (!node || typeof node !== 'object') return;
    for (const [name, field] of Object.entries((node.properties ?? {}) as Record<string, unknown>)) {
      const key = prefix ? `${prefix}.${name}` : name;
      const variants = fields.get(key) ?? [];
      if (!variants.some(existing => JSON.stringify(existing) === JSON.stringify(field))) variants.push(field);
      fields.set(key, variants); visit(field, key);
    }
    if (node.items) visit(node.items, prefix ? `${prefix}.items` : 'items');
    for (const composition of ['oneOf', 'anyOf', 'allOf']) for (const child of (node[composition] ?? []) as unknown[]) visit(child, prefix);
  };
  visit(value, '');
  return Array.from(fields, ([name, variants]) => [name, variants.length === 1 ? variants[0] : {anyOf: variants}]);
}
for (const {operation} of turnControlOperations) {
  const owner = operation.operationId, base = turnControlAnchor(owner);
  turnControlTargets.set(base, owner);
  for (const parameter of operation.parameters) for (const kind of parameter.in === 'query' ? ['query'] : parameter.in === 'path' ? ['path'] : ['headers', 'header']) {
    register(`${base}.${kind}.${parameter.name}`, owner, parameter);
  }
  if (operation.requestBody) for (const [name, value] of turnControlFields((operation.requestBody.content['application/json'] as {schema: unknown}).schema)) register(`${base}.body.${name}`, owner, value);
  for (const [status, response] of Object.entries(operation.responses)) {
    const id = `${base}.responses.${status}`; register(id, owner, response);
    const content = response.content as {'application/json'?: {schema: unknown}} | undefined;
    if (content?.['application/json']) for (const [name, value] of turnControlFields(content['application/json'].schema)) register(`${id}.${name}`, owner, value);
    for (const [name, value] of Object.entries((response.headers ?? {}) as Record<string, unknown>)) register(`${id}.headers.${name}`, owner, resolved(value));
  }
  collectSchemas(operation);
}
for (const [name, schema] of Array.from(turnControlSchemas.entries())) {
  const owner = name.startsWith('TurnCancellation') ? 'requestTurnCancellation' : 'prepareConversationRetry', base = `h06/models/${name}`;
  register(base, owner, schema);
  for (const [field, value] of turnControlFields(schema)) register(`${base}.${field}`, owner, value);
}
for (const [id, value] of [
  ['h06/models', Object.fromEntries(Array.from(turnControlSchemas.entries()))],
  ['h06/description/introduction', spec['x-reference-pages'].h06],
  ['h06/tag/turn-control', spec.tags.filter(tag => tag.name === 'Retry and cancellation')],
] as const) register(id, 'prepareConversationRetry', value);
/** Compares complete observations, preserving absent bodies and ordered repeated header values. */
function observationKey(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(observationKey).join(',')}]`;
  if (value !== null && typeof value === 'object') return `{${Object.entries(value).sort(([a], [b]) => a.localeCompare(b))
    .map(([key, child]) => `${JSON.stringify(key)}:${observationKey(child)}`).join(',')}}`;
  return JSON.stringify(value);
}
/** Reads only explicit producer metadata; unpaired errors never acquire fabricated requests. */
export function turnControlScenarios(operation: TurnControlOperation): Scenario[] {
  const exchanges = spec['x-http-exchanges'] as unknown as {name: string; operationId: string; 'x-producer'?: string; note: string; request: HttpObservation; response: HttpObservation}[];
  const all: Scenario[] = exchanges.filter(item => item.operationId === operation.operationId).map(item => ({
    id: item.name, label: item.name, producer: item['x-producer']!, note: item.note, request: item.request, response: item.response,
  }));
  for (const [status, response] of Object.entries(operation.responses)) {
    if (status === 'default') continue;
    const observations = (response['x-http-observations'] ?? []) as (HttpObservation & {name: string; note: string; producer: string})[];
    for (const {name, note, producer, ...observation} of observations) {
      if (all.some(item => observationKey(item.response) === observationKey(observation))) continue;
      all.push({id: `${status}-${name}`, label: name, note: `${note} Response-only; no triggering request asserted.`, producer, response: observation});
    }
    const examples = (response.content as {'application/json'?: {examples?: Record<string, {value: unknown; summary?: string; 'x-producer': string; 'x-response-headers': HttpObservation['headers']}>}} | undefined)?.['application/json']?.examples ?? {};
    for (const [name, example] of Object.entries(examples)) {
      const observation = {status: Number(status), headers: example['x-response-headers'], body: example.value};
      if (all.some(item => observationKey(item.response) === observationKey(observation))) continue;
      all.push({id: `${status}-${name}`, label: `${status} · ${name}`, producer: example['x-producer'], note: `${example.summary ?? 'Complete canonical response.'} Response-only; no triggering request asserted.`, response: observation});
    }
  }
  return all;
}
