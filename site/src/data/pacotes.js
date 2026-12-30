// O pacote mais novo de cada sistema. A página inicial e a área de download
// leem daqui. Os sistemas podem estar em versões diferentes: cada pacote diz a
// sua, e o arquivo fica em static/downloads/<versão>/.
// Para uma versão nova: copie os arquivos de dist/ para static/downloads/<versão>/
// e atualize esta lista (tamanho em MB decimais, SHA-256 do SHA256SUMS). No
// Windows, `instalador` é o -setup.exe da mesma versão.

export const VERSAO = '0.3.16';
export const DATA = '30/12/2026';

// Onde o arquivo do pacote fica no site.
export const caminhoDo = (p, arquivo = p.arquivo) => `/downloads/${p.versao}/${arquivo}`;

export const PACOTES = [
  {
    id: 'windows-x64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'x64',
    para: 'Windows 10 ou 11, PC comum',
    arquivo: 'Senpai-0.3.16-windows-x64.zip',
    versao: '0.3.16',
    formato: '.zip',
    tamanho: '24,5 MB',
    sha256: '4d9d9cf87d4d715962cd107a1d55fa55c5b918e783cceaebe0c84e0475c40408',
    disponivel: true,
    instalador: {
      arquivo: 'Senpai-0.3.16-windows-x64-setup.exe',
      tamanho: '19,8 MB',
      sha256: '18d7c61e6ecde0d250d078ff51e0912d40aae54310130f7034a4495cd339d55e',
    },
  },
  {
    id: 'windows-arm64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'ARM64',
    para: 'Windows 11 em PC ARM (Snapdragon)',
    arquivo: 'Senpai-0.3.16-windows-arm64.zip',
    versao: '0.3.16',
    formato: '.zip',
    tamanho: '23,2 MB',
    sha256: 'b8e78900532025251ea13344a8434423a8e456c1542543f3794a9a21e17c200b',
    disponivel: true,
    instalador: {
      arquivo: 'Senpai-0.3.16-windows-arm64-setup.exe',
      tamanho: '18,2 MB',
      sha256: 'abed7affad685fafa6a19ddffd0f2be26ce9b294ebb8c22222d5948eaeef8173',
    },
  },
  {
    id: 'macos-arm64',
    icone: 'notebook',
    sistema: 'macOS',
    arq: 'Apple Silicon',
    para: 'Mac com chip M1 ou mais novo',
    arquivo: 'Senpai-0.3.16-macos-arm64.dmg',
    versao: '0.3.16',
    formato: '.dmg',
    tamanho: '22,5 MB',
    sha256: 'e4be7af87c97499e99c1b68ff812b68dcb37dd3d0027215e2d4f1a279af23bdf',
    disponivel: true,
  },
  {
    id: 'linux-x64',
    icone: 'terminal',
    sistema: 'Linux',
    arq: 'x64',
    para: 'glibc 2.34 ou mais nova (Red Hat 9)',
    arquivo: 'Senpai-0.3.16-linux-x64.tar.gz',
    versao: '0.3.16',
    formato: '.tar.gz',
    tamanho: '102,6 MB',
    sha256: '9d51e4398276a4e65631aa60331b79742ea6b29d8df0bc63586dd3d2ec6e20db',
    disponivel: true,
  },
];
