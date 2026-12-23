# Documentação do Senpai

Site de documentação do Senpai 0.3.10, feito com [Docusaurus](https://docusaurus.io/).

```sh
npm ci
npm start       # servidor local em http://localhost:3000/senpai/
npm run build   # site estático em build/
```

| Caminho | Conteúdo |
| --- | --- |
| `docs/` | As páginas, em Markdown. A ordem da barra lateral fica em `sidebars.js`. |
| `src/pages/index.js` | A página inicial. |
| `static/apresentacao/index.html` | A apresentação animada exibida na página inicial. |
| `static/img/telas/` | Capturas de tela usadas nas páginas, com `<Tela src="…" legenda="…" />`. |
| `static/downloads/` | O caso de exemplo da reserva de salas, em zip. |
