import {useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import {DraftingCompass, FileCheck2, Hammer, Lightbulb, SearchCheck, ServerCog} from 'lucide-react';
import {etapas} from '../data/hlp';
import styles from './Ciclo.module.css';

const icones = [Lightbulb, SearchCheck, FileCheck2, DraftingCompass, Hammer, ServerCog];

export default function Ciclo(): ReactNode {
  const [atual, setAtual] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const etapa = etapas[atual];

  function navegar(e: KeyboardEvent) {
    const n = etapas.length;
    const destino: Record<string, number> = {
      ArrowDown: (atual + 1) % n, ArrowRight: (atual + 1) % n,
      ArrowUp: (atual + n - 1) % n, ArrowLeft: (atual + n - 1) % n,
      Home: 0, End: n - 1,
    };
    if (!(e.key in destino)) return;
    e.preventDefault();
    setAtual(destino[e.key]);
    abas.current[destino[e.key]]?.focus();
  }

  return (
    <div className={styles.ciclo}>
      <div className={styles.trilha} role="tablist" aria-label="Etapas do ciclo HLP"
        aria-orientation="vertical" onKeyDown={navegar}>
        {etapas.map((e, i) => {
          const Icone = icones[i];
          return (
          <button key={e.nome} ref={(el) => { abas.current[i] = el; }} type="button" role="tab"
            id={`etapa-${i}`} aria-selected={i === atual} aria-controls="etapa-painel"
            tabIndex={i === atual ? 0 : -1} data-feita={i < atual || undefined}
            className={styles.etapa} onClick={() => setAtual(i)}>
            <span className={styles.no}><Icone aria-hidden="true" strokeWidth={1.9} /></span>
            <span><strong>{e.nome}</strong><small>{i + 1}. {e.fase}</small></span>
          </button>
          );
        })}
      </div>
      <div className={styles.painel} role="tabpanel" id="etapa-painel" tabIndex={0}
        aria-labelledby={`etapa-${atual}`}>
        <div className={styles.artefato}>
          <span>Artefato que fica registrado</span>
          <strong>{etapa.artefato}</strong>
          <p>{etapa.detalhe}</p>
        </div>
        <dl>
          <div><dt>Quem responde</dt><dd><b>{etapa.papeis}</b>{etapa.acao}</dd></div>
          <div><dt>O que apoia</dt><dd className={styles.apoio}>{etapa.apoio.map((a) => <span key={a}>{a}</span>)}</dd></div>
        </dl>
        <p className={styles.retorno}>
          {atual === etapas.length - 1
            ? 'Os sinais de operação voltam para a oportunidade, o discovery ou a modelagem.'
            : `Em seguida: ${etapas[atual + 1].nome.toLowerCase().replace('comitê war', 'Comitê WAR')}.`}
        </p>
      </div>
    </div>
  );
}
