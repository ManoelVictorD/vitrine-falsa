# Runbook de operacao: vitrine-falsa

Superficie operada: jogo web estatico React e Vite no GitHub Pages
(https://manoelvictord.github.io/vitrine-falsa/), sem servidor, sem
conta e sem service worker. Os 8 casos vivem em src/lib/casos.ts, a
pontuacao em src/lib/engine.ts e o placar local em src/lib/storage.ts.

## Sintomas

- Caso com veredito ou pontuacao diferente do explicado na revelacao.
- Pista marcada certa valendo ponto errado, ou bonus de sequencia
  somando fora da regra.
- Placar local sumido ou nome salvo nao aparecendo nos Recordes.
- Jogo nao abrindo no celular, ou pista impossivel de marcar no toque.
- Caso citando loja, dominio ou pessoa que pareca real, e nao ficticia.

## Diagnostico com comandos do repo

```bash
npm ci
npm test
npm run mutation
npm run build
npm run console-check
npm run perf-budget
curl -I https://manoelvictord.github.io/vitrine-falsa/
```

- Pontuacao errada: reproduza o caso inteiro marcando as pistas na
  ordem do relato e compare com src/lib/engine.ts. Pista certa vale 20,
  errada custa 5 e veredito certo vale 100, com bonus por sequencia.
- Conteudo errado: confira o caso em src/lib/casos.ts contra a fonte
  citada na aba Fontes do jogo. Loja do jogo e ficticia por desenho.
- Placar sumido: o placar fica no localStorage do aparelho. Confira
  src/lib/storage.ts e o fuzz em fuzz/fuzz-storage.ts antes de concluir
  que houve perda no deploy, porque deploy nao apaga localStorage.

## Mitigacao

- Caso incorreto: corrija src/lib/casos.ts e a explicacao do sinal
  juntos, com teste cobrindo o veredito. Nunca mude so o texto da
  revelacao deixando a pontuacao antiga.
- Regra de pontos quebrada: corrija src/lib/engine.ts com teste de
  regressao e rode npm run mutation para provar que a suite pega a
  variacao.
- Caso que pareca acusar loja real: retire o caso do ar na mesma
  passada, troque nomes e dominios por ficticios evidentes e so volte
  com a revisao de honestidade do README conferida.
- Toque quebrado: rode npm run teclado-check e confira o caso em
  largura de celular antes de publicar de novo.

## Rollback

Pelo docs/ROLLBACK.md do jogo: redeploy no Pages da ultima tag boa.
O placar de quem joga fica no aparelho e nao e tocado pelo rollback.
Depois de voltar, jogue um caso completo ate a revelacao e salve um
nome de teste nos Recordes.

## Subida e verificacao de saude

Push na main dispara ci.yml e pages.yml do jogo. Saude pede CI verde no
HEAD, HTTP 200 na demonstracao, console limpo e um caso jogado ate o
veredito com a explicacao de cada sinal legivel. O workflow
uptime.yml confere a demonstracao todo dia.

## Limiares do SLO

O jogo segue docs/SLO.md: orcamento mensal de erro de 1% sobre as
das verificacoes de
uptime. Caso ensinando sinal errado nao e erro de disponibilidade: e
defeito de conteudo e corrige na mesma passada, mesmo com o jogo no ar.

## Escalacao e contato

Dono: ManoelVictorD. Relato de caso confuso ou pontuacao errada entra
por issue com o template do repo (SUPPORT.md), citando o numero do
caso e as pistas marcadas. Falha de seguranca segue o relato privado
do SECURITY.md. Pos-incidente sem culpa: causa, impacto, correcao e
trava nova no CHANGELOG na mesma passada.
