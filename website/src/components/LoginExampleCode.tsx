import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import {usePrismTheme} from '@docusaurus/theme-common';
import {Highlight, Prism} from 'prism-react-renderer';
import styles from './LoginOperationReference.module.css';

// The installed renderer bundles JSON but not Bash. A small grammar for our generated
// cURL syntax lives on an isolated Prism object: no global language registration, HTML
// injection, shared theme changes or changes to other pages' code blocks.
const curlPrism = {...Prism, languages: {...Prism.languages, bash: {
  string: {pattern: /'[^']*'|"(?:\\.|[^"\\])*"/, greedy: true},
  command: {pattern: /^curl\b/m, alias: 'function'},
  flag: {pattern: /--[a-z][a-z-]*\b/i, alias: 'attr-name'},
  continuation: {pattern: /\\(?=\n)/, alias: 'punctuation'},
}}};
/** Renders complete login-only code with bundled themes and one owner-provided copy control. */
export default function LoginCode({text, language}: {text: string; language: 'json' | 'bash'}): React.JSX.Element {
  const theme = usePrismTheme();
  return <div className={language === 'json' ? `${styles.highlighted} ${styles.jsonCode}` : styles.highlighted} data-pagefind-ignore>
    {language === 'json' ? <CodeBlock language="json" showLineNumbers={false}>{text}</CodeBlock>
      : <Highlight prism={curlPrism} theme={theme} code={text} language="bash">
        {({tokens, style, getLineProps, getTokenProps}) => <pre tabIndex={0} className={styles.shellCode} style={style}><code>
          {tokens.map((line, index) => <React.Fragment key={index}><span {...getLineProps({line})}>
            {line.map((token, tokenIndex) => <span key={tokenIndex} {...getTokenProps({token})}/>)}
          </span>{index < tokens.length - 1 ? '\n' : null}</React.Fragment>)}
        </code></pre>}
      </Highlight>}
  </div>;
}
