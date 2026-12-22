import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './Tela.module.css';

/**
 * Captura de tela com legenda.
 * Uso no Markdown: <Tela src="/img/telas/dot-visao-geral.webp" legenda="..." />
 */
export default function Tela({src, legenda, alt, estreita = false}) {
  const url = useBaseUrl(src);
  return (
    <figure className={estreita ? `${styles.tela} ${styles.estreita}` : styles.tela}>
      <a href={url} target="_blank" rel="noopener noreferrer" className={styles.moldura}>
        <img src={url} alt={alt || legenda || ''} loading="lazy" decoding="async" />
      </a>
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  );
}
