import spec from '../data/api/frontend.openapi.json';
import {allOperations, resolved, schemaFields, type Operation} from './ApiReference';
import type {HttpObservation, Scenario} from './OperationExamplePanels';

export interface GoogleOperation extends Operation {'x-reference': {proof: string; returns: string}}
export const googleOperations = allOperations.filter(({operation}) =>
  (spec['x-reference-pages'].h03.operationIds as string[]).includes(operation.operationId))
  .map(entry => ({...entry, operation: entry.operation as GoogleOperation}));
/** Names only finite page-owned destinations; other API pages retain their original registries. */
export function googleAnchor(id: string): string {return `h03/tag/google/${id}`;}
export const googleTargets = new Map<string, string>();
export const googleDefinitions = new Map<string, unknown>();
export const googleSchemas = new Map<string, unknown>();
/** Resolves the referenced schema closure locally, without importing or executing authentication code. */
function collectSchemas(value: unknown): void {
  if (Array.isArray(value)) {for (const child of value) collectSchemas(child); return;}
  if (value === null || typeof value !== 'object') return;
  const node = value as Record<string, unknown>;
  if (typeof node.$ref === 'string' && node.$ref.startsWith('#/components/schemas/')) {
    const name = node.$ref.slice('#/components/schemas/'.length);
    if (!googleSchemas.has(name)) {const schema = resolved(node); googleSchemas.set(name, schema); collectSchemas(schema);}
  }
  for (const child of Object.values(node)) collectSchemas(child);
}
/** Registers one canonical value and the operation that actually renders it. */
function register(id: string, owner: string, value: unknown): void {googleTargets.set(id, owner); googleDefinitions.set(id, value);}
for (const {operation} of googleOperations) {
  const owner = operation.operationId, base = googleAnchor(owner);
  googleTargets.set(base, owner);
  for (const parameter of operation.parameters) for (const kind of parameter.in === 'query' ? ['query'] : ['headers', 'header']) {
    register(`${base}.${kind}.${parameter.name}`, owner, parameter);
  }
  if (operation.requestBody) for (const [name, value] of schemaFields((operation.requestBody.content['application/json'] as {schema: unknown}).schema)) register(`${base}.body.${name}`, owner, value);
  for (const [status, response] of Object.entries(operation.responses)) {
    const id = `${base}.responses.${status}`; register(id, owner, response);
    const content = response.content as {'application/json'?: {schema: unknown}} | undefined;
    if (content?.['application/json']) for (const [name, value] of schemaFields(content['application/json'].schema)) register(`${id}.${name}`, owner, value);
    for (const [name, value] of Object.entries((response.headers ?? {}) as Record<string, unknown>)) register(`${id}.headers.${name}`, owner, resolved(value));
  }
  collectSchemas(operation);
}
for (const [name, schema] of Array.from(googleSchemas.entries())) {
  const owner = 'startGoogleLink', base = `h03/models/${name}`;
  register(base, owner, schema);
  for (const [field, value] of schemaFields(schema)) register(`${base}.${field}`, owner, value);
}
for (const [id, value] of [
  ['h03/models', Object.fromEntries(Array.from(googleSchemas.entries()))],
  ['h03/description/introduction', spec['x-reference-pages'].h03],
  ['h03/tag/google', spec.tags.filter(tag => tag.name === 'Google login and linking')],
] as const) register(id, 'startGoogleLogin', value);
/** Compares complete observations, preserving absent bodies and ordered repeated header values. */
function observationKey(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(observationKey).join(',')}]`;
  if (value !== null && typeof value === 'object') return `{${Object.entries(value).sort(([a], [b]) => a.localeCompare(b))
    .map(([key, child]) => `${JSON.stringify(key)}:${observationKey(child)}`).join(',')}}`;
  return JSON.stringify(value);
}
/** Reads only explicit producer metadata; redirects never acquire fabricated JSON or paired requests. */
export function googleScenarios(operation: GoogleOperation): Scenario[] {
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
