# Changelog

Todas as mudanças relevantes deste projeto são registradas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [2.0.0] — 2026-12-14

### Alterado
- Remodelação completa com a identidade do aurondigital.com.br: grafite e dourado, logo "AD", Montserrat e Inter, tema escuro padrão com alternância para o claro.
- Design system (`main.css`) e scripts (`main.js`, `effects.js`, `hero.js`) reaproveitados do repositório `site-aurondigital`.
- Portal reposicionado como canal técnico, sem repetir o conteúdo comercial do aurondigital.com.br.
- Contato com WhatsApp e e-mail oficiais e formulário que abre o WhatsApp.
- Brand book, arquitetura e mapa do site atualizados.

### Removido
- CSS e JS da identidade azul/ciano anterior, ícones e imagem OG antigos.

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
