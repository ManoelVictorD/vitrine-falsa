# Design — vitrine-falsa

Personalidade registrada no fechamento das ondas de design (16/12/2026),
auditoria AUD-01/03/08 item a item sobre a folha de contato comparativa
nova das 86 interfaces (folha 08, desktop+mobile lado a lado,
arquivada no workspace do programa em
`hidden_files/design-2026-12-16/fechamento/folha-contato/`).

## Direção de arte

Motivo do domínio: **vitrine enganosa**. A identidade nasce do propósito do produto:
tipografia, textura, forma e cor próprias aplicadas sobre a estrutura da
tarefa — não é troca de cor/logo sobre molde genérico, não usa hero
centralizado com gradiente roxo/azul genérico como estrutura, nem emoji
como iconografia.

## Semelhança (AUD-01)

Vizinhos mais parecidos na folha de contato (distância de cor medida nos
screenshots desktop pós-correção): mcp-isca (distância de cor 0.098), sql-misterio (distância de cor 0.107), ceia-que-cabe (distância de cor 0.322). Diferenciação provada na
folha: motivo (vitrine enganosa), composição da primeira tela, cabeçalho e hierarquia
distintos dos vizinhos nomeados; o parentesco residual é o fundo claro de
leitura longa comum a ferramentas de documento, não o arquétipo.

## UX (AUD-03)

Roteiro executado nos 3 viewports (desktop 1440, tablet 768, mobile 390):
carga da tarefa principal, foco por teclado, rolagem até o fim e retorno ao
topo. Resultado: desktop: HTTP 200, 5 elementos interativos, foco de teclado em BUTTON:GUIA DOS SINAIS, overflow 0px, erros de console 0; tablet: HTTP 200, 5 elementos interativos, foco de teclado em BUTTON:GUIA DOS SINAIS, overflow 0px, erros de console 0; mobile: HTTP 200, 5 elementos interativos, foco de teclado em BUTTON:GUIA DOS SINAIS, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0.

## Arsenal aplicado (AUD-08) — referência → decisão → evidência

| Referência | Decisão | Evidência |
|---|---|---|
| Baseline A92–A106 / regra 52 (design, QA visual, auditores especializados) | Personalidade do domínio (vitrine enganosa) registrada aqui e travada por regressão de design no repo | Folha de contato 08 olhada; screenshot antes/depois nos 3 viewports arquivado |
| WCAG 2.2 AA (contraste, foco visível, alvo de toque) | Foco de teclado e responsivo de uso verificados no roteiro AUD-03 | Roteiro acima: foco alcançável, overflow zero nos 3 viewports |
| Material do domínio do produto (documento/objeto real que o usuário reconhece) | Metáfora visual tirada desse material, não de template de dashboard | Motivo visível na primeira tela da folha de contato |
| Referência genérica de dashboard SaaS (sidebar + KPI cards copiados) | Rejeitada como arquétipo | Composição própria registrada acima; vizinhos nomeados sem cópia de molde |

## Matriz de cobertura e cadeia de estudo (A107–A109, 17/12/2026)

| Superfície | Contemplado | Inserido agora |
|---|---|---|
| Código limpo | eslint + typecheck no CI, sem TODO órfão, sem monolito >800 | teto axe zerado via QA visual |
| Design/QA | identidade letreiro neon, estados vazio/erro | carregando (boot), screenshot 1440/768/390, axe critical/serious = 0, console-zero, baseline visual no CI |
| Testes antecipatórios | fuzz/adversarial existentes | metamórfico, golden e combinatorial em `tests/antecipatorios.test.ts` |

Cadeia referência → decisão → evidência:
- Referência: arsenal §3/§6 (a11yproject — contraste AA e foco visível;
  shadcn/ui — componentes próprios acessíveis; @chase.h.ai — fugir do
  visual genérico de IA) e conhecimento-engenharia (testes por superfície).
- Decisão: preservar a identidade "vitrine à noite" (letreiro neon,
  etiqueta de desconto girada), remover a camada parametrizada da onda 3
  que brigava com ela, e provar estados/axe/console no navegador real.
- Evidência: `scripts/qa-visual.mjs` no CI (job qa-visual), baseline
  `tests/visual/baseline-desktop.png`, screenshots olhados nos 3
  viewports e suíte antecipatória verde.


## Arsenal 17/12 — referência → decisão → evidência

Varredura 345→374 (`aplicacao-arsenal-2026-12-17.md`): só referência
pertinente ao tipo entra; watchlist sem licença não é referência.

| Referência | Decisão neste projeto | Evidência |
|---|---|---|
| mocasus/unprompted (arquétipo nomeado + anti-slop) | arquétipo do domínio nomeado antes do acabamento; screenshot 3 viewports olhado reprova genérico | prova: QA visual/axe/console no CI + screenshots olhados (grupo7.md) |
| style-dictionary + terrazzo (token fonte única/DTCG) | tokens CSS custom properties como fonte única da identidade; nenhum hex solto de outra paleta | prova: QA visual/axe/console no CI + screenshots olhados (grupo7.md) |
| beautiful-web-type + brand-identity-skill | tipografia display própria do domínio com prova visual desktop/mobile | prova: QA visual/axe/console no CI + screenshots olhados (grupo7.md) |
| frankxai/awesome-motion-design-agent-skills | letreiro neon contido, sem motion que distraia da investigação | prova: QA visual/axe/console no CI + screenshots olhados (grupo7.md) |
| darkroomengineering/satus | estudado como estrutura; identidade própria de vitrine, nada copiado | prova: QA visual/axe/console no CI + screenshots olhados (grupo7.md) |
