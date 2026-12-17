# Kalil · Landing page

Landing page de um SaaS financeiro fictício para pequenos negócios: fluxo de caixa, cobranças automáticas e relatórios em um só lugar. Fiz este projeto para praticar a construção de uma página de marketing completa, do primeiro bloco ao rodapé, com foco em componentização, acessibilidade e animações que não atrapalham.

![Hero da landing page](docs/hero.png)

## Stack

- **React 19** com **TypeScript**
- **Vite** para desenvolvimento e build
- **CSS puro** com variáveis (design tokens), sem framework de UI
- Fontes Inter e Plus Jakarta Sans

Nenhuma biblioteca além do React. Animações, contador, acordeão e menu mobile foram escritos à mão.

## O que tem na página

| Seção | Destaque |
| --- | --- |
| Header | Fica fixo e ganha fundo desfocado ao rolar. Menu mobile abre e fecha pelo teclado (Esc). |
| Hero | Mini dashboard ilustrativo com barras animadas e cards flutuantes. |
| Recursos | Grade de seis recursos com ícones SVG próprios. |
| Como funciona | Três passos numerados. |
| Números | Contadores que animam quando entram na tela. |
| Depoimentos | Cards com avatar de iniciais. |
| Preços | Alternância entre mensal e anual, com o plano em destaque. |
| Dúvidas | Acordeão acessível. |
| CTA e rodapé | Chamada final e links. |

![Seção de preços](docs/precos.png)

## Decisões de front-end

**Conteúdo separado do layout.** Todos os textos, planos, depoimentos e perguntas ficam em [`src/data/content.ts`](src/data/content.ts), tipados. Para mudar um preço ou adicionar uma pergunta, não é preciso mexer em nenhum componente.

**Animações de entrada sem biblioteca.** O hook [`useInView`](src/hooks/useInView.ts) usa `IntersectionObserver` e se desliga depois da primeira aparição. O componente `Reveal` aplica a transição com atraso escalonado. Se o navegador não tiver suporte, o conteúdo aparece direto.

**Respeito a `prefers-reduced-motion`.** Com a opção de reduzir movimento ativa, os contadores mostram o valor final na hora e as transições são desligadas no CSS.

**Acessibilidade.**
- Link "Pular para o conteúdo" visível ao receber foco
- HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Acordeão com `aria-expanded` e `aria-controls`; botões de preço com `aria-pressed`
- Botão do menu com rótulo que muda entre "Abrir menu" e "Fechar menu"
- Foco visível em todos os elementos interativos
- Elementos puramente decorativos marcados com `aria-hidden`

**Responsivo.** Três pontos de quebra (960, 860 e 520 px). No celular, o menu vira um painel e os botões ocupam a largura toda.

<p align="center">
  <img src="docs/mobile.png" alt="Versão mobile" width="300" />
</p>

## Estrutura

```
src/
├── components/     # Uma seção por arquivo (Hero, Pricing, FAQ...) e peças reutilizáveis (Icon, Logo, Reveal)
├── data/
│   └── content.ts  # Todo o conteúdo da página
├── hooks/
│   └── useInView.ts
├── App.tsx         # Monta as seções em ordem
├── main.tsx
└── styles.css      # Tokens, layout e componentes
```

## Como rodar

Precisa de Node.js 20 ou mais recente.

```bash
git clone https://github.com/k-sahdo/landing-page.git
cd landing-page
npm install
npm run dev
```

A página abre em `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos e build de produção em `dist/` |
| `npm run preview` | Serve o build localmente |

## Próximos passos

- Modo escuro usando os mesmos tokens
- Testes de componentes com Vitest e Testing Library
- Deploy na Vercel com link de demonstração aqui no topo

---

A Kalil é uma marca fictícia. Empresas, pessoas e números da página são ilustrativos.
