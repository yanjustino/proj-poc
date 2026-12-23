// O pacote mais novo de cada sistema. A página inicial e a área de download
// leem daqui. Os sistemas podem estar em versões diferentes: cada pacote diz a
// sua, e o arquivo fica em static/downloads/<versão>/.
// Para uma versão nova: copie os arquivos de dist/ para static/downloads/<versão>/
// e atualize esta lista (tamanho em MB decimais, SHA-256 do SHA256SUMS).

export const VERSAO = '0.3.10';
export const DATA = '23/12/2026';

// Onde o arquivo do pacote fica no site.
export const caminhoDo = (p) => `/downloads/${p.versao}/${p.arquivo}`;

export const PACOTES = [
  {
    id: 'windows-x64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'x64',
    para: 'Windows 10 ou 11, PC comum',
    arquivo: 'Senpai-0.3.10-windows-x64.zip',
    versao: '0.3.10',
    formato: '.zip',
    tamanho: '21,7 MB',
    sha256: '11ded394c4b2d2643eda523bba500a88b941add436a6cd1092b4367c0988ddab',
    disponivel: true,
  },
  {
    id: 'windows-arm64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'ARM64',
    para: 'Windows 11 em PC ARM (Snapdragon)',
    arquivo: 'Senpai-0.3.10-windows-arm64.zip',
    versao: '0.3.10',
    formato: '.zip',
    tamanho: '20,6 MB',
    sha256: 'ea22030672367fd06b658cd62691f6b5b06fb71c5e3221ba47d46661d3a906ce',
    disponivel: true,
  },
  {
    id: 'macos-arm64',
    icone: 'notebook',
    sistema: 'macOS',
    arq: 'Apple Silicon',
    para: 'Mac com chip M1 ou mais novo',
    arquivo: 'Senpai-0.3.10-macos-arm64.dmg',
    versao: '0.3.10',
    formato: '.dmg',
    tamanho: '19,9 MB',
    sha256: '2d990ca0a0bdb47e50c27c56c805ed5dbaca28618a94308f37a4b6ec465196ad',
    disponivel: true,
  },
  {
    id: 'linux-x64',
    icone: 'terminal',
    sistema: 'Linux',
    arq: 'x64',
    para: 'glibc 2.34 ou mais nova (Red Hat 9)',
    arquivo: 'Senpai-0.3.10-linux-x64.tar.gz',
    versao: '0.3.10',
    formato: '.tar.gz',
    tamanho: '100 MB',
    sha256: '04728d30287303b732e6b65121e50f8aab52d7cb69d0e339dac14b76210d589c',
    disponivel: true,
  },
];
