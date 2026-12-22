import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Icone from '@site/src/components/Icone';
import {PACOTES, PASTA, VERSAO} from '@site/src/data/pacotes';
import styles from './Downloads.module.css';

// Palpite do pacote certo para quem está lendo. Só roda no navegador.
async function detectarPacote() {
  const nav = typeof navigator === 'undefined' ? null : navigator;
  if (!nav) return null;
  const ua = nav.userAgent || '';
  const plataforma = (nav.userAgentData && nav.userAgentData.platform) || nav.platform || '';
  if (/Win/i.test(plataforma) || /Windows/i.test(ua)) {
    try {
      const info = await nav.userAgentData?.getHighEntropyValues?.(['architecture']);
      if (info && info.architecture === 'arm') return 'windows-arm64';
    } catch (e) {
      // Sem a informação, fica o x64, que é o caso comum.
    }
    return 'windows-x64';
  }
  if (/Mac/i.test(plataforma) || /Mac OS X/i.test(ua)) return 'macos-arm64';
  if (/Linux/i.test(plataforma) && !/Android/i.test(ua)) return 'linux-x64';
  return null;
}

function Copiar({texto}) {
  const [estado, setEstado] = useState('');
  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado('Copiado');
    } catch (e) {
      setEstado('Não deu para copiar');
    }
    setTimeout(() => setEstado(''), 1800);
  }
  return (
    <button type="button" className={styles.copiar} onClick={copiar} aria-label="Copiar o SHA-256">
      {estado || 'Copiar'}
    </button>
  );
}

function Pacote({p, recomendado}) {
  const url = useBaseUrl(`${PASTA}/${p.arquivo}`);
  return (
    <div className={clsx(styles.pacote, recomendado && styles.recomendado, !p.disponivel && styles.indisponivel)}>
      {recomendado && <span className={styles.selo}>Para este computador</span>}
      <div className={styles.topo}>
        <span className={styles.icone}>
          <Icone nome={p.icone} tamanho={22} />
        </span>
        <div>
          <div className={styles.sistema}>
            {p.sistema} <small>{p.arq}</small>
          </div>
          <div className={styles.para}>{p.para}</div>
        </div>
      </div>

      {p.disponivel ? (
        <a className={styles.botao} href={url} download>
          <Icone nome="baixar" tamanho={18} />
          Baixar {p.formato}
          <span className={styles.tamanho}>{p.tamanho}</span>
        </a>
      ) : (
        <span className={clsx(styles.botao, styles.botaoDesligado)} aria-disabled="true">
          Ainda não está nesta página
        </span>
      )}

      <dl className={styles.detalhes}>
        <dt>Arquivo</dt>
        <dd>
          <code>{p.arquivo}</code>
        </dd>
        <dt>SHA-256</dt>
        <dd className={styles.sha}>
          <code>{p.sha256}</code>
          <Copiar texto={p.sha256} />
        </dd>
      </dl>
    </div>
  );
}

export default function Downloads() {
  const [sugestao, setSugestao] = useState(null);
  useEffect(() => {
    let vivo = true;
    detectarPacote().then((id) => vivo && setSugestao(id));
    return () => {
      vivo = false;
    };
  }, []);

  return (
    <div className={styles.grade} aria-label={`Pacotes do Senpai ${VERSAO}`}>
      {PACOTES.map((p) => (
        <Pacote key={p.id} p={p} recomendado={p.disponivel && p.id === sugestao} />
      ))}
    </div>
  );
}
