import React, {useCallback, useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {Download, Expand, Maximize, Move, RotateCcw, ZoomIn, ZoomOut} from 'lucide-react';
import {components, ComponentId, source} from '../data/components';
import geometry from '../data/diagram-geometry.json';
import ReviewDialog from './ReviewDialog';
import styles from './ArchitectureDiagram.module.css';

type ExitIntent = {kind: 'dismiss'} | {kind: 'navigate'; url: string; from: string; targetId: string};

/** Preserves the canonical image and adds bounded navigation plus an equivalent component list. */
export default function ArchitectureDiagram(): React.JSX.Element {
  const image = useBaseUrl('/generated/diagram/system-overview.drawio.svg');
  const native = useBaseUrl('/generated/diagram/system-overview.drawio');
  const png = useBaseUrl('/generated/diagram/system-overview.drawio.png');
  const [mode, setMode] = useState<'inline' | 'dialog' | 'native'>('inline');
  const [completionVersion, setCompletionVersion] = useState(0);
  const [selected, setSelected] = useState<ComponentId | null>(null);
  const expanded = mode !== 'inline';
  const [zoom, setZoom] = useState(1), [pan, setPan] = useState({x: 0, y: 0});
  const viewer = useRef<HTMLDivElement>(null), full = useRef<HTMLDivElement>(null), expandTrigger = useRef<HTMLButtonElement>(null);
  const drawing = useRef<HTMLDivElement>(null);
  const dragging = useRef<{x: number; y: number; startX: number; startY: number} | null>(null);
  const modeRef = useRef(mode), alive = useRef(true), entering = useRef(false);
  const ownedFullscreen = useRef<HTMLElement | null>(null), nativeExit = useRef<Promise<void> | null>(null);
  const sequence = useRef(0), frame = useRef<number | null>(null);
  const pending = useRef<{version: number; intent: ExitIntent} | null>(null);
  const clearTargetFocus = useRef<(() => void) | null>(null);
  const reset = useCallback(() => {setZoom(1); setPan({x: 0, y: 0});}, []);
  const cancelCompletion = useCallback(() => {
    ++sequence.current;
    if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    frame.current = null;
    pending.current = null;
    clearTargetFocus.current?.();
    clearTargetFocus.current = null;
  }, []);
  /** Exit events and promises converge here; only the committed inline layout completes focus/navigation. */
  const finishExit = useCallback(() => {
    if (!alive.current) return;
    if (document.fullscreenElement && document.fullscreenElement !== ownedFullscreen.current) {
      cancelCompletion(); ownedFullscreen.current = null; entering.current = false;
      modeRef.current = 'inline'; setMode('inline'); reset();
      return;
    }
    pending.current ??= {version: ++sequence.current, intent: {kind: 'dismiss'}};
    ownedFullscreen.current = null;
    entering.current = false;
    modeRef.current = 'inline';
    setMode('inline');
    reset();
    setCompletionVersion(pending.current.version);
  }, [cancelCompletion, reset]);
  const leave = useCallback(async (intent: ExitIntent) => {
    if (modeRef.current === 'inline') return;
    cancelCompletion();
    const action = {version: sequence.current, intent};
    pending.current = action;
    const owner = ownedFullscreen.current;
    if (owner && document.fullscreenElement === owner) {
      try {
        nativeExit.current ??= document.exitFullscreen().finally(() => {nativeExit.current = null;});
        await nativeExit.current;
      } catch {
        // A failed exit leaves the viewer expanded and does not navigate or restore focus.
        if (pending.current === action) pending.current = null;
        return;
      }
      if (alive.current && pending.current === action && ownedFullscreen.current === owner && document.fullscreenElement !== owner) finishExit();
    } else finishExit();
  }, [cancelCompletion, finishExit]);
  const close = useCallback(() => {void leave({kind: 'dismiss'});}, [leave]);
  const allowDialogRestore = useCallback(() => pending.current === null, []);
  const item = components.find(component => component.id === selected);
  const resize = (value: number) => {setZoom(Math.max(1, Math.min(4, value))); setPan({x: 0, y: 0});};
  const boundedPan = (x: number, y: number) => {
    const viewport = viewer.current, canvas = drawing.current;
    if (!viewport || !canvas) return {x: 0, y: 0};
    const maxX = Math.max(0, (canvas.clientWidth * zoom - viewport.clientWidth) / 2);
    const maxY = Math.max(0, (canvas.clientHeight * zoom - viewport.clientHeight) / 2);
    return {x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y))};
  };
  const choose = (id: ComponentId) => setSelected(id);
  useEffect(() => {
    alive.current = true;
    const changed = () => {
      const owner = ownedFullscreen.current;
      if (!owner) return; // Another viewer's fullscreen lifecycle cannot restore our opener.
      if (document.fullscreenElement === owner) {modeRef.current = 'native'; setMode('native'); return;}
      if (modeRef.current !== 'native') return; // A pending enter request has not established ownership yet.
      if (document.fullscreenElement) {
        // Replaced by unrelated fullscreen content: relinquish ownership without stealing its focus.
        cancelCompletion(); ownedFullscreen.current = null; entering.current = false;
        modeRef.current = 'inline'; setMode('inline'); reset();
      } else finishExit();
    };
    document.addEventListener('fullscreenchange', changed);
    return () => {
      alive.current = false;
      document.removeEventListener('fullscreenchange', changed);
      cancelCompletion();
      ownedFullscreen.current = null;
    };
  }, [cancelCompletion, finishExit, reset]);
  useEffect(() => {
    if (mode !== 'inline' || !pending.current) return;
    const action = pending.current;
    // A frame after the inline commit also follows the portal's scroll/inert cleanup.
    frame.current = window.requestAnimationFrame(() => {
      frame.current = null;
      if (!alive.current || pending.current !== action || action.version !== sequence.current || modeRef.current !== 'inline') return;
      pending.current = null;
      if (action.intent.kind === 'dismiss') {expandTrigger.current?.focus(); return;}
      const intent = action.intent;
      if (window.location.href !== intent.from && window.location.href !== intent.url) return;
      const target = document.getElementById(intent.targetId);
      if (!target) return;
      // Native same-document hash navigation preserves history/hashchange semantics, without a reload.
      if (window.location.href !== intent.url) window.location.hash = new URL(intent.url).hash;
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
        const clear = () => {
          target.removeEventListener('blur', clear);
          target.removeAttribute('tabindex');
          if (clearTargetFocus.current === clear) clearTargetFocus.current = null;
        };
        clearTargetFocus.current = clear;
        target.addEventListener('blur', clear, {once: true});
      }
      target.focus({preventScroll: true});
      target.scrollIntoView({block: 'start', behavior: 'instant'});
    });
    return () => {if (frame.current !== null) window.cancelAnimationFrame(frame.current); frame.current = null;};
  }, [mode, completionVersion]);
  const expand = async () => {
    if (entering.current || modeRef.current !== 'inline') return;
    cancelCompletion();
    const version = sequence.current, owner = full.current;
    entering.current = true;
    if (owner?.requestFullscreen && document.fullscreenEnabled) {
      ownedFullscreen.current = owner;
      try {
        await owner.requestFullscreen();
        if (alive.current && version === sequence.current && ownedFullscreen.current === owner && document.fullscreenElement === owner) {
          modeRef.current = 'native'; setMode('native');
        }
        entering.current = false;
        return;
      } catch {if (ownedFullscreen.current === owner) ownedFullscreen.current = null;}
    }
    entering.current = false;
    if (alive.current && version === sequence.current) {modeRef.current = 'dialog'; setMode('dialog');}
  };
  const article = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      || (event.currentTarget.target && event.currentTarget.target !== '_self')) return;
    if (modeRef.current === 'inline') {cancelCompletion(); return;} // Inline links keep their native navigation.
    const url = new URL(event.currentTarget.href);
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search) return;
    const targetId = decodeURIComponent(url.hash.slice(1));
    if (!targetId || !document.getElementById(targetId)) return;
    event.preventDefault();
    void leave({kind: 'navigate', url: url.href, from: window.location.href, targetId});
  };
  const controls = <div className={styles.toolbar} aria-label="Diagram controls">
    <button type="button" title="Fit diagram" aria-label="Fit diagram" onClick={reset}><Maximize size={17} /><span>Fit</span></button>
    <button type="button" title="Zoom out" aria-label="Zoom out" disabled={zoom === 1} onClick={() => resize(zoom - .5)}><ZoomOut size={17} /></button>
    <output aria-live="polite" aria-label="Diagram zoom">{Math.round(zoom * 100)}%</output>
    <button type="button" title="Zoom in" aria-label="Zoom in" disabled={zoom === 4} onClick={() => resize(zoom + .5)}><ZoomIn size={17} /></button>
    <button type="button" title="Reset view" aria-label="Reset view" onClick={reset}><RotateCcw size={17} /></button>
    <button type="button" ref={expandTrigger} title={expanded ? 'Exit expanded view' : 'Expand diagram'} aria-label={expanded ? 'Exit expanded view' : 'Expand diagram'} onClick={() => {
      if (expanded) close(); else void expand();
    }}><Expand size={17} /><span>{expanded ? 'Exit' : 'Expand'}</span></button>
  </div>;
  const content = <>
    {controls}
    <div className={styles.viewport} ref={viewer} tabIndex={0} role="region" aria-label="System diagram. Zoom to pan with arrow keys or drag; use component list below for selection."
      onKeyDown={event => {
        if (event.target !== event.currentTarget || zoom === 1) return;
        const delta = {ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40]}[event.key];
        if (delta) {event.preventDefault(); setPan(old => boundedPan(old.x + delta[0], old.y + delta[1]));}
      }}
      onPointerDown={event => {
        if (zoom === 1 || (event.target as HTMLElement).closest('button')) return;
        dragging.current = {x: event.clientX, y: event.clientY, startX: pan.x, startY: pan.y};
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event => {
        if (!dragging.current) return;
        const start = dragging.current;
        setPan(boundedPan(start.startX + event.clientX - start.x, start.startY + event.clientY - start.y));
      }} onPointerUp={() => {dragging.current = null;}} onPointerCancel={() => {dragging.current = null;}}>
      <div ref={drawing} className={styles.canvas} style={{transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, touchAction: zoom > 1 ? 'none' : 'auto'}}>
        <img src={image} width={geometry.width} height={geometry.height} draggable={false}
          alt="SOC Bot system overview: browser through CloudFront and BFF admission to a Bedrock orchestrator, private query and playbook tools, durable conversations, and a separate prepared-evidence pipeline. The following article explains each path." />
        <div className={styles.hotspots}>{components.map(component => {
          const [x, y, width, height] = geometry.nodes[component.id];
          return <button key={component.id} type="button" aria-label={`Inspect ${component.name}`} aria-pressed={selected === component.id} title={component.name}
            style={{left: `${100 * x / geometry.width}%`, top: `${100 * y / geometry.height}%`, width: `${100 * width / geometry.width}%`, height: `${100 * height / geometry.height}%`}}
            onClick={() => choose(component.id)} />;
        })}</div>
      </div>
    </div>
    <p className={styles.hint}><Move size={14} aria-hidden="true" /> Zoom then drag or use arrow keys. Select a node or use the list below.</p>
    <div className={styles.details}>
      <div className={styles.list}><label htmlFor={expanded ? 'expanded-component' : 'diagram-component'}>Explore components</label>
        <select id={expanded ? 'expanded-component' : 'diagram-component'} value={selected ?? ''} onChange={event => choose(event.target.value as ComponentId)}>
          <option value="" disabled>Choose a component…</option>
          {(['Delivery and identity', 'Investigation and memory', 'Evidence preparation', 'Local evaluation'] as const).map(group => <optgroup key={group} label={group}>{components.filter(component => component.group === group).map(component => <option key={component.id} value={component.id}>{component.name}</option>)}</optgroup>)}
        </select>
        <details><summary>Browse the grouped component list</summary>{(['Delivery and identity', 'Investigation and memory', 'Evidence preparation', 'Local evaluation'] as const).map(group => <div key={group}><h4>{group}</h4><ul>{components.filter(component => component.group === group).map(component => <li key={component.id}><button type="button" onClick={() => choose(component.id)} aria-pressed={selected === component.id}>{component.name}</button></li>)}</ul></div>)}</details>
      </div>
      <section className={styles.inspector} aria-live="polite" aria-label="Component inspector">
        {item ? <><p className={styles.kicker}>{item.group}</p><h3>{item.name}</h3><p>{item.responsibility}</p><dl><dt>Owned data / interface</dt><dd>{item.data}</dd><dt>Important boundary</dt><dd>{item.boundary}</dd></dl>
          <nav aria-label="Component reading links"><a href={`#${item.section}`} onClick={article}>Article section</a><a href={source(item.path)}>Reviewed source ↗</a><a href={source(item.guide)}>Repository guide ↗</a></nav>
        </> : <><p className={styles.kicker}>Component inspector</p><h3>Follow one responsibility at a time</h3><p>Select any of the 22 AWS nodes, either actor, or the separate evaluation band. The image remains the canonical approved diagram.</p></>}
      </section>
    </div>
  </>;
  return <figure className={styles.figure}>
    <div ref={full} className={styles.viewer} data-pagefind-ignore>
      {mode === 'dialog' ? <ReviewDialog title="System architecture" wide onClose={close} restoreFocus={allowDialogRestore}>{content}</ReviewDialog> : content}
    </div>
    <figcaption>Blue: service interaction (responses implicit). Green: evidence preparation/storage. Dashed gray: metadata/governance. Groups are logical, not VPCs or stack boundaries.</figcaption>
    <p className={styles.downloads} data-pagefind-ignore><Download size={16} aria-hidden="true" /><a href={native} download>Editable draw.io</a><a href={image} download>SVG</a><a href={png} download>PNG</a></p>
    <noscript><p>Interactive controls require JavaScript. The approved image and explanatory article remain available; open or download the SVG for a larger view.</p></noscript>
  </figure>;
}
