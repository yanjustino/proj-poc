// O pacote mais novo de cada sistema. A página inicial e a área de download
// leem daqui. Os sistemas podem estar em versões diferentes: cada pacote diz a
// sua, e o arquivo fica em static/downloads/<versão>/.
// Para uma versão nova: copie os arquivos de dist/ para static/downloads/<versão>/
// e atualize esta lista (tamanho em MB decimais, SHA-256 do SHA256SUMS).

export const VERSAO = '0.3.13';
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
    arquivo: 'Senpai-0.3.13-windows-x64.zip',
    versao: '0.3.13',
    formato: '.zip',
    tamanho: '24,4 MB',
    sha256: 'e340be4b63c61952fe816975b8afbc6ed50adf2be04efe816dd7283a70cbb50d',
    disponivel: true,
  },
  {
    id: 'windows-arm64',
    icone: 'monitor',
    sistema: 'Windows',
    arq: 'ARM64',
    para: 'Windows 11 em PC ARM (Snapdragon)',
    arquivo: 'Senpai-0.3.13-windows-arm64.zip',
    versao: '0.3.13',
    formato: '.zip',
    tamanho: '23,0 MB',
    sha256: 'ca326a9de6d9c1942033ee147ef670c081c4d6efa232be8a58db44a920a1897a',
    disponivel: true,
  },
  {
    id: 'macos-arm64',
    icone: 'notebook',
    sistema: 'macOS',
    arq: 'Apple Silicon',
    para: 'Mac com chip M1 ou mais novo',
    arquivo: 'Senpai-0.3.13-macos-arm64.dmg',
    versao: '0.3.13',
    formato: '.dmg',
    tamanho: '22,4 MB',
    sha256: 'd5bfe6a19e0dfd1725fef71eb96c6f478acad7073ea568927979e2cd428badc8',
    disponivel: true,
  },
  {
    id: 'linux-x64',
    icone: 'terminal',
    sistema: 'Linux',
    arq: 'x64',
    para: 'glibc 2.34 ou mais nova (Red Hat 9)',
    arquivo: 'Senpai-0.3.13-linux-x64.tar.gz',
    versao: '0.3.13',
    formato: '.tar.gz',
    tamanho: '102,5 MB',
    sha256: 'ef21e251b242b35cc2cb7b94b2e4aa6ff667308951277740ef41ac8dcf055974',
    disponivel: true,
  },
];
