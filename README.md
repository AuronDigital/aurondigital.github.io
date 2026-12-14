<p align="center">
  <img src="assets/img/marca/auron-digital-logo-escuro-600.webp" alt="Auron Digital" width="260">
</p>

<h1 align="center">Auron Digital — Portal técnico</h1>

<p align="center">
  Software, infraestrutura Linux e automação · São Luís – MA
</p>

<p align="center">
  <a href="https://aurondigital.github.io"><img src="https://img.shields.io/badge/portal-aurondigital.github.io-C58D30?style=for-the-badge" alt="Portal"></a>
  <a href="https://www.aurondigital.com.br"><img src="https://img.shields.io/badge/site-aurondigital.com.br-232426?style=for-the-badge" alt="Site"></a>
</p>

---

Código-fonte do **portal técnico** da Auron Digital, publicado pelo GitHub Pages.
Segue a mesma identidade visual do site comercial [aurondigital.com.br](https://www.aurondigital.com.br):
grafite e dourado, Montserrat e Inter, tema escuro por padrão com opção de tema claro.

| Canal | Papel |
|---|---|
| [aurondigital.com.br](https://www.aurondigital.com.br) | Serviços, Auron Shop e orçamento |
| [aurondigital.github.io](https://aurondigital.github.io) | Soluções detalhadas, blog e conteúdo técnico |

## Páginas

| Página | Conteúdo |
|---|---|
| `index.html` | Hero com placa de circuito animada, quatro frentes de atuação, Auron Shop, processo e stack |
| `empresa.html` | História, missão, visão, valores, metodologia e tecnologias |
| `solucoes.html` | Desenvolvimento web, infraestrutura Linux, automação/IoT e integrações |
| `blog.html` | Próximos artigos e categorias |
| `contato.html` | WhatsApp, e-mail, formulário que abre o WhatsApp e perguntas frequentes |
| `404.html` | Página de erro do GitHub Pages |

## Stack

HTML, CSS e JavaScript puros, sem dependências nem etapa de build.

```text
assets/
├── css/main.css      design system (copiado de site-aurondigital, não editar aqui)
├── css/portal.css    componentes exclusivos do portal
├── js/               tema, menu, formulário, efeitos e animação do topo
├── img/marca/        logos Auron Digital e Auron Shop
├── img/og/           imagem de compartilhamento 1200×630
└── favicon/
docs/                 arquitetura, brand book e mapa do site
```

Detalhes em [`docs/architecture.md`](docs/architecture.md) e [`docs/brand-book.md`](docs/brand-book.md).

## Rodar localmente

Os caminhos são absolutos (`/assets/...`), então sirva a pasta em vez de abrir o arquivo direto:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Contato

WhatsApp (98) 98781-9486 · contato@aurondigital.com.br

## Licença

Uso exclusivo da Auron Digital. Veja [LICENSE](LICENSE).
