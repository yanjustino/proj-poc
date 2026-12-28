import MDXComponents from '@theme-original/MDXComponents';
import * as diagramas from '../components/diagramas';

// Os diagramas ficam disponíveis em todas as páginas, sem import.
export default {...MDXComponents, ...diagramas};
