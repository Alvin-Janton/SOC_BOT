import React from 'react';
import Link from '@docusaurus/Link';
import {moduleIndex, moduleReferences, sourceUrl, symbols} from '../data/reference';

const groups = ['Application and environment', 'Foundation and policies', 'Data', 'AI', 'Frontend', 'Shared runtime contracts', 'Tooling and configuration'] as const;
/** Groups existing registry owners without creating a second module inventory. */
function group(path: string): typeof groups[number] {
  if (path === 'infra/bin/soc-bot.ts' || path.endsWith('/shared/environment.ts')) return groups[0];
  if (path.includes('/cicd-foundation/')) return groups[1];
  if (path.includes('/stacks/data/')) return groups[2];
  if (path.includes('/stacks/ai/')) return groups[3];
  if (path.includes('/stacks/frontend/')) return groups[4];
  if (path.includes('/shared/')) return groups[5];
  return groups[6];
}
/** SSR-readable domain directory derived entirely from the canonical R00 registry. */
export default function InfrastructureReference(): React.JSX.Element {
  const modules = moduleIndex.filter(entry => entry.domain === 'Infrastructure');
  return <>{groups.map(label => <section key={label}>
    <h3>{label}</h3>
    <table><caption>{label} module directory</caption><thead><tr>
      <th scope="col">Defining source</th><th scope="col">Responsibility and selected definitions</th><th scope="col">Context</th>
    </tr></thead><tbody>{modules.filter(entry => group(entry.path) === label).map(entry => {
      const selected = symbols.filter(symbol => symbol.moduleId === entry.id);
      return <tr key={entry.id}><th scope="row"><a href={sourceUrl(entry.path)}><code>{entry.path}</code></a></th>
        <td>{entry.description}<br />{selected.length ? selected.map(symbol => <div key={symbol.id}><code>{symbol.qualifiedName}</code> ({symbol.kind})</div>) : (moduleReferences[entry.id] ? 'Authored module treatment; no new selected R00 symbol.' : 'No selected R00 symbol; detailed definitions remain planned.')}</td>
        <td>{entry.docs.map(doc => <div key={doc.href}><Link to={doc.href}>{doc.label}</Link></div>)}<small>{moduleReferences[entry.id] ? 'Selected authored reference; visual review pending.' : 'Detailed module page planned.'}</small></td></tr>;
    })}</tbody></table>
  </section>)}</>;
}
