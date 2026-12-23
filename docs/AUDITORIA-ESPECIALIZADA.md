# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/vitrine-falsa/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: padrão repetido de IA, sem erro grosseiro na primeira tela
Correção: camada de personalidade onda 3 com motivo do domínio
Regressão: tests/design-personalidade.*

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `c8f4d96` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 08) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (vitrine enganosa) na folha de contato 08; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 5 elementos interativos, foco de teclado em BUTTON:GUIA DOS SINAIS, overflow 0px, erros de console 0; tablet: HTTP 200, 5 elementos interativos, foco de teclado em BUTTON:GUIA DOS SINAIS, overflow 0px, erros de console 0; mobile: HTTP 200, 5 elementos interativos, foco de teclado em BUTTON:GUIA DOS SINAIS, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## AUD-04 CLS corrigido em 2026-12-23

Entrada real medida: o build de producao (`npm run build`, pasta
`dist`), o mesmo artefato que o workflow `pages.yml` publica no
GitHub Pages. O `index.html` da raiz e so a casca do Vite; a medicao
valida e sobre o `dist`. A captura ao vivo apontou CLS de 0,101 em
430px e a medicao local do build reproduziu 0,1009 em 430x900.

Causa (classe F103): o estado inicial dependia da fonte que ainda
nao tinha chegado. Em 430px o letreiro "Vitrine Falsa" cabia em uma
linha na fonte reserva e quebrava para duas quando a Archivo
carregava, empurrando o paragrafo de introducao, a navegacao e o
cartao em 48px. Na faixa de 381px a 395px a introducao tambem ganhava
uma linha com a Work Sans.

Correcao: ate 430px o letreiro e sempre de duas linhas, com a altura
das duas linhas reservada desde a primeira pintura, e a introducao
reserva as seis linhas que ocupa com a Work Sans na faixa de 381px a
395px. Sem mudar identidade nem remover funcionalidade. Regressao
nomeada pelo erro: `tests/cls-letreiro.test.ts`.

CLS por largura, antes e depois, medido localmente no build real
(320, 390, 430, 768, 1024, 1280, 1440 e 1920px, celular paisagem
844x390 e tablet paisagem 1024x768): 320: 0,0041 para 0,0010;
390: 0,0025 para 0,0007; 430: 0,1009 para 0,0006; 768: 0,0020 para
0,0020; 1024: 0,0024 para 0,0024; 1280: 0,0015 para 0,0015;
1440: 0,0011 para 0,0011; 1920: 0,0005 para 0,0005; celular
paisagem: 0,0062 para 0,0062; tablet paisagem: 0,0025 para 0,0025.
Com atraso de 600ms em todos os recursos que nao sao o HTML, o maior
CLS depois da correcao foi 0,0197, contra 0,1093 em 430px antes.

Re-verificacao: overflow horizontal zero nas 10 larguras; axe sem
violacao critical ou serious em 390, 768 e 1440px (so `region`,
moderate, pre-existente); console sem erro nas 10 larguras; sem
JavaScript a pagina mostra o aviso de que o jogo precisa de
JavaScript, com os dados no aparelho. Suite completa verde: 73
testes em 9 arquivos, lint e typecheck limpos.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-04 Acessibilidade/performance | PASSA | CLS maximo de 0,0062 nas 10 larguras apos a correcao, contra 0,1009 em 430px antes; axe sem critical/serious; overflow zero |
| AUD-05 Front-end/console | PASSA | Console sem erro nas 10 larguras; regressao `tests/cls-letreiro.test.ts` verde na suite de 73 testes |
| AUD-09 Cetico | PASSA | Re-medicao independente com atraso de rede de 600ms confirmou CLS maximo de 0,0197 |
