import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import {Code, Json, Pair} from './RejectedFunctionReference';
import {validatorExample as e} from '../data/reference/infra-bin';
import styles from './RejectedFunctionReference.module.css';

const targets = new Set(['configuration', 'composition', 'synthesis', 'validate-documents', 'validate-input',
  'write-previews', 'preview-envelope', 'document-path', 'preview-directory', 'main']);

/** Reuses the page-local guarded disclosure approach without routing/history changes. */
function useReferenceTargets(root: React.RefObject<HTMLDivElement | null>): void {
  const location = useLocation();
  useEffect(() => {
    let frame = 0;
    const reveal = (): void => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        let id: string;
        try {id = decodeURIComponent(window.location.hash.slice(1));} catch {return;}
        if (!targets.has(id)) return;
        const target = document.getElementById(id);
        if (!target || !root.current?.contains(target)) return;
        if (target instanceof HTMLDetailsElement) target.open = true;
        for (let parent = target.parentElement; parent && parent !== root.current; parent = parent.parentElement) {
          if (parent instanceof HTMLDetailsElement) parent.open = true;
        }
        target.tabIndex = -1; target.scrollIntoView({block: 'start'}); target.focus({preventScroll: true});
      });
    };
    const sameTargetClick = (event: MouseEvent): void => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!anchor) return;
      const url = new URL(anchor.getAttribute('href')!, window.location.href);
      if (url.origin === window.location.origin && url.pathname === window.location.pathname && url.search === window.location.search
        && url.hash && url.hash === window.location.hash) reveal();
    };
    reveal(); window.addEventListener('hashchange', reveal); window.addEventListener('popstate', reveal);
    document.addEventListener('click', sameTargetClick);
    return () => {window.cancelAnimationFrame(frame); window.removeEventListener('hashchange', reveal);
      window.removeEventListener('popstate', reveal); document.removeEventListener('click', sameTargetClick);};
  }, [location.pathname, location.hash, root]);
}
/** Native independent method disclosure, without controlled open state or exclusive accordion. */
function Method({id, name, access, signature, children}: {id: string; name: string; access: string; signature: string; children: React.ReactNode}): React.JSX.Element {
  return <details id={id} className={styles.method}><summary><strong>{name}</strong><span className={styles.access}>{access}</span><code>{signature}</code></summary>
    <div className={styles.methodBody}>{children}</div></details>;
}
/** Documents top-level composition without constructing CDK objects. */
export function ApplicationReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useReferenceTargets(root);
  return <div ref={root} className={styles.root}>
    <ol className={styles.flow} aria-label="Top-level construction order">
      <li><strong>1 · App and dev settings</strong><span>Parse activation and client CIDR</span></li>
      <li><strong>2 · Foundation and environment loop</strong><span>Data → AI → Frontend for dev, then demo</span></li>
      <li><strong>3 · Validation and synthesis</strong><span>Attach AwsSolutionsChecks → app.synth()</span></li>
    </ol>
    <ul className={styles.directory}><li><a href="#configuration">Configuration</a></li><li><a href="#composition">Composition</a></li><li><a href="#synthesis">Composition result</a></li></ul>
    <Method id="configuration" name="Configuration" access="top-level statements" signature="App context + process.env.CDK_DEFAULT_ACCOUNT; fixed Region us-east-1">
      <Pair step="1 → Read settings" title="Dev inputs are parsed before the loop" objects={<Code label="Complete illustrative external configuration for these four inputs only; not a CDK command" text={"process.env.CDK_DEFAULT_ACCOUNT = \"111122223333\";\n// Context values supplied to App:\n{\n  devGoogleLoginEnabled: \"false\",\n  devFrontendAllowedClientCidr: \"192.0.2.10/32\",\n  queryMaxTimeSpanDays: \"30\"\n}"}/> }>
        <p>The account and documentation IPv4 address here are invented. This scope lists all three contexts and the account environment variable; it is not a complete process environment or StackProps object. Region is always us-east-1.</p>
        <p>googleLoginEnabled accepts only undefined, false or the exact string 'false' as disabled; true or 'true' enables it. Null, numbers, empty strings and other strings fail. devFrontendClientCidr requires a string containing one valid IPv4 address followed by /32; there is no default.</p>
        <p>These two dev settings are parsed before creating the foundation. Selecting only a demo stack at the CLI does not bypass this top-level code. Only dev Frontend receives their parsed values.</p>
      </Pair>
      <Pair step="2 → Within each environment" title="Convert and validate query-window days" objects={<Code label="Exact conversion and chosen result, not a helper execution" text={"queryWindowDays(Number(app.node.tryGetContext(\"queryMaxTimeSpanDays\") ?? DEFAULT_QUERY_WINDOW_DAYS))\n// Chosen \"30\" → Number(\"30\") → 30 → accepted\n// Absent or null → default 30\n// \"\" → 0 → rejected; \"2.5\" → 2.5 → rejected\n// \"abc\" → NaN → rejected; \"367\" → 367 → rejected"}/> }>
        <p>Unlike the two dev settings, this expression runs while constructing AiStack props, after that environment's DataStack is constructed. Number coercion happens before queryWindowDays requires an integer from 1 through 366. Both environments use the same context, defaulting to 30.</p>
        <p>Failure throws during local construction. It is not a CloudFormation parameter or a runtime request field. Imported validators retain their defining source owners.</p>
      </Pair>
    </Method>
    <Method id="composition" name="Composition and handoffs" access="top-level statements" signature="CicdFoundationStack → for (const environment of ['dev', 'demo'] as const) { DataStack; AiStack; FrontendStack; }">
      <Pair step="1 → Shared foundation" title="One account-level foundation" objects={<Code language="text" label="Composition diagram; arrows below are construction/reference relationships, not deployed state" text={"App\n├─ CicdFoundationStack\n├─ devDataStack → devAiStack → devFrontendStack\n└─ demoDataStack → demoAiStack → demoFrontendStack\n\nAI and Frontend each explicitly depend on foundation.\nData uses a named asset bucket, not a foundation reference."}/> }>
        <p>The foundation owns shared deployment/execution identities, boundaries, OIDC, environment Glue-file buckets and Regional API logging. The entry then constructs Data, AI and Frontend for dev, followed by demo. Objects must exist before their references can be passed onward.</p>
        <p>Explicit addStackDependency(foundation) is applied to AI and Frontend. Data resource references create further cross-stack relationships. A matching bucket name does not create a Data-to-foundation reference; construction order is not a universal deployment prescription.</p>
      </Pair>
      <Pair step="2 → Pass live construct references" title="No pretend JSON serialization of resources" objects={<Code label="Complete project-specific handoffs at the entry point; inherited StackProps are shown separately in source" text={"// AiStack project inputs, once per environment:\n{ deploymentEnvironment: environment,\n  dataBucket: dataStack.dataBucket,\n  database: dataStack.database,\n  tables: dataStack.tables,\n  workgroup: dataStack.workgroup,\n  maxQueryWindowDays: queryWindowDays(Number(app.node.tryGetContext(\"queryMaxTimeSpanDays\") ?? DEFAULT_QUERY_WINDOW_DAYS)) }\n\n// FrontendStack project inputs, once per environment:\n{ deploymentEnvironment: environment,\n  orchestratorFunction: aiStack.chatOrchestrator.function,\n  chatHistoryTable: aiStack.chatHistoryTable,\n  devFrontendAllowedClientCidr: environment === \"dev\" ? devFrontendAllowedClientCidr : undefined,\n  devGoogleLoginEnabled: environment === \"dev\" ? devGoogleLoginEnabled : undefined }"}/> }>
        <p>Data exposes its bucket, Glue database/four tables and Athena workgroup to AI. AI composes the tools/history/orchestrator; Frontend reuses the orchestrator function and history table. These are actual CDK object references, not API payloads or additional resources.</p>
        <p>Each application stack also receives env with the account variable and us-east-1, an environment-qualified stackName, a description and a caller-credential synthesizer. Google and WAF inputs are dev-only; demo receives undefined for both optional dev fields.</p>
      </Pair>
      <Pair step="3 → Asset configuration" title="Named Glue bucket versus caller credentials" objects={<Code label="Exact Data synthesizer configuration; substitutions remain tokens until resolved" text={"new CliCredentialsStackSynthesizer({\n  fileAssetsBucketName: `soc-bot-${environment}-glue-files-\\${AWS::AccountId}-\\${AWS::Region}`,\n  bucketPrefix: \"glue/\",\n})\n// AI and Frontend each use:\nnew CliCredentialsStackSynthesizer()"}/> }>
        <p>Data publishes its file assets under glue/ in the environment-qualified Glue-file bucket. AI and Frontend use the caller-credential synthesizer defaults. These configurations avoid assuming the administrator bootstrap deployment role.</p>
        <p>Account/Region substitutions are CDK/CloudFormation tokens, not literal deployed names. The named bucket is a prerequisite owned by foundation; this string alone provides neither access nor deployment ordering.</p>
      </Pair>
    </Method>
    <Method id="synthesis" name="Validation and composition result" access="top-level statements" signature="Validations.of(app).addPlugins(new AwsSolutionsChecks(app, { verbose: true })); app.synth();">
      <Code language="text" label="Seven-stack composition implied by source, not an executed synthesis or full CloudFormation output" text={"Construct ID                 Physical stackName\nCicdFoundationStack          SOC-BOT-CICD-FOUNDATION\ndevDataStack                 SOC-BOT-DEV-DATA\ndevAiStack                   SOC-BOT-DEV-AI\ndevFrontendStack             SOC-BOT-DEV-FRONTEND\ndemoDataStack                SOC-BOT-DEMO-DATA\ndemoAiStack                  SOC-BOT-DEMO-AI\ndemoFrontendStack            SOC-BOT-DEMO-FRONTEND"}/>
      <p>AwsSolutionsChecks is attached before app.synth. Synthesis can bundle/package local assets, produce a cloud assembly and report validation failures; it does not deploy AWS resources. Neither entry point nor CDK synthesis was executed for this documentation change.</p>
    </Method>
  </div>;
}

