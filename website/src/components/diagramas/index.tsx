import type {CSSProperties, ReactNode} from 'react';
import {
  Blocks, BookOpenCheck, Bot, Boxes, Braces, BriefcaseBusiness, CodeXml, Combine, Compass, Container, Cpu,
  CornerUpLeft, Database, DraftingCompass, FileCheck2, Files, GitBranch, Globe, Hammer, Landmark,
  Layers3, Lightbulb, ListChecks, MessageCircleQuestionMark, MessagesSquare, MoveDown, MoveUp, PackageCheck, Rocket, Route,
  Ruler, SearchCheck, ServerCog, ShieldCheck, SlidersHorizontal, UsersRound, Workflow, type LucideIcon,
} from 'lucide-react';
import s from './diagramas.module.css';

type No = {icone: LucideIcon; titulo: string; texto?: string; destaque?: boolean};
type Retorno = {para: number; rotulo: string};

function Bloco({icone: Icone, forte}: {icone: LucideIcon; forte?: boolean}) {
  return <span className={s.bloco} data-forte={forte || undefined} aria-hidden="true"><Icone strokeWidth={1.75} /></span>;
}

function Figura({rotulo, children}: {rotulo: string; children: ReactNode}) {
  return <figure className={s.figura} aria-label={rotulo}><div className={s.quadro}>{children}</div></figure>;
}

/** Faixa sob o trilho: o motor que sustenta as primeiras `vao` etapas. */
function Motor({n, vao, children}: {n: number; vao: number; children: ReactNode}) {
  return (
    <div className={s.motor} style={{'--n': n, '--vao': vao} as CSSProperties}>
      <p><Workflow aria-hidden="true" strokeWidth={1.75} /><span><strong>MHL, motor dos workflows</strong>{children}</span></p>
    </div>
  );
}

/** Sequência de etapas com arcos de retorno que partem da última. */
function Trilho({nos, retornos = []}: {nos: No[]; retornos?: Retorno[]}) {
  const n = nos.length;
  const colunas = {'--n': n} as CSSProperties;
  return (
    <>
      <ol className={s.trilho} style={colunas}>
        {nos.map((no) => (
          <li key={no.titulo}>
            <Bloco icone={no.icone} forte={no.destaque} />
            <div><strong>{no.titulo}</strong>{no.texto && <span>{no.texto}</span>}</div>
          </li>
        ))}
      </ol>
      {retornos.length > 0 && <div className={s.arcos} style={colunas} aria-hidden="true">
        {retornos.map((r, i) => (
          <div key={r.rotulo} className={s.arco} style={{
            gridColumn: `${r.para + 1} / ${n + 1}`,
            '--vao': n - r.para,
            '--altura': `${40 + i * 40}px`,
            '--desvio': `${((retornos.length - 1) / 2 - i) * 10}px`,
          } as CSSProperties}><span>{r.rotulo}</span></div>
        ))}
      </div>}
      {retornos.length > 0 && <ul className={s.voltas}>
        {retornos.map((r) => (
          <li key={r.rotulo}><CornerUpLeft aria-hidden="true" /><span><b>Volta para {nos[r.para].titulo}:</b> {r.rotulo}</span></li>
        ))}
      </ul>}
    </>
  );
}

export function DiagramaRetorno() {
  return (
    <Figura rotulo="Ciclo HLP com os retornos da operação">
      <Trilho
        nos={[
          {icone: Lightbulb, titulo: 'Oportunidade'},
          {icone: SearchCheck, titulo: 'Discovery'},
          {icone: DraftingCompass, titulo: 'Modelagem'},
          {icone: Hammer, titulo: 'Construção'},
          {icone: ServerCog, titulo: 'Operação', destaque: true},
        ]}
        retornos={[
          {para: 2, rotulo: 'limite da arquitetura'},
          {para: 1, rotulo: 'requisito incompleto'},
          {para: 0, rotulo: 'novo desejo ou valor'},
        ]}
      />
    </Figura>
  );
}

export function DiagramaCadeia() {
  return (
    <Figura rotulo="Cadeia de execução: Senpai, Radahn ou código, Radahn Operator e Kubernetes/EKS, com o MHL como motor">
      <Trilho
        nos={[
          {icone: FileCheck2, titulo: 'Senpai', texto: 'Prepara arquitetura e backlog', destaque: true},
          {icone: Blocks, titulo: 'Radahn ou código', texto: 'Especifica e implementa', destaque: true},
          {icone: PackageCheck, titulo: 'Radahn Operator', texto: 'Prepara a entrega'},
          {icone: Container, titulo: 'Kubernetes/EKS', texto: 'Publica e opera'},
        ]}
        retornos={[{para: 0, rotulo: 'logs, métricas e telemetria'}]}
      />
      <Motor n={4} vao={2}>Executa os workflows do Senpai e conduz o Radahn-Agent</Motor>
    </Figura>
  );
}

