import spec from '../data/api/frontend.openapi.json';
import {allOperations, resolved, schemaFields, type Operation} from './ApiReference';
import type {HttpObservation, Scenario} from './OperationExamplePanels';

export interface AccountOperation extends Operation {
  'x-reference': {proof: string; returns: string};
}
export const accountOperations = allOperations.filter(({operation}) =>
  (spec['x-reference-pages'].h02.operationIds as string[]).includes(operation.operationId))
  .map(entry => ({...entry, operation: entry.operation as AccountOperation}));
/** Keeps H02's finite namespace independent from every published H01 destination. */
export function accountAnchor(id: string): string {return `h02/tag/accounts/${id}`;}
export const accountTargets = new Map<string, string>();
export const accountDefinitions = new Map<string, unknown>();
export const accountSchemas = new Map<string, unknown>();

/** Follows canonical local schema references only; it performs no remote resolution or execution. */
function collectSchemas(value: unknown): void {
  if (Array.isArray(value)) {for (const child of value) collectSchemas(child); return;}
  if (value === null || typeof value !== 'object') return;
  const node = value as Record<string, unknown>;
  if (typeof node.$ref === 'string' && node.$ref.startsWith('#/components/schemas/')) {
    const name = node.$ref.slice('#/components/schemas/'.length);
    if (!accountSchemas.has(name)) {const schema = resolved(node); accountSchemas.set(name, schema); collectSchemas(schema);}
  }
  for (const child of Object.values(node)) collectSchemas(child);
}

for (const {operation} of accountOperations) {
  const base = accountAnchor(operation.operationId);
  accountTargets.set(base, operation.operationId);
  for (const parameter of operation.parameters) for (const kind of ['headers', 'header']) {
    const id = `${base}.${kind}.${parameter.name}`;
    accountTargets.set(id, operation.operationId); accountDefinitions.set(id, parameter);
  }
  const body = operation.requestBody!.content['application/json'] as {schema: unknown};
  for (const [name, value] of schemaFields(body.schema)) {
    const id = `${base}.body.${name}`; accountTargets.set(id, operation.operationId); accountDefinitions.set(id, value);
  }
  for (const [status, response] of Object.entries(operation.responses)) {
    const id = `${base}.responses.${status}`;
    accountTargets.set(id, operation.operationId); accountDefinitions.set(id, response);
    const content = response.content as {'application/json': {schema: unknown}};
    for (const [name, value] of schemaFields(content['application/json'].schema)) {
      accountTargets.set(`${id}.${name}`, operation.operationId); accountDefinitions.set(`${id}.${name}`, value);
    }
    for (const [name, value] of Object.entries((response.headers ?? {}) as Record<string, unknown>)) {
      accountTargets.set(`${id}.headers.${name}`, operation.operationId); accountDefinitions.set(`${id}.headers.${name}`, resolved(value));
    }
  }
  collectSchemas(operation);
}
const schemaOwners: Record<string, string> = {...Object.fromEntries(Object.entries(spec['x-reference-pages'].h02.requestSchemas).map(([id, name]) => [name, id])),
  RegistrationAcceptance: 'signupAccount', ConfirmationSuccess: 'confirmSignup', RecoveryAcceptance: 'forgotPassword', PasswordUpdated: 'resetPassword'};
for (const [name, schema] of Array.from(accountSchemas.entries())) {
  const base = `h02/models/${name}`;
  const owner = schemaOwners[name] ?? 'signupAccount';
  accountTargets.set(base, owner); accountDefinitions.set(base, schema);
  for (const [field, value] of schemaFields(schema)) {
    accountTargets.set(`${base}.${field}`, owner); accountDefinitions.set(`${base}.${field}`, value);
  }
}
for (const [id, value] of [
  ['h02/models', Object.fromEntries(Array.from(accountSchemas.entries()))],
  ['h02/description/introduction', spec['x-reference-pages'].h02],
  ['h02/tag/accounts', spec.tags.filter(tag => tag.name === 'Account registration and recovery')],
] as const) {accountTargets.set(id, 'signupAccount'); accountDefinitions.set(id, value);}

/** Compares full status/header/body observations, including absent properties and header values. */
function observationKey(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(observationKey).join(',')}]`;
  if (value !== null && typeof value === 'object') return `{${Object.entries(value).sort(([a], [b]) => a.localeCompare(b))
    .map(([key, child]) => `${JSON.stringify(key)}:${observationKey(child)}`).join(',')}}`;
  return JSON.stringify(value);
}
/** Reads explicit producer metadata, retaining every paired exchange and each distinct explicit-status response. */
export function accountScenarios(operation: AccountOperation): Scenario[] {
  const exchanges = spec['x-http-exchanges'] as unknown as {name: string; operationId: string; 'x-producer'?: string;
    note: string; request: HttpObservation; response: HttpObservation}[];
  const all: Scenario[] = exchanges.filter(item => item.operationId === operation.operationId).map(item => ({
    id: item.name, label: item.name, producer: item['x-producer']!, note: item.note, request: item.request, response: item.response,
  }));
  for (const [status, response] of Object.entries(operation.responses)) {
    if (status === 'default') continue;
    const examples = (response.content as {'application/json': {examples: Record<string, {value: unknown; summary?: string;
      'x-producer': string; 'x-response-headers': Record<string, string>}>}})['application/json'].examples;
    for (const [name, example] of Object.entries(examples)) {
      const observation = {status: Number(status), headers: example['x-response-headers'], body: example.value};
      if (all.some(item => observationKey(item.response) === observationKey(observation))) continue;
      all.push({id: `${status}-${name}`, label: `${status} · ${name === 'gatewayError' ? 'Gateway rejection' : name}`,
        producer: example['x-producer'], note: `${example.summary ?? 'Complete canonical response.'} Response-only example; no triggering request is asserted.`, response: observation});
    }
  }
  return all;
}
