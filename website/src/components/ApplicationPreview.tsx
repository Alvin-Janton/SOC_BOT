import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './ApplicationPreview.module.css';

/** Presents only the two approved disconnected captures, with native disclosure and ordinary image links. */
export default function ApplicationPreview(): React.JSX.Element {
  const desktop = useBaseUrl('/screenshots/soc-bot-desktop-1440.jpg');
  const mobile = useBaseUrl('/screenshots/soc-bot-mobile-390.jpg');
  return <>
    <figure className={styles.figure}>
      <img className={styles.image} src={desktop} width={1440} height={1000}
        alt="SOC Bot desktop application showing a synthetic conversation, an answer and two evidence references, with disconnected-preview labels visible." />
      <figcaption className={styles.caption}>
        <strong>Disconnected application preview with synthetic content</strong>. Desktop, 1440 × 1000, captured 2026-11-28.
        The question, answer and evidence references are fabricated presentation content, not live model or tool results.{' '}
        <a href={desktop} data-pagefind-ignore>Open full-resolution desktop image</a>.
      </figcaption>
    </figure>
    <details className={styles.companion}>
      <summary>Mobile application preview (390px wide)</summary>
      <figure className={`${styles.figure} ${styles.mobile}`}>
        <img className={styles.image} src={mobile} width={390} height={1184} loading="lazy"
          alt="SOC Bot mobile application showing the same fabricated question, answer and two evidence references, with synthetic and disconnected-preview labels visible." />
        <figcaption className={styles.caption}>
          <strong>Disconnected application preview with synthetic content</strong>. Mobile image, 390 × 1184, captured 2026-11-28.
          This viewport capture shows both evidence references; next-step guidance continues below the visible transcript.{' '}
          <a href={mobile} data-pagefind-ignore>Open full-resolution mobile image</a>.
        </figcaption>
      </figure>
    </details>
  </>;
}
