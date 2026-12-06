import React, {useEffect, useMemo, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {ArrowLeft, ArrowRight, Maximize, ZoomIn, ZoomOut} from 'lucide-react';
import geometry from '../data/diagram-geometry.json';
import {authSource, phases, sources, steps, views, type WalkStep} from '../data/google-return';
import styles from './GoogleReturnWalkthrough.module.css';

const participantName = (id: string): string => ({google: 'Google · external provider', jwks: 'JWKS · provider signature keys', secrets: 'Secrets Manager', preSignup: 'Pre-signup trigger · creation only', auth: 'Auth Lambda', cognito: 'Cognito', authorizer: 'Origin authorizer', browser: 'Browser'}[id] ?? id);
const participants = ['browser','cloudfront','api','authorizer','auth','cognito','sessions'] as const;
const full = {x: 0, y: 0, width: geometry.width, height: geometry.height};
const nodes = participants.map(id => geometry.nodes[id]);
const left = Math.min(...nodes.map(n => n[0])) - 65, top = Math.min(...nodes.map(n => n[1])) - 65;
const focused = {x: left, y: top, width: Math.max(...nodes.map(n => n[0] + n[2])) + 65 - left,
  height: Math.max(...nodes.map(n => n[1] + n[3])) + 65 - top};

type Point = {x: number; y: number};
const obstacles = Object.values(geometry.nodes);
/** Tests box interiors, leaving boundary ports usable without drawing across another service label. */
function crosses(a: Point, b: Point, box: number[]): boolean {
  let low = 0, high = 1;
  for (const [start, delta, min, max] of [[a.x, b.x-a.x, box[0]+.1, box[0]+box[2]-.1], [a.y, b.y-a.y, box[1]+.1, box[1]+box[3]-.1]]) {
    if (!delta) {if (start < min || start > max) return false;}
    else {const p = (min-start)/delta, q = (max-start)/delta; low = Math.max(low, Math.min(p,q)); high = Math.min(high, Math.max(p,q));}
    if (low > high) return false;
  }
  return true;
}

/** Routes only this walkthrough's active overlay through canonical whitespace, preserving every frozen box. */
function interaction(step: WalkStep) {
  const a = geometry.nodes[step.from as keyof typeof geometry.nodes], b = geometry.nodes[step.to as keyof typeof geometry.nodes];
  if (!a || !b) return {path: '', badge: null};
  const ac = {x: a[0] + a[2] / 2, y: a[1] + a[3] / 2}, bc = {x: b[0] + b[2] / 2, y: b[1] + b[3] / 2};
  if (step.kind === 'logical' || step.from === step.to) return {path: '', badge: {x: a[0] + a[2] - 18, y: a[1] - 24}};
  const dx = bc.x - ac.x, dy = bc.y - ac.y;
  const t = Math.min(dx ? a[2] / 2 / Math.abs(dx) : Infinity, dy ? a[3] / 2 / Math.abs(dy) : Infinity);
  const u = Math.min(dx ? b[2] / 2 / Math.abs(dx) : Infinity, dy ? b[3] / 2 / Math.abs(dy) : Infinity);
  const start = {x: ac.x + dx * t, y: ac.y + dy * t}, end = {x: bc.x - dx * u, y: bc.y - dy * u};
  let route = [start, end], best = Infinity;
  const consider = (points: Point[]) => {
    if (points.some(p => p.x < focused.x || p.x > focused.x+focused.width || p.y < focused.y || p.y > focused.y+focused.height)) return;
    let length = 0;
    for (let i=1; i<points.length; i++) {
      if (obstacles.some(box => crosses(points[i-1], points[i], box))) return;
      length += Math.hypot(points[i].x-points[i-1].x, points[i].y-points[i-1].y);
    }
    if (length < best) {best = length; route = points;}
  };
  consider(route);
  if (!Number.isFinite(best)) {
    const ports = (box: number[]) => [
      [{x: box[0],y: box[1]+box[3]/2},{x: box[0]-14,y: box[1]+box[3]/2}],
      [{x: box[0]+box[2],y: box[1]+box[3]/2},{x: box[0]+box[2]+14,y: box[1]+box[3]/2}],
      [{x: box[0]+box[2]/2,y: box[1]},{x: box[0]+box[2]/2,y: box[1]-14}],
      [{x: box[0]+box[2]/2,y: box[1]+box[3]},{x: box[0]+box[2]/2,y: box[1]+box[3]+14}],
    ];
    const rows = obstacles.flatMap(box => [box[1]-35,box[1]+box[3]+35]);
    const cols = obstacles.flatMap(box => [box[0]-35,box[0]+box[2]+35]);
    for (const [edgeA, outA] of ports(a)) for (const [edgeB, outB] of ports(b)) {
      for (const y of rows) consider([edgeA,outA,{x:outA.x,y},{x:outB.x,y},outB,edgeB]);
      for (const x of cols) consider([edgeA,outA,{x,y:outA.y},{x,y:outB.y},outB,edgeB]);
    }
  }
  const segments = route.slice(1).map((p,i) => ({a:route[i],b:p,length:Math.hypot(p.x-route[i].x,p.y-route[i].y)})).sort((l,r)=>r.length-l.length);
  let badge = {x: a[0]+a[2]-18,y:a[1]-24};
  for (const segment of segments) {
    if (!segment.length) continue;
    const mx=(segment.a.x+segment.b.x)/2, my=(segment.a.y+segment.b.y)/2;
    const nx=-(segment.b.y-segment.a.y)/segment.length*28, ny=(segment.b.x-segment.a.x)/segment.length*28;
    const candidate = [{x:mx+nx,y:my+ny},{x:mx-nx,y:my-ny}].find(p =>
      !obstacles.some(box => p.x > box[0]-25 && p.x < box[0]+box[2]+25 && p.y > box[1]-25 && p.y < box[1]+box[3]+25));
    if (candidate) {badge=candidate;break;}
  }
  return {path: route.map((p,i)=>`${i?'L':'M'} ${p.x} ${p.y}`).join(' '), badge};
}

type InlineRole = 'input' | 'output' | 'state' | 'before' | 'after' | 'context';
interface InlineOccurrence {readonly id: string; readonly stepId: string; readonly viewId: string}
interface StepOccurrences {
  readonly input: readonly InlineOccurrence[]; readonly output: readonly InlineOccurrence[];
  readonly before: InlineOccurrence; readonly after: InlineOccurrence; readonly context?: InlineOccurrence;
}
type ObjectNavigation = (target: InlineOccurrence, keyboard: boolean) => void;
const stepOccurrences = new Map<string, StepOccurrences>();
const objectFragments = new Map<string, InlineOccurrence>();


/** Registers each exact W02 step/role copy for rendering and fragment ownership. */
function registerOccurrence(stepId: string, role: InlineRole, viewId: string, position = 0): InlineOccurrence {
  const occurrence = {id: `w02-object-${stepId}-${role}-${position + 1}-${viewId}`, stepId, viewId};
  objectFragments.set(occurrence.id, occurrence);
  return occurrence;
}
for (const step of steps) {
  const input = step.input.map((id, index) => registerOccurrence(step.id, 'input', id, index));
  const output = step.output.map((id, index) => registerOccurrence(step.id, 'output', id, index));
  const before = registerOccurrence(step.id, step.before === step.after ? 'state' : 'before', step.before);
  const after = step.before === step.after ? before : registerOccurrence(step.id, 'after', step.after);
  const context = step.context ? registerOccurrence(step.id, 'context', step.context) : undefined;
  stepOccurrences.set(step.id, {input, output, before, after, context});
}

/** Decodes fragments only for whitelist lookup; malformed or unknown values never become selectors. */
function fragmentId(hash: string): string {
  try {return decodeURIComponent(hash.slice(1));} catch {return hash.slice(1);}
}

/** Keeps genuine occurrence URLs and modified clicks, revealing only an ordinary explicit activation. */
function ObjectLink({target, onNavigate, children}: {target: InlineOccurrence; onNavigate: ObjectNavigation; children: React.ReactNode}): React.JSX.Element {
  return <a href={`#${target.id}`} onClick={event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); onNavigate(target, event.detail === 0);
  }}>{children}</a>;
}

