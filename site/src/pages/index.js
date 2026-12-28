import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Icone from '@site/src/components/Icone';
import {PACOTES} from '@site/src/data/pacotes';
import styles from './index.module.css';

const ETAPAS = [
  {
    n: '01',
    icone: 'inbox',
    titulo: 'Fontes',
    texto: 'PDFs, atas, links, transcrições e o repositório atual entram como contexto do projeto.',
    to: '/docs/funcionalidades/documentos',
  },
  {
    n: '02',
    icone: 'camadas',
    titulo: 'Arquitetura',
    texto: 'O desenho C4 nasce das fontes, com requisitos, atributos de qualidade, ADRs e contratos.',
    to: '/docs/funcionalidades/arquitetura',
  },
  {
    n: '03',
    icone: 'lista',
    titulo: 'Backlog',
    texto: 'Features e histórias com critérios de aceite e um plano de implementação para cada uma.',
    to: '/docs/funcionalidades/backlog',
  },
  {
    n: '04',
    icone: 'pacote',
    titulo: 'Handoff',
    texto: 'Revise a prontidão e exporte especificações, contratos e planos para quem vai implementar.',
    to: '/docs/funcionalidades/handoff',
  },
];

const RECURSOS = [
  {
    icone: 'tela',
    titulo: 'O Dot, no topo da tela',
    texto:
      'Um clique no Senpai e o projeto desce do topo da tela: visão geral, documentos, requisitos, arquitetura e backlog, com o próximo passo sempre à vista.',
    to: '/docs/funcionalidades/dot',
    imagem: '/img/telas/dot-visao-geral.webp',
    grande: true,
  },
  {
    icone: 'inbox',
    titulo: 'Arraste. Solte. Pronto.',
    texto: 'Markdown, Word, PDF, transcrições e repositórios entram numa fila de leitura que avisa o que está acontecendo.',
    to: '/docs/funcionalidades/documentos',
  },
  {
    icone: 'camadas',
    titulo: 'Arquitetura C4',
    texto: 'Contexto, contêineres, componentes, visões dinâmicas, DER, mapa de contextos e as lacunas que faltam responder.',
    to: '/docs/funcionalidades/arquitetura',
  },
  {
    icone: 'documento',
    titulo: 'Toda mudança tem origem e guardião',
    texto:
      'Requisitos, atributos de qualidade, ADRs e contratos. Cada sugestão mostra quem pediu e qual regra protege; você aplica ou descarta.',
    to: '/docs/funcionalidades/requisitos-e-decisoes',
    imagem: '/img/telas/dot-requisitos.webp',
    grande: true,
  },
  {
    icone: 'lista',
    titulo: 'Backlog com critério',
    texto: 'Só vira backlog quando está pronto. O Senpai mostra o que bloqueia e o que é recomendado, com o atalho para resolver.',
    to: '/docs/funcionalidades/backlog',
  },
  {
    icone: 'ramo',
    titulo: 'Evoluir um sistema existente',
    texto: 'O código mostra o que já existe e os documentos trazem a mudança. O mapa de impacto cita o trecho de cada regra.',
    to: '/docs/comecar/evoluir-um-sistema',
  },
  {
    icone: 'chat',
    titulo: 'Converse com o projeto',
    texto: 'Pergunte e o projeto responde. Escolha o agente, o modelo e o esforço, e veja quanto do limite já foi usado.',
    to: '/docs/funcionalidades/chat-e-ideias',
  },
  {
    icone: 'atividade',
    titulo: 'Cada token e centavo à vista',
    texto: 'Execuções, taxa de sucesso, duração, chamadas de LLM, tokens e custo por projeto e por tipo de execução.',
    to: '/docs/funcionalidades/logs-e-custos',
  },
  {
    icone: 'pacote',
    titulo: 'Handoff para a equipe',
    texto: 'Revise a prontidão das histórias e exporte o pacote com especificações, contratos e planos.',
    to: '/docs/funcionalidades/handoff',
  },
  {
    icone: 'sino',
    titulo: 'O Dot avisa. Você decide.',
    texto: 'Processando, falhou ou arquivo repetido: cada aviso chega no topo do Dot com a ação certa ao lado.',
    to: '/docs/funcionalidades/dot#os-avisos-no-topo',
  },
  {
    icone: 'chip',
    titulo: 'O agente que você já usa',
    texto: 'Codex, Claude, Devin, Antigravity ou Copilot, pelo CLI instalado no seu computador.',
    to: '/docs/configuracao/agentes',
  },
  {
    icone: 'tomada',
    titulo: 'Servidores MCP',
    texto: 'Consulte as ferramentas da empresa nas Ideias, com qualquer agente. Um teste mostra se cada servidor responde.',
    to: '/docs/configuracao/mcp-skills-stacks',
  },
  {
    icone: 'pasta',
    titulo: 'Vários projetos, versionados',
    texto: 'Troque de projeto num clique, importe, exporte e guarde o projeto num repositório Git.',
    to: '/docs/funcionalidades/projetos',
  },
];

