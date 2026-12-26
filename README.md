# site-ibpms

Landing page do Instituto Bíblico Pentecostal Monte Sinai (IBPMS): apresentação do instituto, da metodologia e dos módulos dos dois ciclos de estudo, com acesso à plataforma de ensino.

## Stack

- React 19 e TypeScript
- Vite
- Tailwind CSS v4 (tokens em `@theme`)
- Inter Variable, auto-hospedada via `@fontsource-variable/inter`
- oxlint

Sem bibliotecas de carrossel, modal ou ícones: tudo é feito com recursos nativos do navegador.

## Scripts

```powershell
npm run dev      # servidor de desenvolvimento
npm run build    # verificação de tipos e build de produção em dist/
npm run lint     # análise estática com oxlint
```

## Estrutura de `src/`

```
src/
├── components/   # seções da página (Header, Hero, Sobre, Metodologia,
│   │             # Modulos, Equipe, Cta, Footer) e peças (Button, Section,
│   │             # Container, Carrossel, Modal, DivisorCordilheira)
│   └── icons/    # ícones SVG como componentes
├── data/         # conteudo.ts (textos), links.ts (URLs), modulos.ts (36 módulos)
├── index.css     # Tailwind, tokens em @theme e estilos base
└── main.tsx
```

Imagens otimizadas ficam em `public/img/` (hero, sobre, metodologia, capas, fundos de modal e equipe).

## Decisões técnicas

- **Carrossel com scroll-snap nativo:** `scroll-snap` com `scroll-padding` para que a primeira capa visível pare ao lado da seta "anterior". As setas rolam quatro capas por clique e respeitam `prefers-reduced-motion`.
- **Modal com `<dialog>`:** `showModal()` cuida de foco, Esc e camada superior. O clique no backdrop fecha o modal, e o foco volta à capa que o abriu.
- **Imagens WebP otimizadas:** as imagens originais não fazem parte do repositório; só as versões em WebP, com `width` e `height`, e dois tamanhos (`srcset`) para as capas.
- **Tokens em `@theme`:** cores, espaçamentos, tipografia e sombras ficam em `src/index.css`; os componentes não usam valores fixos fora deles.
- **Mobile-first:** a escala de texto e o layout mudam a partir de `lg`.
- **Inter auto-hospedada:** sem requisições a serviços externos de fontes.

## Acessibilidade

- Foco visível em todos os elementos interativos, com cor ajustada ao fundo (escuro ou claro).
- Link "Pular para o conteúdo" como primeiro elemento, visível ao receber foco.
- Landmarks `header`, `main` e `footer`; modal com `aria-labelledby`.
- Animações respeitam `prefers-reduced-motion`.

## Créditos e direitos

- Ícones: [Tabler Icons](https://tabler.io/icons), licença MIT.
- Textos e capas dos módulos são material da Editora Sã Palavra, adquirido pelo Instituto Bíblico Pentecostal Monte Sinai (IBPMS), que detém os direitos de uso do material neste site.

## Dados dos módulos

`src/data/modulos.ts` é gerado por um script a partir de um manual em Markdown. O script e a fonte ficam fora deste repositório.