/** Inspector links name the exact selected step/role occurrence, never a globally reused value. */
function ViewLinks({items, onNavigate}: {items: readonly InlineOccurrence[]; onNavigate: ObjectNavigation}): React.JSX.Element {
  return <ul className={styles.links}>{items.map(item => <li key={item.id}>
    <ObjectLink target={item} onNavigate={onNavigate}>{views[item.viewId].title}</ObjectLink> <code>{item.viewId}</code>
  </li>)}</ul>;
}

/** Downloads remain the canonical unannotated originals; the overlay is never baked into an asset. */
export function GoogleReturnDownloads(): React.JSX.Element {
  const native = useBaseUrl('/generated/diagram/system-overview.drawio');
  const svg = useBaseUrl('/generated/diagram/system-overview.drawio.svg');
  const png = useBaseUrl('/generated/diagram/system-overview.drawio.png');
  return <p data-pagefind-ignore>Unannotated originals: <a href={native} download>Editable draw.io</a> · <a href={svg} download>SVG</a> · <a href={png} download>PNG</a>.</p>;
}

/** W02-local inline copy of a complete registered view; native toggles never navigate or select diagram steps. */
function InlineDataView({occurrence, open = false}: {occurrence: InlineOccurrence; open?: boolean}): React.JSX.Element {
  const view = views[occurrence.viewId];
  return <details id={occurrence.id} className={styles.object} open={open} data-pagefind-ignore>
    <summary>{view.title}</summary><p>{view.boundary}</p>
    <p className={styles.format}>{view.format === 'json' ? 'Complete JSON value' : view.format === 'typescript'
      ? 'Complete display-only TypeScript representation; not executed or serialized as JSON' : 'Complete text value'} · Documentation-owned fictional data</p>
    <pre tabIndex={0} aria-label={`${view.title}: full ${view.format} value`}><code>{view.text}</code></pre>
  </details>;
}

