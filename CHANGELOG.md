# Changelog

Todas as mudanças relevantes deste projeto são registradas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [2.0.0] — 2026-12-14

### Mudou
- Site refeito do zero com a identidade nova: logo AD, fundo grafite e dourado da marca.
- Conteúdo alinhado ao site oficial (www.aurondigital.com.br): serviços, Auron Shop, como trabalhamos, sobre, dúvidas e contato.
- Contato por WhatsApp com mensagem já preenchida (o site não guarda dados nem usa cookies).

### Adicionado
- Página da Auron Shop com os recursos do sistema.
- Imagem de compartilhamento e ícones com o logo novo.

### Removido
- Páginas Empresa, Soluções, Blog e Contato: os endereços antigos redirecionam para a seção equivalente da página inicial.
- CSS e JavaScript em vários arquivos (agora `assets/css/site.css` e `assets/js/site.js`) e a pasta `docs/`.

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
