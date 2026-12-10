import React, {useEffect, useRef, useState} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {useLocation} from '@docusaurus/router';
import {Download} from 'lucide-react';
import spec from '../data/api/frontend.openapi.json';
import coverage from '../data/api/coverage.json';
import {CopyText, JsonValue} from './ApiReference';
import {turnControlAnchor, turnControlDefinitions, turnControlOperations, turnControlTargets} from './turn-control-reference';
import TurnControlOperationReference from './TurnControlOperationReference';
import {AccountDefinition} from './AccountOperationReference';
import styles from './ApiReference.module.css';
import pairedStyles from './LoginOperationReference.module.css';

/** Offers the same full canonical download in visual, static, SSR and no-JavaScript views. */
function TurnControlDownload({toggle, staticMode = false}: {toggle?: () => void; staticMode?: boolean}): React.JSX.Element {
  return <details data-pagefind-ignore><summary>Complete contract and local download</summary>
    <p>Canonical OpenAPI {spec.info.version}. Complete eighteen-operation partial frontend contract, including H01â€“H06 and optional dev-only Google routes; non-routable documentation only.</p>
    <a download="soc-bot-frontend-partial-local-review.openapi.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(spec, null, 2))}`} title="Download complete canonical OpenAPI JSON"><Download size={16} aria-hidden="true"/> Download OpenAPI JSON</a>{' '}
    <CopyText text={JSON.stringify(spec, null, 2)} label="Copy OpenAPI JSON"/>{' '}
    {toggle && <button type="button" onClick={toggle}>{staticMode ? 'Open visual reference' : 'Read static contract'}</button>}
  </details>;
}

