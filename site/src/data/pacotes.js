// O pacote mais novo de cada sistema. A página inicial e a área de download
// leem daqui. Os sistemas podem estar em versões diferentes: cada pacote diz a
// sua, e o arquivo fica em static/downloads/<versão>/.
// Para uma versão nova: copie os arquivos de dist/ para static/downloads/<versão>/
// e atualize esta lista (tamanho em MB decimais, SHA-256 do SHA256SUMS).

export const VERSAO = '0.3.9';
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
    arquivo: 'Senpai-0.3.9-windows-x64.zip',
    versao: '0.3.9',
    formato: '.zip',
    tamanho: '21,6 MB',
    sha256: 'e2ea1e2494d1facde5d3157d22a7f92cdb440959337b764c844850a62fcf87c2',
    disponivel: true,
  },
  {
    id: 'windows-arm64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'ARM64',
    para: 'Windows 11 em PC ARM (Snapdragon)',
    arquivo: 'Senpai-0.3.9-windows-arm64.zip',
    versao: '0.3.9',
    formato: '.zip',
    tamanho: '20,5 MB',
    sha256: '7a5c27d0dae67b3003dc24acbca6332a5dbe4a56422cb9df54acac35f7e44cd1',
    disponivel: true,
  },
  {
    id: 'macos-arm64',
    icone: 'notebook',
    sistema: 'macOS',
    arq: 'Apple Silicon',
    para: 'Mac com chip M1 ou mais novo',
    arquivo: 'Senpai-0.3.9-macos-arm64.dmg',
    versao: '0.3.9',
    formato: '.dmg',
    tamanho: '19,8 MB',
    sha256: '5b377c88fb1472430630fa3b98fd9d14d20f98507ced0f8e76540bbe58dc7a71',
    disponivel: true,
  },
  {
    id: 'linux-x64',
    icone: 'terminal',
    sistema: 'Linux',
    arq: 'x64',
    para: 'glibc 2.34 ou mais nova (Red Hat 9)',
    arquivo: 'Senpai-0.3.9-linux-x64.tar.gz',
    versao: '0.3.9',
    formato: '.tar.gz',
    tamanho: '100 MB',
    sha256: '67e38e0a2cd8fbdff1119dc2c503cf1e9bb068456f79b44255d768d6455b7985',
    disponivel: true,
  },
];