/** Native numbered narrative is independent of the interactive diagram and remains usable without JavaScript. */
export function GoogleReturnNarrative(): React.JSX.Element {
  return <><span id="w02-complete-inline-objects" className={styles.compatibilityAnchor} />{phases.map(phase => <section id={`w02-phase-${phase.id}`} key={phase.id} className={styles.phase}>
    <h2>Phase {phase.id.toUpperCase()}: {phase.title}</h2><p>{phase.summary}</p>
    <ol start={steps.find(step => step.phase === phase.id)!.number}>{steps.filter(step => step.phase === phase.id).map(step => {
      const objects = stepOccurrences.get(step.id)!;
      return <li key={step.id} id={`w02-step-${step.id}`} className={styles.entry}>
        <details><summary>Step {step.number}: {step.title}{step.alternative && <span> · Alternative branch</span>}</summary>
          <p>{step.description}</p><p><strong>{step.kind === 'logical' ? 'Logical processing' : step.kind === 'request' ? 'Request direction' : 'Return direction'}:</strong> <code>{step.from}</code> → <code>{step.to}</code>.</p>
          <p><strong>Producer:</strong> {step.producer}<br /><strong>Consumer:</strong> {step.consumer}</p>
          <dl>
            <dt>Input</dt><dd>{objects.input.map(item => <InlineDataView key={item.id} occurrence={item} />)}</dd>
            <dt>Output</dt><dd>{objects.output.map(item => <InlineDataView key={item.id} occurrence={item} />)}</dd>
            {step.before === step.after ? <>
              <dt>State (unchanged)</dt><dd><InlineDataView occurrence={objects.before} /><p>{step.state}</p></dd>
            </> : <>
              <dt>State before</dt><dd><InlineDataView occurrence={objects.before} /></dd>
              <dt>State after</dt><dd><InlineDataView occurrence={objects.after} /><p>{step.state}</p></dd>
            </>}
          </dl>
          {objects.context && <div><p><strong>Scenario context</strong></p><InlineDataView occurrence={objects.context} /></div>}
          <p>Reviewed source: {step.sources.map((id, i) => <React.Fragment key={id}>{i > 0 && ' · '}<a href={authSource(sources[id])}>{sources[id].split('/').pop()}</a></React.Fragment>)}</p>
          <a href={`#w02-step-${step.id}`}>Permalink to step {step.number}</a>
        </details>
      </li>;
    })}</ol>
  </section>)}</>;
}

