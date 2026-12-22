// Pacotes da versão atual. A página inicial e a área de download leem daqui.
// Para uma versão nova: copie os arquivos de dist/ para static/downloads/<versão>/
// e atualize esta lista (tamanho em MB decimais, SHA-256 do SHA256SUMS).

export const VERSAO = '0.3.7';
export const DATA = '22/12/2026';
export const PASTA = `/downloads/${VERSAO}`;

export const PACOTES = [
  {
    id: 'windows-x64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'x64',
    para: 'Windows 10 ou 11, PC comum',
    arquivo: 'Senpai-0.3.7-windows-x64.zip',
    formato: '.zip',
    tamanho: '21,5 MB',
    sha256: '34074d9ec69d674f7f3e66170b2b863953dd08c79d4b7ab69178c7f630bcde41',
    disponivel: true,
  },
  {
    id: 'windows-arm64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'ARM64',
    para: 'Windows 11 em PC ARM (Snapdragon)',
    arquivo: 'Senpai-0.3.7-windows-arm64.zip',
    formato: '.zip',
    tamanho: '20,4 MB',
    sha256: 'd100ff00ca27e985977e33e26baf287a611eca61c5a0bac335505f6534460708',
    disponivel: true,
  },
  {
    id: 'macos-arm64',
    icone: 'notebook',
    sistema: 'macOS',
    arq: 'Apple Silicon',
    para: 'Mac com chip M1 ou mais novo',
    arquivo: 'Senpai-0.3.7-macos-arm64.dmg',
    formato: '.dmg',
    tamanho: '19,8 MB',
    sha256: 'a06ef7d3bedd2bc94eb03fb9049071e5e50e55586a624026ad108a5f4cdad35d',
    disponivel: true,
  },
  {
    id: 'linux-x64',
    icone: 'terminal',
    sistema: 'Linux',
    arq: 'x64',
    para: 'glibc 2.34 ou mais nova (Red Hat 9)',
    arquivo: 'Senpai-0.3.7-linux-x64.tar.gz',
    formato: '.tar.gz',
    tamanho: '99,9 MB',
    sha256: '02741740712e5bf09886565c23eefe637acf02c75ca10b3b73cdd56d9974c386',
    disponivel: true,
  },
];
