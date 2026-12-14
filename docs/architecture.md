# Arquitetura do Projeto

## Auron Digital

Versão: 2.0.0

---

# Objetivo

Este documento define os padrões de arquitetura utilizados no desenvolvimento do site institucional da Auron Digital.

Todos os arquivos deverão seguir estas convenções.

---

# Estrutura do Projeto

```text
/
├── assets/
│   ├── css/
│   │   ├── main.css      Design system (mesmo do aurondigital.com.br)
│   │   └── portal.css    Componentes exclusivos do portal
│   ├── js/
│   │   ├── main.js       Tema, menu, formulário → WhatsApp
│   │   ├── effects.js    Efeitos ao rolar
│   │   └── hero.js       Placa de circuito animada (só no início)
│   ├── img/marca/        Logos
│   ├── img/og/           Imagem de compartilhamento
│   └── favicon/
├── docs/
├── index.html, empresa.html, solucoes.html, blog.html, contato.html, 404.html
├── robots.txt
├── sitemap.xml
└── site.webmanifest
```

---

# Organização do CSS

- `main.css` é copiado do repositório `site-aurondigital` e **não deve ser editado aqui**. Quando ele mudar lá, copie a nova versão.
- Tudo o que for exclusivo do portal vai em `portal.css`, usando os tokens do `main.css` (`--grafite`, `--dourado`, `--fs-*` etc.).
- Ao alterar CSS ou JS, aumente o número de versão (`?v=`) nas páginas HTML.

---

# Organização do HTML

Toda página deverá seguir a estrutura abaixo.

```html
<body>

<header>

</header>

<main>

</main>

<footer>

</footer>

</body>
```

Não utilizar tabelas para layout.

Utilizar HTML5 semântico.

---

# Componentes

Todos os componentes deverão ser reutilizáveis.

Exemplos:

- Header
- Hero
- Footer
- Cards
- Botões
- CTA
- FAQ
- Timeline

Não criar CSS específico para apenas uma página, sempre que possível.

---

# JavaScript

Cada arquivo deverá possuir apenas uma responsabilidade.

Exemplo:

main.js

menu.js

scroll.js

blog.js

animations.js

---

# Commits

O projeto utiliza Conventional Commits.

Exemplos:

feat:

fix:

docs:

style:

refactor:

perf:

test:

chore:

---

# Branch Principal

main

---

# SEO

Todas as páginas deverão possuir:

- title
- meta description
- Open Graph
- favicon
- canonical
- idioma definido

---

# Responsividade

Mobile First.

Breakpoints do design system: 520px, 820px e 980px.

---

# Acessibilidade

Sempre utilizar:

alt em imagens

aria-label quando necessário

contraste adequado

HTML semântico

---

# Performance

Prioridades:

Imagens otimizadas

CSS organizado

JavaScript modular

Carregamento rápido

Lazy Loading quando necessário

---

# Objetivo Final

Construir uma plataforma institucional moderna, rápida, acessível e otimizada para SEO, servindo como vitrine técnica da Auron Digital e base para futuras expansões do projeto.