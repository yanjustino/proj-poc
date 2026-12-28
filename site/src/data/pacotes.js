// O pacote mais novo de cada sistema. A página inicial e a área de download
// leem daqui. Os sistemas podem estar em versões diferentes: cada pacote diz a
// sua, e o arquivo fica em static/downloads/<versão>/.
// Para uma versão nova: copie os arquivos de dist/ para static/downloads/<versão>/
// e atualize esta lista (tamanho em MB decimais, SHA-256 do SHA256SUMS).

export const VERSAO = '0.3.14';
export const DATA = '28/12/2026';

// Onde o arquivo do pacote fica no site.
export const caminhoDo = (p) => `/downloads/${p.versao}/${p.arquivo}`;

export const PACOTES = [
  {
    id: 'windows-x64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'x64',
    para: 'Windows 10 ou 11, PC comum',
    arquivo: 'Senpai-0.3.14-windows-x64.zip',
    versao: '0.3.14',
    formato: '.zip',
    tamanho: '24,4 MB',
    sha256: 'df846e3bc6a0cf18c53c2ed3db496c274c95e990cd83e96e80ea111ff31b72ac',
    disponivel: true,
  },
  {
    id: 'windows-arm64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'ARM64',
    para: 'Windows 11 em PC ARM (Snapdragon)',
    arquivo: 'Senpai-0.3.14-windows-arm64.zip',
    versao: '0.3.14',
    formato: '.zip',
    tamanho: '23,1 MB',
    sha256: '4e381dbfae86d14abc977c8d020a9a08f8bde16806608e22fb5962edfd91281e',
    disponivel: true,
  },
  {
    id: 'macos-arm64',
    icone: 'notebook',
    sistema: 'macOS',
    arq: 'Apple Silicon',
    para: 'Mac com chip M1 ou mais novo',
    arquivo: 'Senpai-0.3.14-macos-arm64.dmg',
    versao: '0.3.14',
    formato: '.dmg',
    tamanho: '22,4 MB',
    sha256: '2977ddda98d7a28853a4adb02419ea31c9323ccc9ff2bf74aa8409b88527d71e',
    disponivel: true,
  },
  {
    id: 'linux-x64',
    icone: 'terminal',
    sistema: 'Linux',
    arq: 'x64',
    para: 'glibc 2.34 ou mais nova (Red Hat 9)',
    arquivo: 'Senpai-0.3.14-linux-x64.tar.gz',
    versao: '0.3.14',
    formato: '.tar.gz',
    tamanho: '102,5 MB',
    sha256: 'aa0d4d11a1a6aed6d8780d6c507bdc7418919fe04ada4e94855030190758e129',
    disponivel: true,
  },
];
