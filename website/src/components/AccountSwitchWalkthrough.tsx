import React from 'react';
import {steps, views, sources, source} from '../data/account-switch';
import styles from './AccountSwitchWalkthrough.module.css';
const lanes = ['Tab One', 'Shared browser cookies', 'Tab Two', 'Fresh discovery / server comparison'];
/** Reads one inert source-derived two-tab timeline; links select no auth state and execute no simulation. */
export default function AccountSwitchWalkthrough(): React.JSX.Element {
  return <section className={styles.timeline} aria-label="Two-tab account lifetime timeline">
    <p>Numbered ticks link to the narrative below. Open its native disclosures manually; these links do not auto-open objects.</p>
    <ol>{steps.map(step => <li key={step.id}>
      <a href={`#w03-step-${step.id}`}><strong>{step.number}. {step.title}</strong></a>
      <dl>{step.lanes.map((text, index) => <div key={lanes[index]}><dt>{lanes[index]}</dt><dd>{text}</dd></div>)}</dl>
    </li>)}</ol>
  </section>;
}
/** Keeps every chosen full object server-rendered in its owning step, excluded from search. */
export function AccountSwitchNarrative(): React.JSX.Element {
  return <ol className={styles.narrative}>{steps.map(step => <li id={`w03-step-${step.id}`} key={step.id}>
    <details><summary>{step.number}. {step.title}</summary><p>{step.description}</p>
      <p><strong>Producer:</strong> {step.producer}<br/><strong>Consumer:</strong> {step.consumer}</p>
      {step.views.map((id, index) => {const view = views[id]; return <details key={id} id={`w03-object-${step.id}-${index + 1}-${id}`} data-pagefind-ignore className={styles.object}>
        <summary>{view.title}</summary><p>{view.boundary}</p><p>{view.format === 'json' ? 'Complete JSON value' : 'Complete display-only TypeScript; not executed'} · Documentation-owned fiction</p>
        <pre tabIndex={0} aria-label={`${view.title}: full ${view.format} value`}><code>{view.text}</code></pre>
      </details>;})}
      <p>Reviewed source: {step.sources.map((id, index) => <React.Fragment key={id}>{index > 0 && ' · '}<a href={source(sources[id])}>{sources[id].split('/').pop()}</a></React.Fragment>)}</p>
    </details>
  </li>)}</ol>;
}
