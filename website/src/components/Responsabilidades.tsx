import {useState, type ReactNode} from 'react';
import {papeis, responsabilidades, type Papel} from '../data/hlp';
import styles from './Responsabilidades.module.css';

export default function Responsabilidades(): ReactNode {
  const [papel, setPapel] = useState<Papel | null>(null);
  const linhas = responsabilidades.filter((r) => !papel || r.papeis.includes(papel));

  return (
    <div>
      <div className={styles.filtros} role="group" aria-label="Filtrar por papel">
        <button type="button" aria-pressed={!papel} onClick={() => setPapel(null)}>Todos</button>
        {papeis.map((p) => (
          <button key={p} type="button" aria-pressed={papel === p} onClick={() => setPapel(p)}>{p}</button>
        ))}
      </div>
      <p className={styles.conta} aria-live="polite">
        {papel ? `${papel} participa de ${linhas.length} de ${responsabilidades.length} frentes.` : `${linhas.length} frentes de trabalho.`}
      </p>
      <ul className={styles.lista}>
        {linhas.map((r) => (
          <li key={r.etapa}>
            <div>
              <strong>{r.etapa}</strong>
              <small>{r.papeis.join(', ')}</small>
            </div>
            <div>
              <p>{r.atividade}</p>
              <p><b>Saída:</b> {r.saida}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
