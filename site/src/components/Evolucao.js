import React from 'react';
import Icone from './Icone';
import styles from './Evolucao.module.css';

// As três vozes de uma evolução: quem responde o quê.
const VOZES = [
  {
    icone: 'codigo',
    quem: 'O código',
    diz: 'Como o sistema funciona hoje.',
    detalhe: 'O agente lê os repositórios e cita arquivo:linha. Ninguém precisa escrever o AS-IS.',
  },
  {
    icone: 'documento',
    quem: 'Os documentos',
    diz: 'O que muda.',
    detalhe: 'Pedido, diretrizes, atas e decisões. Só o que eles pedem ou decidem vira mudança.',
  },
  {
    icone: 'pessoa',
    quem: 'Você',
    diz: 'O que nenhum dos dois responde.',
    detalhe: 'Você confere o retrato e o mapa e decide as perguntas que ficaram. O agente não escolhe por você.',
  },
];

export function TresVozes() {
  return (
    <div className={styles.vozes}>
      {VOZES.map((v) => (
        <div key={v.quem} className={styles.voz}>
          <span className={styles.vozIcone}>
            <Icone nome={v.icone} tamanho={20} />
          </span>
          <div className={styles.vozQuem}>{v.quem}</div>
          <div className={styles.vozDiz}>{v.diz}</div>
          <p className={styles.vozDetalhe}>{v.detalhe}</p>
        </div>
      ))}
    </div>
  );
}

// As seis etapas da aba Evolução, com quem trabalha em cada uma.
const ETAPAS = [
  {
    n: 1,
    titulo: 'O sistema',
    faz: 'O agente lê o código e escreve o retrato.',
    agente: 'lê o código',
    voce: 'confere o retrato',
    sai: 'O sistema de hoje (AS-IS)',
    ancora: '#o-retrato',
  },
  {
    n: 2,
    titulo: 'A mudança',
    faz: 'O agente lê os documentos e lista o que muda.',
    agente: 'lê os documentos',
    voce: 'confere a lista',
    sai: 'A lista do que muda',
    ancora: '#a-lista',
  },
  {
    n: 3,
    titulo: 'O impacto',
    faz: 'O agente volta ao código com a lista na mão.',
    agente: 'lê o código de novo',
    voce: 'confere bloco a bloco',
    sai: 'O mapa do impacto',
    ancora: '#o-mapa',
  },
  {
    n: 4,
    titulo: 'As decisões',
    faz: 'As dúvidas do mapa são separadas em três tipos.',
    agente: 'separa as perguntas',
    voce: 'decide o que é seu',
    sai: 'Decisões da evolução',
    ancora: '#as-decisoes',
  },
  {
    n: 5,
    titulo: 'O desenho',
    faz: 'As decisões entram como a última fonte.',
    agente: 'atualiza o hub C4',
    voce: 'revê o que muda',
    sai: 'O desenho TO-BE',
    ancora: '#o-desenho',
  },
  {
    n: 6,
    titulo: 'As features',
    faz: 'O backlog nasce com o mapa conferido.',
    agente: 'gera as features',
    voce: 'aprova',
    sai: 'Backlog e handoff',
    ancora: '#as-features',
  },
];

export function FluxoEvolucao() {
  return (
    <ol className={styles.fluxo}>
      {ETAPAS.map((e) => (
        <li key={e.n} className={styles.etapa}>
          <a href={e.ancora} className={styles.etapaLink}>
            <div className={styles.etapaTopo}>
              <span className={styles.numero}>{e.n}</span>
              <span className={styles.titulo}>{e.titulo}</span>
            </div>
            <p className={styles.faz}>{e.faz}</p>
            <div className={styles.papeis}>
              <span className={styles.papel}>
                <Icone nome="chip" tamanho={14} /> Agente {e.agente}
              </span>
              <span className={`${styles.papel} ${styles.papelVoce}`}>
                <Icone nome="pessoa" tamanho={14} /> Você {e.voce}
              </span>
            </div>
            <div className={styles.sai}>
              <span>Sai</span> {e.sai}
            </div>
          </a>
        </li>
      ))}
    </ol>
  );
}
