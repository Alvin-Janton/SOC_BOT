import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ApiReferenceReact} from '@scalar/api-reference-react';
import {useColorMode} from '@docusaurus/theme-common';
import {CopyText, document as specification, HttpExamples, operationAnchor, operations, StaticReference} from './ApiReference';
import styles from './ApiReference.module.css';

// Use Docusaurus's existing css-loader as a string, bypassing global style injection.
// The vendor stylesheet lives inside this instance's native CSS scope and leaves with it.
const vendorCss = require('!!css-loader?{"esModule":false}!@scalar/api-reference-react/style.css').toString() as string;
/** Rejects every renderer transport attempt before calling any browser network primitive. */
export async function rejectDocumentationRequest(): Promise<Response> {
  throw new Error('Requests are disabled in this local documentation reference.');
}
/** Maps only the three documented operation fragments; malformed/unknown fragments are inert. */
function requestedOperation(): string | undefined {
  try {
    const id = decodeURIComponent(window.location.hash.slice(1));
    return operations.some(item => operationAnchor(item.operation.operationId) === id) ? id : undefined;
  } catch {return undefined;}
}
/** Embeds the pinned reference with no requests, no saved preferences and adapter-owned operation history. */
export default function ApiReferenceClient(): React.JSX.Element {
  const {colorMode} = useColorMode();
  const root = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [title] = useState(() => window.document.title);
  const [hostClasses] = useState(() => ['light-mode', 'dark-mode'].map(name => [name, window.document.body.classList.contains(name)] as const));
  const configuration = useMemo<React.ComponentProps<typeof ApiReferenceReact>['configuration']>(() => ({
    content: specification, slug: 'h01', title: 'Authentication and sessions — local review',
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
    onLoaded: () => {setLoaded(true);},
  }), [colorMode, title]);

  useEffect(() => {
    // The pinned renderer applies only these body theme classes even with its toggle hidden.
    // Restore their original presence after its Vue child has been destroyed; no preference writes.
    const body = window.document.body;
    return () => {queueMicrotask(() => {for (const [name, present] of hostClasses) body.classList.toggle(name, present);});};
  }, [hostClasses]);
  useEffect(() => {
    if (loaded) return;
    const timer = window.setTimeout(() => setFailed(true), 20000);
    return () => window.clearTimeout(timer);
  }, [loaded]);
  useEffect(() => {
    if (!loaded) return;
    /** Reveals the exact renderer-owned operation without rewriting history or interpreting arbitrary selectors. */
    const reveal = (): void => {
      const id = requestedOperation();
      const target = id ? window.document.getElementById(id) : null;
      if (!target || !root.current?.contains(target)) return;
      target.tabIndex = -1;
      target.scrollIntoView({block: 'start'});
      target.focus({preventScroll: true});
    };
    const frame = window.requestAnimationFrame(reveal);
    window.addEventListener('hashchange', reveal);
    window.addEventListener('popstate', reveal);
    return () => {window.cancelAnimationFrame(frame); window.removeEventListener('hashchange', reveal); window.removeEventListener('popstate', reveal);};
  }, [loaded]);
  if (failed) return <StaticReference message="The local visual renderer did not become ready. Complete static contracts remain available; no request or retry was made."/>;
  return <div ref={root}>
    {!loaded && <p role="status">Opening the local operation explorer. Complete HTTP examples remain below; Read static contract provides every schema and response.</p>}
    <p className={styles.notice}>Read-only reference. No credentials, requests, cloud import or execution controls. Copy samples are fictional cURL observations, not browser fetch instructions. The host is non-routable.</p>
    <div className={`h01-scalar-scope ${colorMode === 'dark' ? 'dark-mode' : 'light-mode'}`} data-pagefind-ignore>
      <style>{`@scope (.h01-scalar-scope) { ${vendorCss} @layer scalar-theme { :scope .response-card, :scope .response-card-footer { max-height: none !important; height: auto !important; flex-shrink: 0 !important; overflow-y: visible !important; } } :scope { --scalar-font: var(--ifm-font-family-base); --scalar-font-code: var(--ifm-font-family-monospace); --scalar-background-1: var(--ifm-background-color); --scalar-background-2: var(--ifm-background-surface-color); --scalar-color-1: var(--ifm-font-color-base); --scalar-color-accent: var(--ifm-color-primary); } }`}</style>
      <ApiReferenceReact configuration={configuration}/>
    </div>
    <details data-pagefind-ignore><summary>Download or copy the exact partial fictional OpenAPI description</summary>
      <p>Version {specification.info.version}, pending local review. This local-only download is not publication approval.</p>
      <a download="soc-bot-frontend-partial-local-review.openapi.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(specification, null, 2))}`}>Download JSON</a>{' '}
      <CopyText text={JSON.stringify(specification, null, 2)} label="Copy OpenAPI JSON"/>
    </details>
    <HttpExamples/>
  </div>;
}
