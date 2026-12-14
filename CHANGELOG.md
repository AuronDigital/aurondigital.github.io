# Changelog

Todas as mudanças relevantes deste projeto são registradas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [1.1.0] — 2026-12-14

### Adicionado
- Páginas Empresa, Soluções, Blog e Contato (antes vazias) e página 404.
- Estilos da seção Sobre (`components/about.css`), componentes compartilhados (`components/page.css`) e rodapé (`components/footer.css`).
- Estado aberto do menu mobile, fechamento por clique no link ou tecla Esc.
- Favicon SVG, ícones do manifest e imagem Open Graph (1200×630).
- Conteúdo de `robots.txt`, `sitemap.xml` e `manifest.json`.

### Corrigido
- Link para `about.css` inexistente no `index.html`.
- `og:image` com caminho relativo e arquivo inexistente.
- `.section-badge` sem estilo.
- Indicadores do hero fora do container e itens do menu desalinhados.

### Removido
- `assets/css/style.css` (layout antigo, não utilizado).
- `assets/img/auron-logo.png` (4,9 MB, não utilizado).
- Arquivo `LICENSE` vazio duplicado (conteúdo de `LICENSE.md` passou para `LICENSE`).

## [1.0.0]

### Adicionado
- Estrutura inicial: header, hero e seção de soluções.