export function DiagramaSenpai() {
  return (
    <Figura rotulo="Senpai: das fontes à arquitetura, ao backlog e ao handoff, com o MHL como motor">
      <Trilho nos={[
        {icone: Files, titulo: 'Fontes', texto: 'Documentos e repositórios'},
        {icone: DraftingCompass, titulo: 'Arquitetura', texto: 'C4, requisitos e ADRs', destaque: true},
        {icone: ListChecks, titulo: 'Backlog', texto: 'Features, histórias e planos', destaque: true},
        {icone: PackageCheck, titulo: 'Handoff', texto: 'Pacote para a construção'},
      ]} />
      <Motor n={4} vao={3}>Lê as fontes, atualiza o desenho e gera o backlog</Motor>
    </Figura>
  );
}

export function DiagramaRadahn() {
  return (
    <Figura rotulo="Radahn: do COMO FAZER ao Radahn-Agent, à verificação e ao Radahn Operator, com o MHL como motor">
      <Trilho nos={[
        {icone: Route, titulo: 'COMO FAZER', texto: 'Decisão do Comitê WAR'},
        {icone: Bot, titulo: 'Radahn-Agent', texto: 'Ajuda a escrever o radahn.yaml', destaque: true},
        {icone: SearchCheck, titulo: 'Verificação', texto: 'Revisão por pares e testes'},
        {icone: PackageCheck, titulo: 'Radahn Operator', texto: 'Prepara a implantação', destaque: true},
      ]} />
      <Motor n={4} vao={2}>Conduz o trabalho com o Radahn-Agent</Motor>
    </Figura>
  );
}

export function DiagramaRequisicao() {
  return (
    <Figura rotulo="Radahn: caminho de uma requisição, da entrada à resposta">
      <Trilho nos={[
        {icone: Globe, titulo: 'Requisição', texto: 'Chega a uma rota'},
        {icone: ShieldCheck, titulo: 'Validação', texto: 'Parâmetros e regras'},
        {icone: Workflow, titulo: 'Passos', texto: 'Bancos, APIs e filas', destaque: true},
        {icone: Combine, titulo: 'Agregação', texto: 'Junta e transforma'},
        {icone: Braces, titulo: 'Resposta', texto: 'JSON para quem chamou'},
      ]} />
    </Figura>
  );
}

export function DiagramaCase() {
  return (
    <Figura rotulo="Situação da Portabilidade de Entrada por etapa">
      <Trilho nos={[
        {icone: SearchCheck, titulo: 'Discovery', texto: 'Fora do experimento'},
        {icone: Hammer, titulo: 'Construção', texto: 'Concluída com HLP'},
        {icone: ListChecks, titulo: 'Validação', texto: 'Etapa atual', destaque: true},
        {icone: Rocket, titulo: 'Produção', texto: 'Depois da validação'},
      ]} />
    </Figura>
  );
}

export function DiagramaPressman() {
  const atividades = [
    {icone: MessagesSquare, nome: 'Comunicação', etapas: ['Identificar oportunidade']},
    {icone: ListChecks, nome: 'Planejamento', etapas: ['Explorar e refinar']},
    {icone: DraftingCompass, nome: 'Modelagem', etapas: ['Definir artefatos', 'Modelar no WAR']},
    {icone: Hammer, nome: 'Construção', etapas: ['Construir e entregar']},
    {icone: Rocket, nome: 'Implantação', etapas: ['Implantar e operar']},
  ];
  let n = 0;
  return (
    <Figura rotulo="As cinco atividades de Pressman e Maxim e as seis etapas da HLP">
      <p className={s.faixa}>Atividades de Pressman e Maxim</p>
      <ol className={s.pressman}>
        {atividades.map(({icone: I, nome, etapas}) => (
          <li key={nome} style={{'--vao': etapas.length} as CSSProperties}>
            <div className={s.atividade}><I aria-hidden="true" strokeWidth={1.75} /><strong>{nome}</strong></div>
            <div className={s.etapasHlp}>
              {etapas.map((e) => <span key={e}><b>{++n}</b>{e}</span>)}
            </div>
          </li>
        ))}
      </ol>
      <p className={s.faixa}>Etapas da HLP</p>
      <p className={s.guarda}><strong>Atividades guarda-chuva</strong><span>Riscos, qualidade, revisões, medição e configuração em todo o ciclo</span></p>
    </Figura>
  );
}

/** Placa isométrica: o quadrado local é projetado pela matriz. */
function Placa({icone: Icone, tom}: {icone: LucideIcon; tom: 'claro' | 'laranja' | 'escuro'}) {
  const iso = (dy: number) => `matrix(.866 .5 -.866 .5 100 ${58 + dy})`;
  return (
    <svg className={s.placa} data-tom={tom} viewBox="0 0 200 132" aria-hidden="true">
      {Array.from({length: 15}, (_, i) => (
        <rect key={i} className={s.lado} x="-52" y="-52" width="104" height="104" rx="14" transform={iso(15 - i)} />
      ))}
      <rect className={s.topo} x="-52" y="-52" width="104" height="104" rx="14" transform={iso(0)} />
      <g transform={iso(0)}><Icone x={-25} y={-25} width={50} height={50} strokeWidth={1.6} /></g>
    </svg>
  );
}

