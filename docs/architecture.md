# Arquitetura do Projeto

## Auron Digital

Versão: 1.0.0

---

# Objetivo

Este documento define os padrões de arquitetura utilizados no desenvolvimento do site institucional da Auron Digital.

Todos os arquivos deverão seguir estas convenções.

---

# Estrutura do Projeto

```text
/
│
├── assets/
│   ├── css/
│   ├── js/
│   ├── img/
│   ├── icons/
│   └── fonts/
│
├── blog/
│
├── docs/
│
├── index.html
├── empresa.html
├── solucoes.html
├── blog.html
├── contato.html
│
├── robots.txt
├── sitemap.xml
└── manifest.json
```

---

# Organização do CSS

Os arquivos CSS possuem responsabilidades específicas.

| Arquivo | Responsabilidade |
|----------|------------------|
| reset.css | Reset global |
| variables.css | Variáveis do projeto |
| typography.css | Tipografia |
| layout.css | Estrutura do layout |
| components.css | Componentes reutilizáveis |
| utilities.css | Classes utilitárias |
| responsive.css | Ajustes responsivos globais |

Nunca adicionar estilos em arquivos incorretos.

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

Breakpoints oficiais:

576px

768px

992px

1200px

1400px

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