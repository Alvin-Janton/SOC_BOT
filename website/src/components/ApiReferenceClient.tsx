import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ApiReferenceReact} from '@scalar/api-reference-react';
import {useColorMode} from '@docusaurus/theme-common';
import {document as specification, HttpExamples, JsonValue, requestedTarget, revealTarget, targetDefinitions, StaticReference} from './ApiReference';
import styles from './ApiReference.module.css';

// Use Docusaurus's existing css-loader as a string, bypassing global style injection.
// The vendor stylesheet lives inside this instance's native CSS scope and leaves with it.
const vendorCss = require('!!css-loader?{"esModule":false}!@scalar/api-reference-react/style.css').toString() as string;
/** Rejects every renderer transport attempt before calling any browser network primitive. */
export async function rejectDocumentationRequest(): Promise<Response> {
  throw new Error('Requests are disabled in this local documentation reference.');
}
/** Embeds the pinned reference with no requests, no saved preferences and adapter-owned operation history. */
export default function ApiReferenceClient({onReady}: {onReady: () => void}): React.JSX.Element {
  const {colorMode} = useColorMode();
  const active = useRef(true);
  const root = useRef<HTMLDivElement>(null);
  const [compatibility, setCompatibility] = useState<string>();
  const ready = useRef(onReady); ready.current = onReady;
  const presentation = useMemo(() => ({...specification, paths: Object.fromEntries(Object.entries(specification.paths).filter(([path]) => path !== '/api/auth/login'))}), []);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [title] = useState(() => window.document.title);
  const [hostClasses] = useState(() => ['light-mode', 'dark-mode'].map(name => [name, window.document.body.classList.contains(name)] as const));
  const configuration = useMemo<React.ComponentProps<typeof ApiReferenceReact>['configuration']>(() => ({
    content: presentation, slug: 'h01', title: 'Authentication and sessions — local review',
    layout: 'modern', showSidebar: false, hideSearch: true, hideClientButton: true, hideTestRequestButton: true,
    persistAuth: false, persistSelectedClient: false, telemetry: false, withDefaultFonts: false,
    authentication: {allowedSecuritySchemes: [], createAnySecurityScheme: false},
    showDeveloperTools: 'never', isEditable: false,
    agent: {disabled: true, hideAddApi: true}, mcp: {disabled: true},
    plugins: [], pluginUrls: [], proxyUrl: '', documentDownloadType: 'none',
    externalUrls: {dashboardUrl: 'https://scalar-disabled.invalid', registryUrl: 'https://scalar-disabled.invalid',
      proxyUrl: 'https://scalar-disabled.invalid', apiBaseUrl: 'https://scalar-disabled.invalid'},
    customFetch: rejectDocumentationRequest, urlRouting: false, pathRouting: {basePath: '#h01'},
    darkMode: colorMode === 'dark', forceDarkModeState: colorMode, hideDarkModeToggle: true,
    generateTagSlug: () => 'sessions', generateOperationSlug: ({operationId}) => operationId ?? '',
    setPageTitle: () => title, defaultOpenAllTags: true, expandAllSchemaProperties: true,
    onLoaded: () => {if (active.current) setLoaded(true);},
  }), [colorMode, title, presentation]);

  useEffect(() => {
    // The pinned renderer applies only these body theme classes even with its toggle hidden.
    // Restore their original presence after its Vue child has been destroyed; no preference writes.
    active.current = true;
    const body = window.document.body;
    return () => {active.current = false; queueMicrotask(() => {for (const [name, present] of hostClasses) body.classList.toggle(name, present);});};
  }, [hostClasses]);
  useEffect(() => {
    if (loaded) return;
    const timer = window.setTimeout(() => setFailed(true), 20000);
    return () => window.clearTimeout(timer);
  }, [loaded]);
  useEffect(() => {
    if (!loaded) return;
    const frame = window.requestAnimationFrame(() => {if (active.current) ready.current();});
    return () => window.cancelAnimationFrame(frame);
  }, [loaded]);
  useEffect(() => {
    if (!loaded) return;
    // Some vendor properties are mounted only after expansion. Preserve their exact local
    // destinations without enabling its router or guessing selectors from a fragment.
    const sync = (): void => {
      const id = requestedTarget();
      const existing = id ? window.document.getElementById(id) : null;
      setCompatibility(id && targetDefinitions.has(id) && (!existing || existing.dataset.referenceCompatibility) ? id : undefined);
    };
    sync();
    const observer = new MutationObserver(sync);
    if (root.current) observer.observe(root.current, {childList: true, subtree: true});
    window.addEventListener('hashchange', sync); window.addEventListener('popstate', sync);
    return () => {observer.disconnect(); window.removeEventListener('hashchange', sync); window.removeEventListener('popstate', sync);};
  }, [loaded]);
  useEffect(() => {
    if (!compatibility) return;
    const frame = window.requestAnimationFrame(() => {if (active.current) revealTarget(root.current);});
    return () => window.cancelAnimationFrame(frame);
  }, [compatibility]);
  if (failed) return <StaticReference message="The local visual renderer did not become ready. Complete static contracts remain available; no request or retry was made."/>;
  return <div ref={root}>
    {!loaded && <p role="status">Opening the local operation explorer. Complete HTTP examples remain below; Read static contract provides every schema and response.</p>}
    <p className={styles.notice}>Read-only reference. No credentials, requests, cloud import or execution controls. Copy samples are fictional cURL observations, not browser fetch instructions. The host is non-routable.</p>
    <div className={`h01-scalar-scope ${colorMode === 'dark' ? 'dark-mode' : 'light-mode'}`} data-pagefind-ignore>
      <style>{`@scope (.h01-scalar-scope) { ${vendorCss} @layer scalar-theme { :scope .response-card, :scope .response-card-footer { max-height: none !important; height: auto !important; flex-shrink: 0 !important; overflow-y: visible !important; } } :scope { --scalar-font: var(--ifm-font-family-base); --scalar-font-code: var(--ifm-font-family-monospace); --scalar-background-1: var(--ifm-background-color); --scalar-background-2: var(--ifm-background-surface-color); --scalar-color-1: var(--ifm-font-color-base); --scalar-color-accent: var(--ifm-color-primary); } }`}</style>
      <ApiReferenceReact configuration={configuration}/>
    </div>
    {compatibility && <details><summary>Linked field definition</summary><div id={compatibility} data-reference-compatibility="true" tabIndex={-1}>
      <p><code>{compatibility}</code> — exact canonical definition for this field link.</p><JsonValue value={targetDefinitions.get(compatibility)}/>
    </div></details>}
    <HttpExamples excludeLogin/>
  </div>;
}
