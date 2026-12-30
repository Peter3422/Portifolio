# DESIGN.md — Portfólio Gabriel Munhoz Peterlini

Paleta aplicada em 30/12/2026, escolhida por Gabriel a partir do reel do @pierredelcourr (exemplo ZYOREX): as duas primeiras cores definem o clima, o acento dá o que lembrar. Proporção manda: obsidiana domina, gelo é texto, vermelho aparece pouco.

## Cores (papéis semânticos)

| Token | Hex | Papel |
|---|---|---|
| `--bg` | `#111517` Obsidian Black | Fundo principal |
| `--surface` | `#171c1f` | Cartões (derivado do obsidiana) |
| `--surface-2` | `#1e2428` | Superfície elevada / destaque |
| `--border` | `#2b3338` | Bordas e divisores |
| `--text` | `#f7f6f6` Ice Grey | Texto principal |
| `--muted` | `#b8bec2` | Texto secundário (derivado do gelo) |
| `--accent` | `#ff2d2c` Racing Red | Acento único: ação primária, links de projeto, foco, detalhes |
| `--accent2` | `#c81e1d` | Vermelho profundo para gradientes/detalhes |
| `--accent-dark` | `#4a1a1a` | Borda de elementos com acento |

Exceções semânticas, fora da paleta de marca: verde do WhatsApp (`#25d366`, botões de contato e ponto de disponibilidade) e cores internas dos mockups de projeto. Vermelho de acento não é cor de erro; status nunca só por cor.

Contraste verificado: gelo sobre obsidiana ≈ 16:1; vermelho racing sobre obsidiana ≈ 5:1; texto obsidiana sobre botão vermelho ≈ 5:1; muted sobre obsidiana ≈ 9:1.

## Regras

- Um acento por tela: se tudo é vermelho, nada é destaque.
- Tokens em `css/style.css`; nada de hex solto em componente novo.
- Imagem do hero dessaturada para não brigar com a paleta.
- Tipografia, layout e motion inalterados nesta troca — só cor.

## Redesign 30/12/2026 — página de lançamento de produto

Pedido de Gabriel: layout mais inovador, como página de venda de produto, e troca da frase com "problemas reais". Direção: ele é o produto em lançamento, sem prova falsa.

- Hero de lançamento: nome gigante em caixa alta, faixa vermelha de listras, foto dessaturada ao fundo, status de disponibilidade, CTA primário único (WhatsApp) e grade de especificações (cidade/formação).
- Faixa de especificações (marquee de stack) e números reais em grade com divisórias de 1px: 16 projetos, 8 certificações/cursos, 2 lojas no DWCELL, 3 nuvens.
- DWCELL como flagship em largura total; demais projetos em catálogo de 2 colunas (1 no mobile).
- Stack em grade de especificações; trajetória como changelog com rótulo mono à esquerda; contato como CTA final em caixa alta gigante.
- Copy nova: hero "Desenvolvo sistemas web completos, do banco de dados à tela que a equipe usa no balcão." Sobre: "Código direto. Sistema que aguenta o dia a dia." EN espelha o mesmo layout.
- Motion: reveal suave + marquee + parallax leve do hero, tudo desligado em `prefers-reduced-motion`; alvos ≥44px, foco visível vermelho, sem scroll horizontal.

## Revisão 30/12/2026 (19:39) — olhar de contratador, paleta nova

Gabriel não gostou das cores obsidiana/gelo/vermelho e liberou trocar. Nova paleta, pensada para contratador: confiança e leitura rápida, sem perder identidade.

| Token | Hex | Papel |
|---|---|---|
| `--bg` | `#0c1420` azul-tinta | Fundo principal |
| `--surface` | `#121e2e` | Cartões |
| `--surface-2` | `#18283c` | Superfície elevada |
| `--border` | `#24344a` | Bordas |
| `--text` | `#f4efe6` marfim quente | Texto principal |
| `--muted` | `#aeb9c6` | Texto secundário |
| `--accent` | `#ffb224` âmbar | Ação primária, foco, destaques |
| `--accent-dark` | `#5a3d0a` | Borda de destaque |

Justificativa: azul profundo lê como confiança/profissionalismo para recrutador; marfim quente evita o branco frio genérico; âmbar é o único acento e guia o olho para disponibilidade, prova e CTA. Verde só no WhatsApp (semântico). Contraste: marfim sobre azul-tinta >13:1; âmbar sobre azul-tinta ≈9:1; texto escuro sobre botão âmbar ≈9:1.

Olhar de contratador aplicado: status "Disponível para estágio e vaga júnior" no topo, linha de prova rápida no hero (DWCELL, nota 10/10, AZ-900, inglês B2), seção de projetos renomeada "Prova de trabalho", CTA de contato direto com número visível. Rodadas de refinamento com screenshots: r1 paleta+prova, r2 hero mais curto para CTA caber na primeira tela (desktop e mobile).

## Revisão noite 30/12/2026 (19:49) — força visual e motion

Gabriel achou o layout simples, sem força, e pediu muito mais animação sem bagunça. Auditoria: hero genérico (carro sem relação, prova em parágrafo, 4 CTAs iguais), cartões uniformes, DWCELL flagship sem presença, ritmo monocromático, float cobrindo o CTA no mobile.

- Ousadia única: hero-painel vivo — nome display Sora 800 em 3 linhas com sobrenome vazado (outline), painel de prova DWCELL à direita com barras animadas e chips (10/10, AZ-900, B2), brilho âmbar à deriva, grade de fundo.
- Ritmo: faixa de números âmbar sólida; seção de projetos clara (marfim) com flagship escuro em contraste; contato gigante com marca d'água GMP vazada.
- Motion (vanilla, transform/opacity): entrada em cascata do hero, painel sobe com leve rotação, barras crescem, ponto de status pulsa, marquee, contadores, reveals em cascata por grade, tilt 3D leve nos cartões/painel (ponteiro fino), brilho varrendo o CTA primário, hover com elevação e escala do visual, stack/timeline com microdeslocamento, parallax do fundo, barra de progresso de leitura, float do WhatsApp só após rolar 650px. `prefers-reduced-motion` desliga tudo e mostra conteúdo/float de imediato.
- Rodadas: r1 painel+seção clara (CTA fora da tela, overflow 49px); r2 CTA na primeira tela desktop/mobile PT/EN, overflow 0, telas DWCELL com rótulos PDV/2 LOJAS/E-COMMERCE; r3 alinhamento do painel e respiro do contato. Verificação em `verificacao-2026-12-30-noite/`.
