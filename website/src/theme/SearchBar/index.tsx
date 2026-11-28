import React, {useCallback, useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {Search} from 'lucide-react';
import ReviewDialog from '../../components/ReviewDialog';
import styles from './styles.module.css';

interface SearchResult {url: string; meta: {title?: string}; excerpt: string}
interface Pagefind {search(query: string): Promise<{results: {data(): Promise<SearchResult>}[]}>; options(options: {baseUrl: string}): Promise<void>}
declare global {interface Window {socBotPagefind?: Pagefind}}
/** Local-only post-build search; no stale index is loaded by the development server. */
export default function SearchBar(): React.JSX.Element {
  const base = useBaseUrl('/'), bundle = useBaseUrl('/search-loader.js');
  const [open, setOpen] = useState(false), [query, setQuery] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'unavailable'>('idle');
  const [results, setResults] = useState<SearchResult[]>([]);
  const engine = useRef<Promise<Pagefind> | null>(null), sequence = useRef(0);
  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    if (!open) return;
    const id = ++sequence.current;
    if (process.env.NODE_ENV !== 'production') {setState('unavailable'); return;}
    if (!query.trim()) {setResults([]); setState('idle'); return;}
    setState('loading');
    const timer = window.setTimeout(async () => {
      try {
        engine.current ??= new Promise<Pagefind>((resolve, reject) => {
          const script = document.createElement('script');
          script.type = 'module'; script.src = bundle;
          script.onload = () => {if (window.socBotPagefind) resolve(window.socBotPagefind); else reject(new Error('Index unavailable'));};
          script.onerror = () => reject(new Error('Index unavailable'));
          document.head.appendChild(script);
        }).then(async module => {await module.options({baseUrl: base}); return module;});
        const pagefind = await engine.current;
        const response = await pagefind.search(query.trim().slice(0, 200));
        const found = await Promise.all(response.results.slice(0, 8).map(result => result.data()));
        if (sequence.current === id) {setResults(found); setState('ready');}
      } catch {if (sequence.current === id) setState('unavailable');}
    }, 180);
    return () => {window.clearTimeout(timer); ++sequence.current;};
  }, [open, query, base, bundle]);
  // Pagefind's generated highlight markup is reduced to plain text; never inject result HTML.
  const excerpt = (value: string) => value.replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  return <>
    <button type="button" className={styles.trigger} onClick={() => setOpen(true)} aria-label="Search documentation" title="Search documentation"><Search size={17} /><span>Search docs</span></button>
    {open && <ReviewDialog title="Search documentation" onClose={close}>
      <label className={styles.label} htmlFor="documentation-search">Search the locally built articles</label>
      <input id="documentation-search" className={styles.input} type="search" maxLength={200} value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Lake Formation or retry" autoFocus />
      <p role="status" aria-live="polite" className={styles.status}>
        {state === 'unavailable' ? 'Search index unavailable. Run the production build, then serve it for indexed review. Source hot reload does not include search.'
          : state === 'loading' ? 'Searching local index…' : state === 'idle' ? 'Search covers the locally built articles. Planned sections are not indexed.'
          : results.length ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'No matching documentation. Try another term.'}
      </p>
      <ul className={styles.results}>{state === 'ready' && results.map(result => {
        // Keep navigation on this site's configured base, even if an index is stale or malformed.
        let href: string | undefined;
        try {const url = new URL(result.url, window.location.origin); if (url.origin === window.location.origin && url.pathname.startsWith(base)) href = url.pathname + url.hash;} catch { /* Ignore invalid index URLs. */ }
        return href ? <li key={href}><a href={href} onClick={close}>{result.meta.title ?? 'Documentation'}</a><p>{excerpt(result.excerpt)}</p></li> : null;
      })}</ul>
    </ReviewDialog>}
  </>;
}
