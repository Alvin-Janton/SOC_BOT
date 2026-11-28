import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {X} from 'lucide-react';
import styles from './ReviewDialog.module.css';

/** A local modal with trapped keyboard focus, Escape dismissal and trigger-focus restoration. */
export default function ReviewDialog({title, onClose, children, wide = false, restoreFocus}: {
  title: string; onClose: () => void; children: React.ReactNode; wide?: boolean;
  /** Allows a caller coordinating navigation/replaced openers to own the final focus destination. */
  restoreFocus?: () => boolean;
}): React.JSX.Element | null {
  const panel = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  // Capture before portal children (including Search's autoFocus input) mount.
  const [opener] = useState(() => typeof document !== 'undefined' && document.activeElement instanceof HTMLElement ? document.activeElement : null);
  const actions = useRef({onClose, restoreFocus});
  actions.current = {onClose, restoreFocus};
  useEffect(() => {
    const root = panel.current, portal = backdrop.current;
    if (!root || !portal) return;
    const overflow = document.body.style.getPropertyValue('overflow');
    const priority = document.body.style.getPropertyPriority('overflow');
    document.body.style.setProperty('overflow', 'hidden');
    const background = new Map<HTMLElement, string | null>();
    const isolate = () => {
      for (const sibling of Array.from(document.body.children)) {
        // Never make the portal, or any ancestor containing it, inert.
        if (!(sibling instanceof HTMLElement) || sibling.contains(portal) || background.has(sibling)) continue;
        background.set(sibling, sibling.getAttribute('inert'));
        sibling.inert = true;
      }
    };
    isolate();
    const observer = new MutationObserver(isolate);
    observer.observe(document.body, {childList: true});
    const focusable = () => Array.from(root.querySelectorAll<HTMLElement>('button, a[href], input, select, textarea, summary, [tabindex], [contenteditable="true"]'))
      .filter(node => {
        if (node.tabIndex < 0 || node.matches(':disabled, input[type="hidden"]') || !node.getClientRects().length) return false;
        for (let ancestor: HTMLElement | null = node; ancestor; ancestor = ancestor.parentElement) {
          const style = getComputedStyle(ancestor);
          if (ancestor.hidden || ancestor.hasAttribute('inert') || style.display === 'none' || style.visibility === 'hidden' || style.visibility === 'collapse') return false;
          if (ancestor instanceof HTMLDetailsElement) {
            const summary = Array.from(ancestor.children).find(child => child.tagName === 'SUMMARY');
            if ((!ancestor.open && !summary?.contains(node)) || (node.tagName === 'SUMMARY' && node.parentElement === ancestor && summary !== node)) return false;
          }
          if (ancestor === root) break;
        }
        return true;
      }).sort((left, right) => (left.tabIndex > 0 ? left.tabIndex : Infinity) - (right.tabIndex > 0 ? right.tabIndex : Infinity));
    let lastInside: HTMLElement = root;
    const contain = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement && root.contains(event.target)) {lastInside = event.target; return;}
      const nodes = focusable();
      (nodes.includes(lastInside) ? lastInside : nodes[0] ?? root).focus({preventScroll: true});
    };
    const key = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.key === 'Escape') {event.preventDefault(); actions.current.onClose();}
      if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
      const nodes = focusable(), first = nodes[0], last = nodes[nodes.length - 1];
      if (!first) {event.preventDefault(); root.focus();}
      else if (!nodes.includes(document.activeElement as HTMLElement)) {event.preventDefault(); (event.shiftKey ? last : first).focus();}
      else if (event.shiftKey && document.activeElement === first) {event.preventDefault(); last.focus();}
      else if (!event.shiftKey && document.activeElement === last) {event.preventDefault(); first.focus();}
    };
    document.addEventListener('focusin', contain, true);
    document.addEventListener('keydown', key);
    (focusable()[0] ?? root).focus();
    return () => {
      observer.disconnect();
      document.removeEventListener('keydown', key);
      document.removeEventListener('focusin', contain, true);
      for (const [element, inert] of background) {
        if (inert === null) element.removeAttribute('inert'); else element.setAttribute('inert', inert);
      }
      if (overflow) document.body.style.setProperty('overflow', overflow, priority); else document.body.style.removeProperty('overflow');
      if (actions.current.restoreFocus?.() !== false && opener?.isConnected) opener.focus();
    };
  }, [opener]);
  // The dialog is only mounted after a user interaction; SSR never reads document.
  if (typeof document === 'undefined') return null;
  return createPortal(<div ref={backdrop} className={styles.backdrop} onClick={event => {if (event.target === event.currentTarget) onClose();}}>
    <div className={`${styles.panel} ${wide ? styles.wide : ''}`} ref={panel} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
      <header><h2>{title}</h2><button type="button" onClick={onClose} aria-label={`Close ${title}`} title="Close (Escape)"><X size={20} /></button></header>
      {children}
    </div>
  </div>, document.body);
}