/** Isolated image-relative overlay; no Architecture viewer state, live auth or credentials are used. */
export default function GoogleReturnWalkthrough(): React.JSX.Element {
  const image = useBaseUrl('/generated/diagram/system-overview.drawio.svg');
  // No guessed step 1 on a fragment load: deterministic SSR has no selection, while all narrative/data already exist.
  const [selected, setSelected] = useState<string | null>(null);
  const [overview, setOverview] = useState(false), [zoom, setZoom] = useState(1), [pan, setPan] = useState({x: 0, y: 0});
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{pointer: number; x: number; y: number; panX: number; panY: number} | null>(null);
  const revealFrame = useRef<number | null>(null), restoredHash = useRef<string | null>(null);
  const step = steps.find(item => item.id === selected);
  const bounds = overview ? full : focused;
  const line = useMemo(() => step ? interaction(step) : undefined, [step]);
  const phase = step?.phase ?? 'a';
  const reset = () => {setZoom(1); setPan({x: 0, y: 0});};
  /** Cancels an obsolete object jump when navigation changes or this walkthrough unmounts. */
  const cancelReveal = () => {
    if (revealFrame.current !== null) window.cancelAnimationFrame(revealFrame.current);
    revealFrame.current = null;
  };
  /** Opens known ancestors before one header-offset scroll; history restoration never moves keyboard focus. */
  const revealObject = (target: InlineOccurrence, keyboard = false) => {
    cancelReveal();
    revealFrame.current = window.requestAnimationFrame(() => {
      revealFrame.current = null;
      if (objectFragments.get(fragmentId(window.location.hash))?.id !== target.id) return;
      const outer = document.getElementById(`w02-step-${target.stepId}`)?.querySelector('details');
      const object = document.getElementById(target.id);
      if (!(outer instanceof HTMLDetailsElement) || !(object instanceof HTMLDetailsElement)) return;
      outer.open = true; object.open = true;
      const summary = object.firstElementChild;
      if (keyboard && summary instanceof HTMLElement) summary.focus({preventScroll: true});
      object.scrollIntoView({block: 'start', behavior: 'instant'});
    });
  };
  useEffect(() => {
    const restore = () => {
      if (restoredHash.current === window.location.hash) return;
      restoredHash.current = window.location.hash;
      cancelReveal();
      const hash = fragmentId(window.location.hash), object = objectFragments.get(hash);
      if (object) {setSelected(object.stepId); revealObject(object); return;}
      const target = steps.find(item => `w02-step-${item.id}` === hash)
        ?? (hash.startsWith('w02-phase-') ? steps.find(item => `w02-phase-${item.phase}` === hash) : undefined);
      setSelected(previous => target?.id ?? (hash ? previous ?? steps[0].id : steps[0].id));
    };
    restore(); window.addEventListener('hashchange', restore); window.addEventListener('popstate', restore);
    return () => {window.removeEventListener('hashchange', restore); window.removeEventListener('popstate', restore); cancelReveal(); restoredHash.current = null;};
  }, []);
  /** Explicit links also reveal an unchanged hash after a reader has manually collapsed its target. */
  const openObject: ObjectNavigation = (target, keyboard) => {
    setSelected(target.stepId);
    const hash = `#${target.id}`;
    if (window.location.hash !== hash) window.history.pushState(window.history.state, '', hash);
    restoredHash.current = hash;
    revealObject(target, keyboard);
  };
  const choose = (id: string) => {
    cancelReveal(); restoredHash.current = `#w02-step-${id}`;
    setSelected(id);
    if (window.location.hash !== `#w02-step-${id}`) window.history.pushState(window.history.state, '', `#w02-step-${id}`);
  };
  const plainSelection = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); choose(id);
  };
  const point = (event: React.PointerEvent<SVGSVGElement>) => {
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return {x: 0, y: 0};
    const p = event.currentTarget.createSVGPoint(); p.x = event.clientX; p.y = event.clientY;
    return p.matrixTransform(matrix.inverse());
  };
  const endDrag = (event: React.PointerEvent<SVGSVGElement>) => {
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  return <figure className={styles.walkthrough}>
    <div className={styles.controls} data-pagefind-ignore>
      <div className={styles.phases} aria-label="Independent timelines">
        <button type="button" aria-pressed={phases.find(p => p.id === phase)?.branch === 'login'} onClick={() => choose(steps[0].id)}>Signed-out Google login</button>
        <button type="button" aria-pressed={phases.find(p => p.id === phase)?.branch === 'linking'} onClick={() => choose(steps.find(s => s.phase === 'd')!.id)}>Independent native-account linking</button>
      </div>
      <div className={styles.phases} aria-label="Walkthrough phases">{phases.map(item =>
        <button key={item.id} type="button" aria-pressed={phase === item.id} onClick={() => choose(steps.find(s => s.phase === item.id)!.id)}>
          {item.id.toUpperCase()} · {item.title}</button>)}</div>
      <div className={styles.toolbar}>
        <button type="button" aria-label="Previous interaction" title="Previous interaction" disabled={!step || step.number === 1}
          onClick={() => step && choose(steps[step.number - 2].id)}><ArrowLeft size={18} aria-hidden="true" /></button>
        <output aria-label="Step position">{step ? `${step.number} / ${steps.length}` : `Select / ${steps.length}`}</output>
        <button type="button" aria-label="Next interaction" title="Next interaction" disabled={!step || step.number === steps.length}
          onClick={() => step && choose(steps[step.number].id)}><ArrowRight size={18} aria-hidden="true" /></button>
        <button type="button" onClick={() => {setOverview(value => !value); reset();}} aria-pressed={overview}>
          {overview ? 'Authentication path' : 'Full overview'}</button>
        <button type="button" onClick={reset} title="Fit the current view" aria-label="Fit the current view"><Maximize size={17} aria-hidden="true" /> Fit</button>
        <button type="button" aria-label="Zoom out" title="Zoom out" disabled={zoom <= 1} onClick={() => {setZoom(z => Math.max(1, z - .5)); setPan({x: 0, y: 0});}}><ZoomOut size={17} aria-hidden="true" /></button>
        <button type="button" aria-label="Zoom in" title="Zoom in" disabled={zoom >= 3} onClick={() => {setZoom(z => Math.min(3, z + .5)); setPan({x: 0, y: 0});}}><ZoomIn size={17} aria-hidden="true" /></button>
      </div>
      <label className={styles.select}>Numbered interaction
        <select value={selected ?? ''} onChange={event => choose(event.target.value)}>
          <option value="" disabled>Select an interaction</option>{phases.map(item => <optgroup key={item.id} label={`Phase ${item.id.toUpperCase()}: ${item.title}`}>
            {steps.filter(s => s.phase === item.id).map(s => <option key={s.id} value={s.id}>{s.number}. {s.title}</option>)}
          </optgroup>)}
        </select>
      </label>
    </div>
    <svg ref={svg} viewBox={`${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`} className={styles.diagram}
      role="img" aria-label={step ? `Interaction ${step.number}: ${step.title}. ${step.from} to ${step.to}, ${step.kind}.` : 'Canonical System Overview with an isolated Google-return overlay. Full numbered narrative follows.'}
      style={{touchAction: zoom > 1 ? 'none' : 'pan-y'}}
      onPointerDown={event => {if (zoom <= 1 || event.button !== 0) return; const p = point(event);
        drag.current = {pointer: event.pointerId, x: p.x, y: p.y, panX: pan.x, panY: pan.y}; event.currentTarget.setPointerCapture(event.pointerId);}}
      onPointerMove={event => {const start = drag.current; if (!start || start.pointer !== event.pointerId) return;
        const p = point(event), maxX = bounds.width * (zoom - 1) / 2, maxY = bounds.height * (zoom - 1) / 2;
        setPan({x: Math.max(-maxX, Math.min(maxX, start.panX + p.x - start.x)), y: Math.max(-maxY, Math.min(maxY, start.panY + p.y - start.y))});}}
      onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={() => {drag.current = null;}}>
      <defs><marker id="w02-direction" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#164fc3" /></marker></defs>
      <g transform={`translate(${bounds.x + bounds.width / 2 + pan.x} ${bounds.y + bounds.height / 2 + pan.y}) scale(${zoom}) translate(${-bounds.x - bounds.width / 2} ${-bounds.y - bounds.height / 2})`}>
        <image href={image} x="0" y="0" width={geometry.width} height={geometry.height} />
        {step && line && <g aria-hidden="true">
          {Array.from(new Set([step.from, step.to])).filter(id => id in geometry.nodes).map(id => {const [x,y,w,h] = geometry.nodes[id as keyof typeof geometry.nodes]; return <rect key={id} x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="9" fill="none" stroke="#164fc3" strokeWidth="4" />;})}
          {line.path && <><path d={line.path} stroke="#fff" strokeWidth="12" fill="none" /><path d={line.path} stroke="#164fc3" strokeWidth="5" fill="none" markerEnd="url(#w02-direction)" /></>}
          {line.badge && <><circle cx={line.badge.x} cy={line.badge.y} r="22" fill="#fff" stroke="#164fc3" strokeWidth="3" />
          <text x={line.badge.x} y={line.badge.y + 1} fill="#12346d" textAnchor="middle" dominantBaseline="middle" fontSize="22" fontWeight="700">{step.number}</text></>}
        </g>}
      </g>
    </svg>
    <figcaption>Unchanged canonical AWS image. Only canonical participants are ringed here. External services use the separate numbered lane below; no invented Google/JWKS/Secrets node or Cognito self-arrow. Logical work has no network arrow. Zoom then drag; Fit restores context.</figcaption>
    {step && (!(step.from in geometry.nodes) || !(step.to in geometry.nodes)) && <div className={styles.external} aria-label="External boundary lane" data-pagefind-ignore>
      <p>External / page-local boundary · {step.number} · {step.kind}</p>
      <div><strong>{participantName(step.from)}</strong><span aria-label={step.kind === 'logical' ? 'logical boundary' : 'direction'}>{step.kind === 'logical' ? '·' : '→'}</span><strong>{participantName(step.to)}</strong></div>
      <p>{step.producer} → {step.consumer}. This lane is outside the frozen canonical geometry.</p>
    </div>}
    <div className={styles.inspector} data-pagefind-ignore>
      {step ? <><p className={styles.position}>Phase {phase.toUpperCase()} · {step.kind} · {step.from} → {step.to}</p>
        <h3>{step.number}. {step.title}</h3>{step.alternative && <p className={styles.branch}>Alternative decision branch, not a continuation of the chosen successful path.</p>}<p>{step.description}</p>
        <dl><dt>Producer → consumer</dt><dd>{step.producer} → {step.consumer}</dd>
          <dt>Complete input / request views</dt><dd><ViewLinks items={stepOccurrences.get(step.id)!.input} onNavigate={openObject} /></dd>
          <dt>Complete output / response views</dt><dd><ViewLinks items={stepOccurrences.get(step.id)!.output} onNavigate={openObject} /></dd>
          <dt>State before → after</dt><dd><ObjectLink target={stepOccurrences.get(step.id)!.before} onNavigate={openObject}>{step.before}</ObjectLink> → <ObjectLink target={stepOccurrences.get(step.id)!.after} onNavigate={openObject}>{step.after}</ObjectLink>. {step.state}</dd></dl>
        <p>{step.sources.map((id, i) => <React.Fragment key={id}>{i > 0 && ' · '}<a href={authSource(sources[id])}>{sources[id].split('/').pop()}</a></React.Fragment>)} · <a href={`#w02-step-${step.id}`}>Step permalink / full narrative</a></p>
      </> : <p>Select an interaction. The canonical image, complete numbered narrative and all data views below are already server-rendered.</p>}
    </div>
    <details className={styles.stepList} data-pagefind-ignore><summary>All numbered interactions</summary>{phases.map(item => <div key={item.id}><h3>{item.title}</h3>
      <ol start={steps.find(s => s.phase === item.id)!.number}>{steps.filter(s => s.phase === item.id).map(s => <li key={s.id}>
        <a href={`#w02-step-${s.id}`} aria-current={s.id === selected ? 'step' : undefined} aria-label={`Step ${s.number}: ${s.title}`} onClick={event => plainSelection(event, s.id)}>{s.title}</a>
      </li>)}</ol></div>)}</details>
    <p className={styles.announcement} role="status" aria-live="polite" aria-atomic="true">{step ? `Step ${step.number} of ${steps.length}: ${step.title}` : 'Choose a numbered interaction.'}</p>
    <noscript><p>JavaScript is disabled. The canonical image and all numbered steps and complete data objects below remain available through native disclosures and links. Interactive selection/zoom is optional.</p></noscript>
  </figure>;
}
