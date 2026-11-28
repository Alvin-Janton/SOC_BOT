import React, {useEffect, useRef} from 'react';
import {createPortal} from 'react-dom';
import {X} from 'lucide-react';
import styles from './ReviewDialog.module.css';

/** A local modal with trapped keyboard focus, Escape dismissal and trigger-focus restoration. */
export default function ReviewDialog({title, onClose, children, wide = false}: {
  title: string; onClose: () => void; children: React.ReactNode; wide?: boolean;
}): React.JSX.Element | null {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusable = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input, select, [tabindex="0"]') ?? [])
      .filter(node => node.getClientRects().length > 0);
    (focusable()[0] ?? panel.current)?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {event.preventDefault(); onClose();}
      if (event.key !== 'Tab') return;
      const nodes = focusable(), first = nodes[0], last = nodes[nodes.length - 1];
      if (!first) {event.preventDefault(); panel.current?.focus();}
      else if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {event.preventDefault(); last.focus();}
      else if (!event.shiftKey && document.activeElement === last) {event.preventDefault(); first.focus();}
    };
    document.addEventListener('keydown', key);
    return () => {document.removeEventListener('keydown', key); document.body.style.overflow = overflow; if (previous?.isConnected) previous.focus();};
  }, [onClose]);
  // The dialog is only mounted after a user interaction; SSR never reads document.
  if (typeof document === 'undefined') return null;
  return createPortal(<div className={styles.backdrop} onClick={event => {if (event.target === event.currentTarget) onClose();}}>
    <div className={`${styles.panel} ${wide ? styles.wide : ''}`} ref={panel} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
      <header><h2>{title}</h2><button type="button" onClick={onClose} aria-label={`Close ${title}`} title="Close (Escape)"><X size={20} /></button></header>
      {children}
    </div>
  </div>, document.body);
}
