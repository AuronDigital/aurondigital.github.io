# Auron Digital — site no GitHub Pages

Site da **Auron Digital**, empresa de desenvolvimento web de São Luís – MA e criadora da **Auron Shop™**,
sistema para atacado e varejo.

🔗 **No ar:** https://aurondigital.github.io · **Site oficial:** https://www.aurondigital.com.br

## Páginas

| Página | Arquivo |
|--------|---------|
| Início (serviços, Auron Shop, como trabalhamos, sobre, dúvidas e contato) | `index.html` |
| Auron Shop | `auron-shop.html` |
| Página não encontrada | `404.html` |
| Endereços antigos (`empresa`, `solucoes`, `contato`, `blog`) | redirecionam para a seção equivalente |

## Estrutura

```text
/
├── assets/
│   ├── css/site.css     estilos do site (um arquivo só)
│   ├── js/site.js       menu do celular, ano do rodapé e formulário do WhatsApp
│   ├── img/             logos da Auron Digital e da Auron Shop, imagem de compartilhamento
│   └── icons/           favicon e ícones do manifest
├── index.html, auron-shop.html, 404.html
├── manifest.json, robots.txt, sitemap.xml
└── LICENSE
```

Site estático, sem etapa de build: o GitHub Pages publica direto a branch `main`.

## Identidade visual

| Elemento | Valor |
|----------|-------|
| Grafite (fundo) | `#17181A` / `#232426` |
| Dourado | `#C58D30` |
| Dourado escuro | `#70551A` |
| Títulos | Michroma (aproximação da letra do logo) |
| Texto | Inter |

As cores e a fonte dos títulos são aproximações até a chegada dos vetores oficiais da marca.

## Rodando localmente

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Contato

WhatsApp (98) 98781-9486 · contato@aurondigital.com.br

## Licença

Uso exclusivo da Auron Digital. Veja [LICENSE](LICENSE).
