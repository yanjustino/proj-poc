import type {ReactNode} from 'react';
import s from './Barras.module.css';

type Item = {rotulo: string; valor: number; texto: string; nota?: string; neutro?: boolean};

/** Barras horizontais de uma série, com todos os valores visíveis. A escala parte de zero. */
export default function Barras({titulo, itens, max}: {titulo: string; itens: Item[]; max?: number}): ReactNode {
  const teto = max ?? Math.max(...itens.map((i) => i.valor));
  return (
    <figure className={s.grafico}>
      <figcaption>{titulo}</figcaption>
      <ul>
        {itens.map((i) => (
          <li key={i.rotulo}>
            <span className={s.rotulo}>{i.rotulo}{i.nota && <small>{i.nota}</small>}</span>
            <span className={s.trilha}>
              <span className={s.barra} data-neutro={i.neutro || undefined} style={{width: `${(i.valor / teto) * 100}%`}} />
              <b>{i.texto}</b>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function GradeGraficos({children}: {children: ReactNode}): ReactNode {
  return <div className={s.grade}>{children}</div>;
}

export function Numeros({itens}: {itens: {valor: string; rotulo: string}[]}): ReactNode {
  return (
    <dl className={s.numeros}>
      {itens.map((i) => <div key={i.rotulo}><dt>{i.rotulo}</dt><dd>{i.valor}</dd></div>)}
    </dl>
  );
}