const NOVIDADES = [
  {
    titulo: 'Dúvidas avaliadas antes do backlog',
    texto:
      'Cada dúvida que os documentos deixaram em aberto vira um cartão: responder, seguir sem resposta ou dizer que não é uma dúvida. Sim e Não resolvem com um clique, e o contexto aparece no próprio cartão.',
  },
  {
    titulo: 'Panorama da descoberta e do refinamento',
    texto:
      'Quantas dúvidas cada documento abriu e fechou, onde elas estão, o impacto de avançar sem resposta e as histórias por prontidão, numa tela só.',
  },
  {
    titulo: 'Da 0.3.13: a pergunta do agente como formulário',
    texto:
      'Nas Ideias, cada pergunta vem num cartão com respostas para marcar e um campo de texto livre. Decida você e Chega de perguntas, resumir encerram o ciclo quando você quiser.',
  },
  {
    titulo: 'Da 0.3.12: servidores MCP com qualquer agente',
    texto:
      'Digite / nas Ideias para escolher uma ferramenta, ou marque um servidor para o agente decidir. O Senpai faz cada consulta e pede a sua permissão antes de uma ação que pode alterar dados.',
  },
  {
    titulo: 'Da 0.3.11: sugestões que dizem quem protege',
    texto:
      'O cartão de uma sugestão do desenho mostra o elemento e o documento que o protege. Remoções de um mesmo pedido viram um cartão só, com Aplicar e Descartar para todas.',
  },
];


function Hero() {
  const {siteConfig} = useDocusaurusContext();
  const versao = siteConfig.customFields.versao;
  const apresentacao = useBaseUrl('/apresentacao/?auto');

  return (
    <header className={styles.hero}>
      <div className={styles.heroBrilho} aria-hidden="true" />
      <div className={styles.heroGrade} aria-hidden="true" />

      <div className={styles.palco}>
        <iframe
          className={styles.apresentacao}
          src={apresentacao}
          title="Apresentação animada do Senpai"
          allow="fullscreen"
          allowFullScreen
          loading="eager"
        />
        <p className={styles.apresentacaoNota}>
          A apresentação roda em loop. Use a barra de baixo dela para pausar, voltar, pular de cena ou ver em tela cheia.
        </p>
      </div>

      <div className={clsx('container', styles.heroConteudo)}>
        <Link className={styles.selo} to="/docs/referencia/novidades">
          <span className={styles.seloPonto} />
          Versão {versao} · Windows, Mac e Linux
          <Icone nome="seta" tamanho={14} />
        </Link>

        <h1 className={styles.heroTitulo}>
          Um arquiteto de software
          <br />
          que mora no seu <span className={styles.destaque}>notch</span>.
        </h1>

        <p className={styles.heroTexto}>
          O Senpai transforma documentos e repositórios em arquitetura C4 e em um backlog de histórias com critérios de
          aceite, contratos e planos de implementação, prontos para o handoff.
        </p>

        <div className={styles.acoes}>
          <Link className={styles.botaoPrincipal} to="/docs/comecar/primeiros-passos">
            Começar agora
            <Icone nome="seta" tamanho={18} />
          </Link>
          <Link className={styles.botaoSecundario} to="/docs/comecar/download">
            <Icone nome="baixar" tamanho={18} />
            Baixar a {versao}
          </Link>
        </div>
      </div>
    </header>
  );
}

