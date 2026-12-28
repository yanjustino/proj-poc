import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import s from './Marca.module.css';

export function Versoes(): ReactNode {
  const base = useBaseUrl('/marca/');
  const itens = [
    ['hlp-principal', 'Principal', 'Fundos claros', '#f7f7f7'],
    ['hlp-negativo', 'Negativa', 'Fundos escuros', '#202020'],
    ['hlp-preto', 'Preta', 'Impressão em uma cor', '#f7f7f7'],
    ['hlp-branco', 'Branca', 'Sobre laranja ou foto escura', '#ff6b00'],
    ['hlp-simbolo', 'Símbolo', 'Quando o nome já aparece por perto', '#f7f7f7'],
    ['hlp-simbolo-negativo', 'Símbolo negativo', 'Fundos escuros', '#202020'],
    ['hlp-icone', 'Ícone', 'Favicon, app e avatar', '#ffffff'],
    ['hlp-icone-laranja', 'Ícone laranja', 'Avatar em fundos escuros', '#202020'],
  ];
  return (
    <ul className={s.versoes}>
      {itens.map(([arquivo, nome, uso, fundo]) => (
        <li key={arquivo}>
          <div style={{background: fundo}}><img src={`${base}${arquivo}.svg`} alt={`Logo HLP, versão ${nome.toLowerCase()}`} /></div>
          <strong>{nome}</strong><span>{uso}</span>
          <p><a href={`${base}${arquivo}.svg`} download>SVG</a><a href={`${base}${arquivo}.png`} download>PNG</a></p>
        </li>
      ))}
    </ul>
  );
}

export function Cores(): ReactNode {
  const cores = [['Laranja HLP', '#FF6B00', '#202020'], ['Tinta', '#202020', '#F7F7F7'], ['Papel', '#F7F7F7', '#202020'], ['Laranja para texto', '#B84A00', '#FFFFFF']];
  return <ul className={s.cores}>{cores.map(([n, c, t]) => <li key={c} style={{background: c, color: t}}><strong>{n}</strong>{c}</li>)}</ul>;
}
