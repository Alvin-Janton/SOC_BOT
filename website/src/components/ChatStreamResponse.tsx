import React from 'react';
import {usePrismTheme} from '@docusaurus/theme-common';
import {Highlight} from 'prism-react-renderer';
import {CopyValue, LoginJson, ObservationDetails, type Scenario} from './OperationExamplePanels';
import styles from './LoginOperationReference.module.css';

/** Highlights exact NDJSON source, including its final LF, with JSON-only visual wrapping. */
function RawNdjson({value}: {value: string}): React.JSX.Element {
  const theme = usePrismTheme();
  return <div className={`${styles.highlighted} ${styles.jsonCode}`} data-pagefind-ignore>
    <Highlight theme={theme} code={value} language="json">{({tokens, style, getLineProps, getTokenProps}) =>
      <pre tabIndex={0} style={{...style, padding: '1.2rem'}}><code>{tokens.map((line, index) => <React.Fragment key={index}>
        <span {...getLineProps({line})}>{line.map((token, tokenIndex) => token.empty ? null : <span {...getTokenProps({token})} key={tokenIndex}/>)}</span>{index < tokens.length - 1 ? '\n' : null}
      </React.Fragment>)}</code></pre>}
    </Highlight>
  </div>;
}
/** Distinguishes wire NDJSON bytes, complete parsed records and ordinary pre-stream JSON rejections. */
export default function ChatStreamResponse({scenario, headingId = 'h04-response-heading'}: {scenario: Scenario; headingId?: string}): React.JSX.Element {
  const response = scenario.response;
  const raw = typeof response.body === 'string' && response.headers['Content-Type'] === 'application/x-ndjson; charset=utf-8' ? response.body : undefined;
  const records = raw === undefined ? [] : raw.split('\n').filter(line => line !== '').map(line => JSON.parse(line) as Record<string, unknown>);
  const terminal = records.at(-1)?.type;
  return <section className={styles.panel} aria-labelledby={headingId} data-pagefind-ignore>
    <div className={styles.panelHeading}><h3 id={headingId}>Response</h3><span><strong>{response.status}</strong> · {scenario.producer}</span></div>
    {raw === undefined ? <><div className={styles.detailLabel}><span>Ordinary JSON rejection before streaming</span><CopyValue value={JSON.stringify(response.body, null, 2)} label="Copy response body"/></div><LoginJson value={response.body}/></>
      : <><div className={styles.detailLabel}><span>Raw NDJSON wire body</span><CopyValue value={raw} label="Copy raw NDJSON"/></div>
        <p className={styles.formatNote}>{records.length} complete records · {raw.endsWith('\n') ? 'final LF present' : 'no final LF'} · {terminal === 'complete' || terminal === 'error' ? `terminal ${terminal}` : 'incomplete captured prefix: no terminal'}. Visual wrapping is not a record separator. This is not SSE or a JSON array.</p>
        <RawNdjson value={raw}/>
        <p className={styles.formatNote}><a download={`h04-${scenario.id.replace(/[^A-Za-z0-9_-]/g, '-').toLowerCase()}.ndjson`} href={`data:application/x-ndjson;charset=utf-8,${encodeURIComponent(raw)}`}>Download exact NDJSON body</a></p>
        <details><summary>Complete parsed records in wire order</summary><p>Inspection views only; this list is not the transmitted body.</p>
          {records.map((record, index) => <details key={index}><summary>Record {index + 1} · {String(record.type)}</summary>
            <CopyValue value={JSON.stringify(record, null, 2)} label={`Copy parsed record ${index + 1}`}/><LoginJson value={record}/>
          </details>)}
        </details>
        <p className={styles.formatNote}>In the full HTTP observation below, body is a JSON string containing these exact raw bytes after UTF-8 encoding. Its escaped representation is not a second wire format.</p>
      </>}
    <ObservationDetails observation={response} direction="response"/>
  </section>;
}
