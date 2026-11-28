import React from 'react';
import OriginalContent from '@theme-original/DocItem/Content';
import type {Props} from '@theme/DocItem/Content';

/** Restricts search to authored article content, excluding the surrounding theme chrome. */
export default function Content(props: Props): React.JSX.Element {
  return <div data-pagefind-body><OriginalContent {...props} /></div>;
}
