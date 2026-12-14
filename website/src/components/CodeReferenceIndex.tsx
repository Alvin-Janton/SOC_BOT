import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import {coverage, domains, entries, kinds, languages, moduleIndex, moduleReferences, review, sourceUrl, symbols,
  type Domain, type IndexEntry, type Language} from '../data/reference';
import styles from './CodeReferenceIndex.module.css';

export interface ReferenceFilters {
  readonly query: string;
  readonly domain: 'All' | Domain;
  readonly language: 'All' | Language;
  readonly kind: 'All' | IndexEntry['kind'];
}
export const initialReferenceFilters: ReferenceFilters = {query: '', domain: 'All', language: 'All', kind: 'Module'};

/** Combines bounded local text terms and exact metadata filters without navigation or source execution. */
export function filterReferenceEntries(rows: readonly IndexEntry[], filters: ReferenceFilters): readonly IndexEntry[] {
  const terms = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return rows.filter(entry => (filters.kind === 'All' || entry.kind === filters.kind)
    && (filters.domain === 'All' || entry.domain === filters.domain)
    && (filters.language === 'All' || entry.language === filters.language)
    && terms.every(term => `${entry.path} ${entry.name} ${entry.description} ${'qualifiedName' in entry ? entry.qualifiedName : ''}`.toLowerCase().includes(term)));
}

/** Keeps each filtered result tied to a real defining source and explicitly planned detailed page. */
function ReferenceRow({entry}: {entry: IndexEntry}): React.JSX.Element {
  return <tr>
    <th scope="row"><strong>{entry.name}</strong><span className={styles.secondary}>{entry.kind}</span>
      {'qualifiedName' in entry && <code className={styles.qualified}>{entry.qualifiedName}</code>}
      <span className={styles.secondary}>{entry.description}</span>
    </th>
    <td><a href={sourceUrl(entry.path)}><code>{entry.path}</code></a>
      <span className={styles.secondary}>{entry.domain} · {entry.language}</span>
      {'visibility' in entry && <span className={styles.secondary}>{entry.visibility} · scope: {entry.scope || 'module'}</span>}
    </td>
    <td><span>{moduleReferences[entry.kind === 'Module' ? entry.id : entry.moduleId] ? 'Selected authored module reference; coverage is source-qualified.' : 'Discovery checked; detailed page planned.'}</span>
      {entry.kind === 'Module' && <span className={styles.secondary}>{entry.indexedCount} selected symbols / {entry.candidateCount} bounded named candidate groups.</span>}
      {entry.docs.map(doc => <span className={styles.secondary} key={doc.href}><Link to={doc.href}>{doc.label}</Link></span>)}
    </td>
  </tr>;
}

