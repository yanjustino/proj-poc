import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';
import Ciclo from '../components/Ciclo';
import {DiagramaSquads} from '../components/diagramas';
import s from './index.module.css';

const pilares = [
  {letra: 'H', nome: 'Harness', para: '/docs/fundamentos/pilares', titulo: 'Inteligência sob controle',
    texto: 'Contexto, políticas, verificações e supervisão humana orientam o uso de IA. O programa mantém o controle do fluxo.'},
  {letra: 'L', nome: 'Low-Code', para: '/docs/execucao/radahn', titulo: 'Velocidade quando fizer sentido',
    texto: 'Especificações, componentes e integrações reutilizáveis aceleram a construção. Código tradicional continua válido.'},
  {letra: 'P', nome: 'Plataforma', para: '/docs/execucao/plataforma', titulo: 'Base operacional comum',
    texto: 'Autosserviço, implantação, observabilidade e recuperação tornam a entrega repetível.'},
];

const ferramentas = [
  {nome: 'Senpai', para: '/docs/execucao/senpai', titulo: 'Do documento ao backlog',
    texto: 'Transforma documentos e repositórios em arquitetura C4, histórias e um pacote de handoff. O que as fontes deixam em aberto vira pergunta para o time.'},
  {nome: 'Radahn', para: '/docs/execucao/radahn', titulo: 'Da decisão à aplicação',
    texto: 'O time declara a API em um arquivo YAML, e o motor a executa sem código por caso de uso. Bancos, filas e integrações já vêm prontos para combinar.'},
];

const mudancas = [
  ['Gerar código ficou rápido.', 'A decisão de arquitetura sai do Comitê WAR antes da construção.'],
  ['O modelo responde ao contexto que recebe.', 'Um papel dedicado, o Steward Context Engineer, cuida do contexto e do refinamento.'],
  ['A saída de um modelo pode variar.', 'O MHL executa um fluxo determinístico, com políticas, testes e trilha de execução.'],
  ['Mais mudanças chegam à produção.', 'A plataforma oferece caminhos aprovados, com observabilidade e recuperação desde o início.'],
];

const gate = `step Refinar {
    proposta = Refinador.run(prompt: "Refine a demanda: \${demanda}")
}

step Aprovar {
    if (!aprovado) {
        pause("PM, Steward e SME revisam a proposta")
    }
}`;

export default function Home(): ReactNode {
  return (
    <Layout title="Da ideia à operação" description="HLP é uma metodologia de engenharia de software que combina IA governada, low-code e plataforma.">
      <main className={s.home}>
        <header className={s.hero}>
          <h1>Da ideia à&nbsp;operação.</h1>
          <div>
            <p>A HLP é uma metodologia de engenharia de software para times que constroem com IA. Cada etapa tem quem responde por ela e deixa um artefato que pode ser auditado.</p>
            <div className={s.acoes}>
              <Link className={s.primario} to="/docs/intro">Conhecer a metodologia</Link>
              <Link className={s.secundario} to="/docs/instancia/configurar">Configurar uma instância</Link>
            </div>
          </div>
        </header>

        <section className={s.ciclo} aria-label="Ciclo de ponta a ponta"><Ciclo />
          <p>O ciclo parte das cinco atividades de Pressman e Maxim, referência clássica da engenharia de software. <Link to="/docs/fundamentos/pressman">Ver a base da HLP</Link></p>
        </section>

        <section className={s.case}>
          <div>
            <h2>A Portabilidade de Entrada foi construída com a HLP.</h2>
            <p>A primeira squad HLP concluiu o escopo priorizado com 3 pessoas dedicadas, mais PM e SME compartilhados. Agora, o case está em validação para produção.</p>
            <Link className={s.escuro} to="/docs/cases/portabilidade-de-entrada">Ver o case completo</Link>
          </div>
          <dl>
            <div><dt>features priorizadas ativadas</dt><dd>8 de 8</dd></div>
            <div><dt>semanas de construção</dt><dd>8</dd></div>
            <div><dt>horas do time dedicado, frente a 1.760 h estimadas para uma squad tradicional. Não inclui PM e SME</dt><dd>960 h</dd></div>
          </dl>
        </section>

        <section className={s.secao}>
          <h2>A IA acelera a escrita. A engenharia precisa acompanhar.</h2>
          <div className={s.mudancas}>
            {mudancas.map(([antes, depois]) => <div key={antes}><p>{antes}</p><p>{depois}</p></div>)}
          </div>
          <Link to="/docs/fundamentos/era-da-ia">Ler a visão de engenharia na era da IA</Link>
        </section>

        <section className={s.secao}>
          <h2>Três pilares, um método</h2>
          <div className={s.pilares}>
            {pilares.map((p) => (
              <Link key={p.letra} to={p.para} className={s.pilar}>
                <span className={s.letra} aria-hidden="true">{p.letra}</span>
                <strong>{p.nome}</strong>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={s.secao}>
          <h2>O Senpai prepara. O Radahn constrói.</h2>
          <div className={s.ferramentas}>
            {ferramentas.map((f) => (
              <Link key={f.nome} to={f.para} className={s.pilar}>
                <strong>{f.nome}</strong>
                <h3>{f.titulo}</h3>
                <p>{f.texto}</p>
              </Link>
            ))}
          </div>
          <Link to="/docs/execucao/visao-geral">Ver a cadeia de execução</Link>
        </section>

        <section className={`${s.secao} ${s.duas}`}>
          <div>
            <h2>O agente propõe.<br />Uma pessoa aprova.</h2>
            <p>O MHL é o motor dos workflows de IA. Ele executa os fluxos do Senpai e conduz o trabalho com o Radahn-Agent. Nele, o ponto de aprovação faz parte do programa. O fluxo para, registra o motivo e só continua quando alguém decide.</p>
            <Link to="/docs/execucao/mhl">Ver o exemplo completo, com testes</Link>
          </div>
          <CodeBlock language="js" title="discovery.mh">{gate}</CodeBlock>
        </section>

        <section className={s.secao}>
          <h2>Um squad pequeno, com apoio de especialistas</h2>
          <p className={s.lead}>Quem constrói software não carrega infraestrutura nem engenharia de dados. Essas capacidades existem antes da demanda e atendem vários squads.</p>
          <DiagramaSquads />
          <Link to="/docs/instancia/papeis">Ver papéis e premissas</Link>
        </section>

        <section className={s.secao}>
          <h2>A segunda squad já começou</h2>
          <p className={s.lead}>O SRO aplica a HLP a uma exigência regulatória da Susep. A squad entregou a base de dados na primeira sprint e passou a validar as ferramentas de construção.</p>
          <Link to="/docs/cases/sro">Acompanhar o case do SRO</Link>
        </section>

      </main>
    </Layout>
  );
}