/** Shows selected local validator functions with authored data, never invoking the validator. */
export function PlaybookValidatorReference(): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null); useReferenceTargets(root);
  return <div ref={root} className={styles.root}>
    <p>All five functions below are module-local, not exported. They return Promises; fulfilled void means undefined. The synthetic POSIX filesystem is illustrative context, not another argument. No files shown here were read or written by these examples.</p>
    <Code language="text" label="Illustrative initial filesystem state, not executable setup" text={"/work/SOC_BOT/\n├─ playbooks/                 real directory, no redirection\n│  ├─ index.json              regular input index\n│  └─ Synthetic-Network.md    regular UTF-8 document\n└─ artifacts/                 real directory\n   └─ playbook-index-preview/ absent initially"}/>
    <ul className={styles.directory}>{[['validate-documents','validateDocuments'],['write-previews','writePreviews'],['document-path','documentPath'],['preview-directory','previewDirectory'],['main','main']].map(([id,name])=><li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul>
    <Method id="validate-documents" name="validateDocuments" access="module-local async" signature="(repository: string, documents: readonly PlaybookDocument[]): Promise<ReviewSection[]>">
      <Pair step="1 → Resolve and read" title="Two arguments; complete document metadata" objects={<>
        <Code label="repository argument (string)" text={"\"/work/SOC_BOT\""}/><Json label="documents argument: complete PlaybookDocument[]" value={e.documents}/>
        <details id="validate-input"><summary>Complete read result and input index context</summary>
          <Json label="readFile UTF-8 string represented as JSON to make CRLF visible" value={e.markdown}/>
          <Json label="Complete index consumed by main; not a third validateDocuments argument" value={e.index}/>
        </details>
      </>}>
        <p>For each document, log its ID/version/key/license first, then resolve the key with documentPath and read UTF-8 Markdown. A null license prints unspecified, but remains null in metadata. The HTTPS example.com reference is invented metadata, not a source consulted or operational attribution.</p>
        <p>PlaybookDocument has nested source metadata and sections; each PlaybookSection carries its title, selector, summary, incident types, indicators and keywords. These complete current shapes come from index-contract.ts. main validates the index first; this function's direct type assumes validated documents.</p>
      </Pair>
      <Pair step="2 → Extract and measure" title="Normalize selectors, retain exact source text" objects={<>
        <Json label="headingPaths passed to extractor" value={[e.documents[0].sections[0].heading_path]}/>
        <Json label="Complete MarkdownSection[] from extraction" value={e.extracted}/>
      </>}>
        <p>The single H2 selector collapses whitespace to Review evidence. The H1 is not part of this path. The normalized section title must equal the final extracted heading-path element; case and punctuation remain significant.</p>
        <p>MarkdownSection includes normalized headingPath, headingLevel, one-based inclusive startLine/endLine and exact Markdown. This section occupies lines 3–5, including its blank body separator. Its final CRLF does not invent a sixth line. Extraction retains original CRLF and the full heading/body.</p>
        <p>Buffer.byteLength measures 64 UTF-8 bytes; spread iteration counts 63 Unicode code points, not grapheme clusters or UTF-16 code units. The é is two UTF-8 bytes but one code point. Sizes are informational; nothing is truncated.</p>
      </Pair>
      <Pair step="3 → Return or reject" title="ReviewSection is not a preview envelope" objects={<>
        <Json label="Complete fulfilled ReviewSection[] return" value={e.reviewed}/>
        <Code language="text" label="console.info effects during this call, not return fields" text={e.logs.slice(0,2).join('\n')}/>
      </>}>
        <p>Each ReviewSection has document metadata without sections, the original PlaybookSection, the extracted MarkdownSection, utf8Bytes and characters. Original metadata retains its spaced title/heading_path; the extracted path is separately normalized.</p>
        <p>Read/extraction/title failures are caught per document, logged as ERROR plus ID/message, and counted; later documents are still attempted. Earlier sections may already be in the local array or logs, including before a later section of the same document fails. Any counted failure rejects the whole call with “Validation failed for N document(s); no previews written.” No partial success array reaches main or preview generation. The initial per-document info log precedes that document's try block.</p>
      </Pair>
    </Method>
    <Method id="write-previews" name="writePreviews" access="module-local async" signature="(repository: string, requested: string, indexPath: string, sections: readonly ReviewSection[]): Promise<void>">
      <Pair step="1 → Resolve and preflight" title="All four direct arguments" objects={<>
        <Code label="First three string arguments" text={"repository = \"/work/SOC_BOT\"\nrequested = \"artifacts/playbook-index-preview\"\nindexPath = \"/work/SOC_BOT/playbooks/index.json\""}/>
        <Json label="Fourth argument: complete selected ReviewSection[]" value={e.reviewed}/>
        <Code language="text" label="Expected state after directory resolution, before writes" text={"Resolved directory: /work/SOC_BOT/artifacts/playbook-index-preview\nResolved input index: /work/SOC_BOT/playbooks/index.json\nTarget: /work/SOC_BOT/artifacts/playbook-index-preview/synthetic-network--review-evidence.json\nChosen state: input index is regular; output target does not yet exist."}/>
      </>}>
        <p>previewDirectory may create directories first. Next resolve the input index, derive every document-id--section-id.json target, and preflight all targets before the first write. Existing regular files can be overwritten; symbolic-link or nonregular targets and a target resolving to the input index are rejected.</p>
        <p>ENOENT during target checks is treated as absence; other errors propagate. No clearing of unrelated files occurs. These checks are not race-proof filesystem isolation: state can change between checks and writes.</p>
      </Pair>
      <Pair step="2 → Serialize and write" title="Complete on-disk preview envelope" objects={<>
        <Json label="Envelope written to synthetic-network--review-evidence.json" value={e.envelope}/>
        <details id="preview-envelope"><summary>Exact serialized content, including final LF</summary><Json label="JSON string representation of exact UTF-8 file contents" value={e.serialized}/></details>
      </>}>
        <p>The envelope sets preview_schema_version 1, spreads all document metadata without sections, then includes one section with its extracted heading_path, source_position, size and full markdown. Original section title spacing stays unchanged. Source line endings remain escaped CRLF inside the JSON string.</p>
        <p>JSON.stringify(envelope, null, 2) supplies two-space indentation; one LF is appended and writeFile uses UTF-8. Writes are sequential, not an atomic all-files transaction. A later failure can leave earlier outputs written, and directory creation can survive preflight failure.</p>
      </Pair>
      <Pair step="3 → Report" title="Effects are not the return value" objects={<>
        <Code language="text" label="console.info after every write succeeds" text={e.logs[3]}/>
        <Code label="Fulfilled Promise<void> value" text="undefined"/>
      </>}><p>The envelope, directory and paths are filesystem effects, not returned data. If a write fails, the final success log is not reached. This one-file example does not demonstrate an atomic multi-file write.</p></Pair>
    </Method>
    <Method id="document-path" name="documentPath" access="module-local async" signature="(repository: string, key: string): Promise<string>">
      <Pair step="Boundary" title="Resolve a regular Markdown document" objects={<Code label="Direct arguments → fulfilled physical path (string)" text={"documentPath(\"/work/SOC_BOT\", \"playbooks/Synthetic-Network.md\")\n// In the stated filesystem, fulfills with:\n\"/work/SOC_BOT/playbooks/Synthetic-Network.md\""}/> }>
        <p>Resolve repository/playbooks first; its realpath must equal that lexical root, so the root cannot redirect elsewhere. Resolve the candidate, require a strict descendant of that root and a regular file, then return the resolved physical path. Missing/permission errors propagate. Index validation supplies a safe .md key; this helper itself does not separately enforce the extension.</p>
        <p>An in-root link resolving to another regular file inside the root is allowed; an escaping resolved path or the root itself is rejected. Not every symlink is forbidden. This does not constrain the input index to playbooks/, nor provide protection against concurrent filesystem changes.</p>
      </Pair>
    </Method>
    <Method id="preview-directory" name="previewDirectory" access="module-local async" signature="(repository: string, requested: string): Promise<string>">
      <Pair step="Boundary" title="Resolve/create the artifacts destination" objects={<Code label="Direct arguments → filesystem effects → fulfilled physical path" text={"previewDirectory(\"/work/SOC_BOT\", \"artifacts/playbook-index-preview\")\n// Checks nearest existing ancestor, then mkdir({recursive:true}).\n// In the stated filesystem, fulfills with:\n\"/work/SOC_BOT/artifacts/playbook-index-preview\""}/> }>
        <p>Resolve requested against repository and require it under artifacts/ (the root itself also passes containment). Walk upward through ENOENT until an existing ancestor resolves; check the reconstructed physical target remains inside the lexical artifacts root. Create the target recursively, then realpath and recheck its containment.</p>
        <p>In-root resolved paths are permitted; an escaping ancestor link is rejected before mkdir. Other realpath failures propagate. A final check can fail after directories were created. The return is a physical directory string, not JSON; these checks are bounded path validation, not a race-proof sandbox.</p>
      </Pair>
    </Method>
    <Method id="main" name="main" access="module-local async" signature="(): Promise<void>">
      <p>No direct arguments: parseArgs consumes process CLI state with strict options and no positional arguments. The root package command first builds TypeScript, then runs infra/dist/bin/validate-playbook-index.js. __dirname resolves ../../.. from that compiled bin directory to the real repository root.</p>
      <table><thead><tr><th>Option</th><th>Default / effect</th></tr></thead><tbody>
        <tr><td>--index string</td><td>playbooks/index.json; resolved relative to repository, or an absolute path. Not confined to playbooks/.</td></tr>
        <tr><td>--document-id string</td><td>Absent means all previews. Validates all documents first, then rejects an unknown ID.</td></tr>
        <tr><td>--preview-dir string</td><td>Absent means no preview directory or files; present uses the checked artifacts destination.</td></tr>
        <tr><td>--help / -h</td><td>Print usage and return before repository/index reads.</td></tr>
      </tbody></table>
      <Code language="text" label="One platform-neutral operator command, shown only; not executed here" text="npm run playbooks:validate -- --index playbooks/index.json --document-id synthetic-network --preview-dir artifacts/playbook-index-preview"/>
      <p>The ID/file above belong only to the synthetic example and are not installed corpus data. Read UTF-8 → strip one leading BOM → JSON.parse → parsePlaybookIndex → validateDocuments for every document → check optional document ID → report totals → optionally filter reviewed sections and await writePreviews. A selected ID never bypasses validation.</p>
      <Code language="text" label="Main's info log for the complete one-document example" text={e.logs[2]}/>
      <p>Main fulfills undefined, not a report object. When invoked as the entry module, its top-level catch prints ERROR: plus the diagnostic and sets process.exitCode = 1. Help uses the source usage text. This is local corpus review, not an upload, CDK deployment or live RAG invocation.</p>
      <Code language="text" label="Exact help output" text="Usage: npm run playbooks:validate -- [--index playbooks/index.json] [--document-id ID] [--preview-dir artifacts/playbook-index-preview]"/>
    </Method>
  </div>;
}