/** Progressively enhances a deterministic source inventory with local filters; no URL/history or global-search changes. */
export default function CodeReferenceIndex(): React.JSX.Element {
  const [filters, setFilters] = useState<ReferenceFilters>(initialReferenceFilters);
  const matches = filterReferenceEntries(entries, filters);
  const viewTotal = entries.filter(entry => filters.kind === 'All' || entry.kind === filters.kind).length;
  return <div className={styles.root}>
    <p>{coverage.moduleCount} reconciled modules and {coverage.indexedSymbols} selected symbols. Twenty-one authored module pages: twenty selected Infrastructure destinations plus the runtime Orchestrator reference. The agreed Infrastructure treatments are locally authored, not exhaustive module/function coverage or visual approval. Supporting storage/identity/WAF/ChatHistory/LakeFormationGrants and excluded helpers/probe remain without standalone pages. Discovery/filtering uses the unchanged source-owned inventory.</p>
    <fieldset className={styles.controls}>
      <legend>Filter implementation discovery</legend>
      <label className={styles.search} htmlFor="reference-search">Search paths, names and descriptions
        <input id="reference-search" type="search" maxLength={200} value={filters.query}
          onChange={event => setFilters({...filters, query: event.target.value})} placeholder="Try ChatRequest or glue routing"/>
      </label>
      <label htmlFor="reference-domain">Domain<select id="reference-domain" value={filters.domain}
        onChange={event => setFilters({...filters, domain: event.target.value as ReferenceFilters['domain']})}>
        <option value="All">All domains</option>{domains.map(domain => <option key={domain}>{domain}</option>)}
      </select></label>
      <label htmlFor="reference-language">Language<select id="reference-language" value={filters.language}
        onChange={event => setFilters({...filters, language: event.target.value as ReferenceFilters['language']})}>
        <option value="All">All languages</option>{languages.map(language => <option key={language}>{language}</option>)}
      </select></label>
      <label htmlFor="reference-kind">Kind<select id="reference-kind" value={filters.kind}
        onChange={event => setFilters({...filters, kind: event.target.value as ReferenceFilters['kind']})}>
        <option value="All">All kinds</option>{kinds.map(kind => <option key={kind}>{kind}</option>)}
      </select></label>
      <button type="button" onClick={() => setFilters(initialReferenceFilters)}>Reset filters</button>
    </fieldset>
    <p role="status" aria-live="polite">{matches.length} of {viewTotal} entries in the {filters.kind === 'All' ? 'all-kind' : filters.kind} view match.
      {' '}Choose All kinds or a symbol kind to search the selected symbols. Reset returns to all modules.</p>
    <p className={styles.secondary}>Filters combine with AND; space-separated text terms must all match. They remain local state. The selected symbol subset and outstanding coverage below do not change with filters. Without JavaScript, the complete initial module inventory and native source/provenance disclosures remain readable.</p>
    {matches.length ? <table className={styles.table}>
      <caption>Reviewed discovery entries — source links, not detailed module pages</caption>
      <thead><tr><th scope="col">Name / kind / responsibility</th><th scope="col">Defining source / domain</th><th scope="col">Documentation status</th></tr></thead>
      <tbody>{matches.map(entry => <ReferenceRow key={entry.id} entry={entry}/>)}</tbody>
    </table> : <p className={styles.empty}>No entries match these filters. Change the kind or domain, shorten the search, or reset filters.</p>}
    <details>
      <summary>All {symbols.length} selected symbol identities (static discovery ledger)</summary>
      <p>This unfiltered ledger keeps selected names available to static readers and article search. It does not add detailed symbol documentation. <code>&lt;callback&gt;</code> marks an unnamed lexical enclosure, not another named function.</p>
      <ul className={styles.symbols}>{symbols.map(symbol => <li key={symbol.id}>
        <a href={sourceUrl(symbol.path)}><code>{symbol.qualifiedName}</code></a> — {symbol.kind}; {symbol.visibility}.
        {' '}{symbol.description} Detailed page planned.
      </li>)}</ul>
    </details>
    <details data-pagefind-ignore>
      <summary>Per-module review provenance and selected coverage</summary>
      <p>Local review {review.date} at <code>{review.revision}</code>; no remote-availability check. Hashes use UTF-8 source normalized to LF. These are metadata-only records, not source bodies.</p>
      <ul className={styles.symbols}>{moduleIndex.map(module => <li key={module.id}>
        <a href={sourceUrl(module.path)}><code>{module.path}</code></a><br/>
        <code>{module.sourceHash}</code> · {module.indexedCount} indexed / {module.candidateCount} named candidate groups; {moduleReferences[module.id] ? 'selected authored module reference.' : 'detailed page planned.'}
      </li>)}</ul>
      <p>Selected declaration locations are actual syntax-inspection lines, retained as a list for grouped declarations. They are not invented source anchors or a guarantee that a remote revision is available.</p>
      <ul className={styles.symbols}>{symbols.map(symbol => <li key={symbol.id}><code>{symbol.qualifiedName}</code> — declaration lines {symbol.locations.join(', ')}.</li>)}</ul>
    </details>
  </div>;
}
