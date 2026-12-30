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