/** Keeps canonical two-operation coverage readable during SSR, no JavaScript, static mode or local rendering errors. */
function TurnControlStaticReference({message}: {message?: string}): React.JSX.Element {
  return <section aria-label="Static retry and cancellation API reference" className={pairedStyles.pilot}>{message && <p role="status">{message}</p>}
    {turnControlOperations.map(({path, method, operation}) => <section key={operation.operationId} id={turnControlAnchor(operation.operationId)} tabIndex={-1} className={styles.operation}>
      <h2>{method.toUpperCase()} <code>{path}</code></h2>
      <AccountDefinition title={operation.summary} text={operation.description} value={operation}/>
      <CopyText text={JSON.stringify(operation, null, 2)} label={`Copy ${operation.operationId} contract`}/>
    </section>)}
    <details><summary>Complete field, model and header definitions</summary>
      {Array.from(turnControlDefinitions.entries()).map(([id, value]) => <section key={id} id={id} tabIndex={-1} className={styles.operation}>
        <h3><code>{id}</code></h3><JsonValue value={value}/>
      </section>)}
    </details>
    <details><summary>Cookie security definition</summary><JsonValue value={spec.components.securitySchemes}/></details>
    <details data-pagefind-ignore><summary>All complete fictional H06 HTTP exchanges</summary>
      {spec['x-http-exchanges'].filter(example => turnControlOperations.some(({operation}) => operation.operationId === example.operationId)).map(example => <details key={example.name}>
        <summary>{example.name}</summary><p>{example.note}</p><h3>Request</h3><JsonValue value={example.request}/>
        <CopyText text={JSON.stringify(example.request, null, 2)} label="Copy request observation"/>
        <h3>Response</h3><JsonValue value={example.response}/><CopyText text={JSON.stringify(example.response, null, 2)} label="Copy response observation"/>
      </details>)}
    </details>
  </section>;
}
/** Retains a local complete canonical fallback without initializing a network renderer. */
class TurnControlBoundary extends React.Component<{children: React.ReactNode}, {failed: boolean}> {
  state = {failed: false};
  static getDerivedStateFromError(): {failed: boolean} {return {failed: true};}
  render(): React.ReactNode {return this.state.failed ? <TurnControlStaticReference message="The local presentation is unavailable; the complete static retry and cancellation contracts remain readable."/> : this.props.children;}
}
/** Decodes only registered H06 destinations; arbitrary or malformed fragments never become selectors. */
function requestedTurnControlTarget(): string | undefined {
  try {const id = decodeURIComponent(window.location.hash.slice(1)); return turnControlTargets.has(id) ? id : undefined;}
  catch {return undefined;}
}
/** Opens the destination and every containing disclosure before focusing below the navbar. */
function revealTurnControlTarget(root: HTMLDivElement | null): void {
  const id = requestedTurnControlTarget();
  const target = id ? window.document.getElementById(id) : null;
  if (!target || !root?.contains(target)) return;
  if (target instanceof HTMLDetailsElement) target.open = true;
  for (let parent = target.parentElement; parent && parent !== root; parent = parent.parentElement) if (parent instanceof HTMLDetailsElement) parent.open = true;
  target.tabIndex = -1; target.scrollIntoView({block: 'start'}); target.focus({preventScroll: true});
}
/** Owns this page's native operation turnControl while keeping example/disclosure choices local. */
function InteractiveTurnControl(): React.JSX.Element {
  const routeLocation = useLocation();
  const [selected, setSelected] = useState('prepareConversationRetry');
  const [staticMode, setStaticMode] = useState(false);
  const [navigation, setNavigation] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sync = (): void => {
      const target = requestedTurnControlTarget();
      if (window.location.hash === '') setSelected('prepareConversationRetry');
      else if (target) setSelected(turnControlTargets.get(target)!);
      setNavigation(value => value + 1);
    };
    sync(); window.addEventListener('hashchange', sync); window.addEventListener('popstate', sync);
    return () => {window.removeEventListener('hashchange', sync); window.removeEventListener('popstate', sync);};
  }, [routeLocation]);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => revealTurnControlTarget(root.current));
    return () => window.cancelAnimationFrame(frame);
  }, [selected, staticMode, navigation]);
  const entry = turnControlOperations.find(({operation}) => operation.operationId === selected)!;
  return <div ref={root} className={styles.root}>
    <nav aria-label="Retry and cancellation operations" className={styles.operationNav}>
      {turnControlOperations.map(({path, method, operation}) => <a key={operation.operationId} href={`#${turnControlAnchor(operation.operationId)}`}
        aria-current={selected === operation.operationId ? 'page' : undefined} onClick={event => {
          if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          setStaticMode(false); setSelected(operation.operationId);
          if (window.location.hash === `#${turnControlAnchor(operation.operationId)}`) {event.preventDefault(); setNavigation(value => value + 1);}
        }}>{method.toUpperCase()} {path}</a>)}
    </nav>
    {staticMode ? <TurnControlStaticReference/> : <TurnControlBoundary key={selected}><TurnControlOperationReference key={selected} operation={entry.operation} path={entry.path} method={entry.method}/></TurnControlBoundary>}
    <TurnControlDownload toggle={() => setStaticMode(value => !value)} staticMode={staticMode}/>
  </div>;
}
/** Lists H06's separately reviewed local source hashes without changing prior provenance. */
export function TurnControlSources(): React.JSX.Element {
  const review = coverage.h06SourceReview;
  return <details><summary>H06 source ownership and review provenance</summary>
    <p>Reviewed {review.date} at <code>{review.revision}</code>. {review.citationNote}</p>
    <ul>{review.sources.map(source => <li key={source.path}><a href={`https://github.com/Alvin-Janton/SOC_BOT/blob/${review.revision}/${source.path}`}>{source.path}</a>
      <details data-pagefind-ignore><summary>Normalized source hash</summary><code>{source.sha256NormalizedLf}</code></details></li>)}</ul>
  </details>;
}
/** Registers only real H06 destinations and keeps canonical fallback independent of browser initialization. */
export default function TurnControlApiReference(): React.JSX.Element {
  const brokenLinks = useBrokenLinks();
  for (const id of Array.from(turnControlTargets.keys())) brokenLinks.collectAnchor(id);
  return <BrowserOnly fallback={<div className={styles.root}><TurnControlStaticReference message="Complete static retry and cancellation contracts; the local operation views load with JavaScript."/><TurnControlDownload/></div>}>{() => <InteractiveTurnControl/>}</BrowserOnly>;
}
