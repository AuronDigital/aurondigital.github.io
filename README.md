# Auron Digital — Site Institucional

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-2563EB?style=for-the-badge)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-06B6D4?style=for-the-badge)
![Deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-0F172A?style=for-the-badge)

Código-fonte do site institucional da **Auron Digital**, empresa de desenvolvimento de software,
infraestrutura Linux, automação e integração de sistemas, sediada em São Luís – MA.

🔗 **Site:** https://aurondigital.github.io

---

## 🧱 Stack

- **HTML5** semântico
- **CSS3** modular (arquitetura BEM, variáveis CSS, mobile first)
- **JavaScript Vanilla** em módulos de responsabilidade única
- **Google Fonts** — Inter

Sem frameworks nem etapa de build: o site é 100% estático e publicado direto pelo GitHub Pages.

---

## 📄 Páginas

| Página | Arquivo | Status |
|--------|---------|--------|
| Início | `index.html` | Hero, Sobre e Soluções |
| Empresa | `empresa.html` | Missão, visão, valores, metodologia e stack |
| Soluções | `solucoes.html` | Desenvolvimento web, infraestrutura, automação e integrações |
| Blog | `blog.html` | Página de categorias (artigos em produção) |
| Contato | `contato.html` | Canais de contato |
| 404 | `404.html` | Página de erro do GitHub Pages |

---

## 📁 Estrutura

```text
/
├── assets/
│   ├── css/
│   │   ├── reset.css, variables.css, typography.css, layout.css
│   │   ├── components.css, utilities.css, responsive.css
│   │   └── components/   header, hero, about, solutions, page, footer
│   ├── js/
│   │   ├── main.js
│   │   └── components/   header, menu, scroll
│   ├── icons/            favicon e ícones do manifest
│   └── img/              og-image
├── docs/                 arquitetura, brand book e mapa do site
├── *.html
├── robots.txt
├── sitemap.xml
└── manifest.json
```

Os padrões de código, commits e SEO estão em [`docs/architecture.md`](docs/architecture.md).
A identidade visual está em [`docs/brand-book.md`](docs/brand-book.md) e a navegação planejada em [`docs/site-map.md`](docs/site-map.md).

---

## 💻 Rodando localmente

Basta abrir o `index.html` no navegador, ou servir a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

---

## 🎨 Identidade Visual

| Elemento | Cor |
|----------|-----|
| Primária | `#0F172A` |
| Azul institucional | `#2563EB` |
| Ciano | `#06B6D4` |
| Cinza claro | `#F8FAFC` |

Tipografia: **Inter** (texto) e **Fira Code** (código).

---

## 📜 Licença

Uso exclusivo da Auron Digital. Veja [LICENSE](LICENSE).