function Fluxo() {
  return (
    <section id="fluxo" className={styles.secao}>
      <div className="container">
        <div className={styles.cabecalho}>
          <span className={styles.rotulo}>O fluxo</span>
          <h2>Da fonte ao handoff.</h2>
          <p>
            Quatro etapas, sempre na mesma ordem. A <b>Visão geral</b> mostra em qual delas o projeto está e qual é o
            próximo passo, com o botão que o executa.
          </p>
        </div>
        <ol className={styles.etapas}>
          {ETAPAS.map((e) => (
            <li key={e.n}>
              <Link to={e.to} className={styles.etapa}>
                <span className={styles.etapaTopo}>
                  <span className={styles.etapaIcone}>
                    <Icone nome={e.icone} tamanho={22} />
                  </span>
                  <span className={styles.etapaNumero}>{e.n}</span>
                </span>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Recursos() {
  return (
    <section id="funcionalidades" className={clsx(styles.secao, styles.secaoRecursos)}>
      <div className="container">
        <div className={styles.cabecalho}>
          <span className={styles.rotulo}>Funcionalidades</span>
          <h2>Tudo o que o Senpai faz, e onde fica.</h2>
          <p>Cada cartão leva ao guia da funcionalidade, com o caminho dos cliques e o que esperar de cada tela.</p>
        </div>
        <div className={styles.bento}>
          {RECURSOS.map((r) => (
            <Recurso key={r.titulo} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Recurso({icone, titulo, texto, to, imagem, grande}) {
  const src = useBaseUrl(imagem || '/');
  return (
    <Link to={to} className={clsx(styles.cartao, grande && styles.cartaoGrande)}>
      <div className={styles.cartaoTexto}>
        <span className={styles.cartaoIcone}>
          <Icone nome={icone} tamanho={20} />
        </span>
        <h3>{titulo}</h3>
        <p>{texto}</p>
        <span className={styles.cartaoMais}>
          Ver como usar <Icone nome="seta" tamanho={14} />
        </span>
      </div>
      {imagem && (
        <div className={styles.cartaoImagem}>
          <img src={src} alt="" loading="lazy" decoding="async" />
        </div>
      )}
    </Link>
  );
}

function Novidades() {
  const {siteConfig} = useDocusaurusContext();
  const versao = siteConfig.customFields.versao;
  return (
    <section id="novidades" className={styles.secao}>
      <div className={clsx('container', styles.novidades)}>
        <div className={styles.novidadesIntro}>
          <span className={styles.rotulo}>Novo na {versao}</span>
          <h2>As dúvidas, avaliadas antes do backlog.</h2>
          <p>
            Na {versao}, a aba Ideias consulta servidores MCP locais e remotos com qualquer agente. No Windows, a área de
            trabalho deixa a barra de tarefas à vista. O motor agora é o mhl v3.12.1.
          </p>
          <Link className={styles.botaoSecundario} to="/docs/referencia/novidades">
            Todas as novidades
            <Icone nome="seta" tamanho={16} />
          </Link>
        </div>
        <ul className={styles.novidadesLista}>
          {NOVIDADES.map((n) => (
            <li key={n.titulo}>
              <span className={styles.novidadeMarca} aria-hidden="true" />
              <div>
                <h3>{n.titulo}</h3>
                <p>{n.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Baixar() {
  const {siteConfig} = useDocusaurusContext();
  const versao = siteConfig.customFields.versao;
  return (
    <section id="baixar" className={clsx(styles.secao, styles.secaoBaixar)}>
      <div className="container">
        <div className={styles.cabecalho}>
          <span className={styles.rotulo}>Baixar</span>
          <h2>Um pacote para cada computador.</h2>
          <p>
            Sem conta e sem chave de ativação. Você cria, abre, importa e exporta projetos mesmo antes de configurar um
            agente de IA.
          </p>
        </div>
        <div className={styles.pacotes}>
          {PACOTES.map((p) => (
            <Link key={p.arquivo} to="/docs/comecar/download" className={styles.pacote}>
              <span className={styles.pacoteIcone}>
                <Icone nome={p.icone} tamanho={22} />
              </span>
              <span className={styles.pacoteSistema}>
                {p.sistema} <small>{p.arq}</small>
              </span>
              <span className={styles.pacotePara}>{p.para}</span>
              <code className={styles.pacoteArquivo}>{p.arquivo}</code>
              <span className={styles.pacoteTamanho}>{p.tamanho}</span>
            </Link>
          ))}
        </div>
        <p className={styles.pacotesNota}>
          Os pacotes estão na <Link to="/docs/comecar/download">área de download</Link>, com o SHA-256 de cada
          um. Eles não têm assinatura de desenvolvedor: o guia de{' '}
          <Link to="/docs/comecar/instalacao">instalação</Link> mostra como abrir na primeira vez.
        </p>
      </div>
    </section>
  );
}

function Chamada() {
  return (
    <section className={styles.chamada}>
      <div className={clsx('container', styles.chamadaConteudo)}>
        <img src={useBaseUrl('/img/logo-512.png')} alt="" className={styles.chamadaLogo} />
        <h2>Pronto para o primeiro projeto?</h2>
        <p>Em poucos minutos você solta os primeiros documentos e vê o desenho C4 nascer.</p>
        <div className={styles.acoes}>
          <Link className={styles.botaoPrincipal} to="/docs/comecar/primeiros-passos">
            Primeiros passos
            <Icone nome="seta" tamanho={18} />
          </Link>
          <Link className={styles.botaoSecundario} to="/docs/intro">
            Ler a documentação
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Um arquiteto de software que mora no seu notch"
      description="Documentação do Senpai: transforme documentos e repositórios em arquitetura C4, backlog e handoff.">
      <Hero />
      <main>
        <Fluxo />
        <Recursos />
        <Novidades />
        <Baixar />
        <Chamada />
      </main>
    </Layout>
  );
}
