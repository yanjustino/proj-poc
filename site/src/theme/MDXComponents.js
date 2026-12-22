// Deixa <Tela /> e <Icone /> disponíveis em qualquer página de documentação,
// sem import.
import MDXComponents from '@theme-original/MDXComponents';
import Tela from '@site/src/components/Tela';
import Icone from '@site/src/components/Icone';

export default {
  ...MDXComponents,
  Tela,
  Icone,
};
