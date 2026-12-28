# Documentação da HLP

Site em Docusaurus. Requer Node.js 20 ou superior.

```bash
npm ci
npm start          # desenvolvimento, sem busca
npm run build      # gera build/
npm run serve      # serve build/, com busca
npm run typecheck
```

Para publicar, defina `SITE_URL` e, se o site ficar em um subcaminho, `BASE_URL`:

```bash
SITE_URL=https://exemplo.com BASE_URL=/hlp/ npm run build
```

| Caminho | Conteúdo |
| --- | --- |
| `docs/` | Páginas da documentação |
| `src/data/hlp.ts` | Etapas, papéis e responsabilidades usados nos componentes |
| `src/components/diagramas/` | Diagramas em React, com ícones Lucide |
| `src/pages/index.tsx` | Página inicial |
| `static/exemplos/discovery.mh` | Exemplo de MHL. Mantenha igual ao trecho em `docs/execucao/mhl.md` |