export function DiagramaNiveis() {
  const niveis = [
    {icone: Compass, tom: 'claro' as const, titulo: 'Metodologia HLP', texto: 'Princípios, processo e critérios de decisão'},
    {icone: SlidersHorizontal, tom: 'laranja' as const, titulo: 'Instância do processo', texto: 'Papéis, gates, políticas e evidências'},
    {icone: Cpu, tom: 'escuro' as const, titulo: 'Cadeia de execução', texto: 'Senpai, Radahn, Operator e Kubernetes/EKS, com o MHL como motor'},
  ];
  const ligacoes = [
    {desce: 'orienta', sobe: 'resultados e PDCA'},
    {desce: 'entrega decisões', sobe: 'sinais de operação'},
  ];
  return (
    <Figura rotulo="Os três níveis da HLP e o que circula entre eles">
      <ol className={s.niveis}>
        {niveis.map((n, i) => (
          <li key={n.titulo}>
            <Placa icone={n.icone} tom={n.tom} />
            <div className={s.nivel}>
              <strong>{n.titulo}</strong><span>{n.texto}</span>
              {ligacoes[i] && (
                <div className={s.trocas}>
                  <span><MoveDown aria-label="Desce:" />{ligacoes[i].desce}</span>
                  <span data-volta><MoveUp aria-label="Sobe:" />{ligacoes[i].sobe}</span>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Figura>
  );
}

function Ramos({invertido}: {invertido?: boolean}) {
  return (
    <svg className={s.ramos} viewBox="0 0 600 36" preserveAspectRatio="none" aria-hidden="true"
      style={invertido ? {transform: 'scaleY(-1)'} : undefined}>
      <path d="M300 0V36M100 36V18H500V36" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function DiagramaSquads() {
  return (
    <Figura rotulo="Squads HLP apoiados por produto, domínio e capacidades compartilhadas">
      <div className={s.produto}>
        <div><Bloco icone={BriefcaseBusiness} /><p><strong>PM</strong><span>Visão de produto</span></p></div>
        <div><Bloco icone={Landmark} /><p><strong>SME de Portfólio</strong><span>Domínio de negócio</span></p></div>
      </div>
      <Ramos />
      <div className={s.squads}>
        {['Squad 1', 'Squad 2', 'Squad N'].map((nome) => (
          <div key={nome}>
            <strong>{nome}</strong>
            <div className={s.time} aria-hidden="true">
              <Bloco icone={BookOpenCheck} forte /><Bloco icone={CodeXml} /><Bloco icone={CodeXml} />
            </div>
            <span>1 Steward</span><span>2 Developers</span>
          </div>
        ))}
      </div>
      <Ramos invertido />
      <div className={s.base}>
        <div><DraftingCompass aria-hidden="true" /><p><strong>Comitê WAR</strong><span>Decide a arquitetura</span></p></div>
        <div><ServerCog aria-hidden="true" /><p><strong>2 Platform Engineers</strong><span>Sustentam a operação</span></p></div>
        <div><Database aria-hidden="true" /><p><strong>1 Data Engineer</strong><span>Governa os dados</span></p></div>
      </div>
    </Figura>
  );
}

export function DiagramaWar() {
  const membros: No[] = [
    {icone: Layers3, titulo: 'Staff Software Engineers', texto: 'Padrões e viabilidade'},
    {icone: Boxes, titulo: 'Solutions Architects', texto: 'Arquitetura e contratos'},
    {icone: UsersRound, titulo: 'Engineering Managers', texto: 'Capacidade e dependências'},
  ];
  const saidas: No[] = [
    {icone: FileCheck2, titulo: 'Decisão em ADR ou RFC'},
    {icone: Ruler, titulo: 'Padrões definidos'},
    {icone: Route, titulo: 'Caminho de construção'},
  ];
  return (
    <Figura rotulo="O squad leva o problema ao Comitê WAR e sai com o COMO FAZER">
      <div className={s.war}>
        <div className={s.entrada}>
          <Bloco icone={MessageCircleQuestionMark} />
          <strong>O problema</strong><span>O squad traz a demanda de modelagem</span>
        </div>
        <i className={s.seta} aria-hidden="true" />
        <div className={s.comite}>
          <strong>Comitê WAR</strong>
          <ul>{membros.map(({icone: I, titulo, texto}) => (
            <li key={titulo}><I aria-hidden="true" /><p><b>{titulo}</b><span>{texto}</span></p></li>
          ))}</ul>
        </div>
        <i className={s.seta} aria-hidden="true" />
        <div className={s.saida}>
          <strong>O COMO FAZER</strong>
          <ul>{saidas.map(({icone: I, titulo}) => <li key={titulo}><I aria-hidden="true" />{titulo}</li>)}</ul>
          <p><GitBranch aria-hidden="true" />Segue para a construção</p>
        </div>
      </div>
    </Figura>
  );
}
