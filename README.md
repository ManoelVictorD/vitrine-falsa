# Vitrine Falsa — o jogo de investigação da compra de Natal

**Jogue agora:** https://manoelvictord.github.io/vitrine-falsa/

Dezembro é o mês da loja falsa. Ela copia a vitrine de uma loja conhecida,
compra **anúncio patrocinado** para aparecer primeiro na busca e no feed,
oferece um desconto bom demais — e, na hora de pagar, o cartão "dá erro"
sempre, até você aceitar o **Pix para a conta de um laranja**. Quem paga,
não recebe nada; e o Pix, depois de enviado, quase nunca volta.

O contexto: o Natal de 2026 movimenta **R$ 82,9 bilhões** no varejo
(CNDL/SPC Brasil) e o Pix já responde por **51% dos pagamentos**. É
exatamente nessa pressa — presente para comprar, prazo apertado, promoção
"relâmpago" — que a vitrine falsa pesca.

O **Vitrine Falsa** transforma a conferência antes de pagar em jogo de
investigação: são **8 casos de dezembro de 2026** (tênis, celular,
brinquedo, perfume, TV, cesta de Natal… e duas lojas legítimas, porque
nem toda promoção é golpe). Em cada caso você inspeciona as pistas —
endereço do site, desconto, cartão que falha, **quem recebe o Pix**,
empresa por trás da loja, avaliações, pressão, entrega — marca cada uma
como *sinal de golpe* ou *parece normal*, dá o veredito e lê a
**explicação de cada sinal em linguagem simples**.

## Captura de tela

![Captura de tela da interface do projeto](tests/visual/baseline-desktop.png)

## Como jogar

1. **Inspecione as pistas** da vitrine (clique em "Inspecionar" em cada
   cartão) — o detalhe é onde o golpe se entrega.
2. **Marque cada pista**: sinal de golpe ou parece normal. Pista certa
   vale 20 pontos; errada custa 5.
3. Com pelo menos 3 pistas marcadas, **dê o veredito**: "É golpe — não
   comprar" ou "Loja legítima — pode comprar". Veredito certo vale 100
   pontos, com bônus por acertos seguidos.
4. Na revelação, **cada sinal é explicado** — inclusive os que você não
   marcou. É esse repertório que você leva para a compra de verdade.
5. No fim, salve seu nome no **placar local** (fica só no seu aparelho).

Também há um **Guia dos sinais** (os 8 sinais para consultar antes de
qualquer compra) e uma aba de **Fontes**.

## O sinal que mais importa

Se você levar uma coisa só do jogo, leve esta: **antes de confirmar
qualquer Pix, leia o nome de quem recebe** na tela do banco. Loja de
verdade recebe no nome da empresa, com CNPJ. Nome de pessoa desconhecida
— ou empresa sem relação com a compra — é conta laranja: pare na hora.
São 5 segundos que evitam o prejuízo inteiro.

## Honestidade sobre os casos

Todas as lojas, marcas, domínios e pessoas do jogo são **fictícios**,
criados para treinar o olhar sem acusar ninguém. Os golpes, porém, são
os reais, descritos por Banco Central (segurança no Pix), Febraban
(golpes em compras online), Procon-SP (lista "Evite esses sites") e
Receita Federal (consulta de CNPJ) — referências na aba Fontes do jogo,
com o contexto CNDL/SPC Brasil do Natal de 2026.

## Limites

- Jogo **educativo**: ele não verifica lojas de verdade nem substitui a
  conferência antes de pagar. Na dúvida sobre uma loja real, consulte o
  Procon, confira o CNPJ e entre pelo site oficial — nunca pelo anúncio.
- Caiu num golpe de Pix? Fale com seu banco **imediatamente** e peça a
  abertura do Mecanismo Especial de Devolução (MED) do Pix; registre
  boletim de ocorrência e reclamação no Procon da sua cidade.
- Sem conta, sem rastreamento, sem servidor: o placar fica no
  `localStorage` do seu navegador e pode ser apagado na aba Recordes.

## Acessibilidade

- Jogável 100% pelo teclado (Tab + Enter), foco visível forte,
  `aria-live` anunciando cada resultado, barra de progresso acessível.
- Contraste alto (noite roxa/letreiro âmbar/papel lavanda), alvos de
  toque grandes, `prefers-reduced-motion` respeitado, pt-BR em toda a
  interface.

## Desenvolvimento

```bash
npm ci
npm run dev        # desenvolvimento
npm test           # testes (Vitest): dados, lógica, pontuação, fuzz, UI
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run build      # build de produção (Vite)
npm run console-check -- http://127.0.0.1:4173/vitrine-falsa/  # console silencioso (A39)
```

Stack: React 19 + TypeScript + Vite + Tailwind CSS 4, fontes locais
(Fontsource Archivo + Work Sans), nenhum recurso de terceiros em tempo
de execução. A lógica do jogo é pura e testável (`src/lib/engine.ts`),
os casos e fontes vivem em `src/lib/casos.ts` e o placar defensivo em
`src/lib/storage.ts`.

## Segurança

Jogo 100% local e estático, publicado no GitHub Pages. CSP via `<meta>`,
frame-buster, console totalmente silencioso verificado em CI, Gitleaks
com trava A51, TruffleHog, Semgrep + CodeQL, Trivy, ZAP, OSSF Scorecard,
Socket Firewall, SBOM CycloneDX, actions fixadas por SHA com
`actions.lock`. Detalhes em [SECURITY.md](SECURITY.md) e
[THREAT-MODEL.md](THREAT-MODEL.md).

- **Canary token (A49):** plantado — URL única registrada no fim deste README e no THREAT-MODEL (nunca acessar para testar). Ressalva de pendência removida em 15/12/2026 (estava obsoleta).

## Licença

MIT — veja [LICENSE](LICENSE). Feito por Manoel Victor Duarte.


Matriz de camadas de testes (baseline A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).


Canário de detecção (baseline A49): https://canarytokens.com/feedback/images/35or4zxfvhzewvq0xdc6fc5xf/payments.js — URL única deste repositório; se acessada, dispara alerta ao mantenedor. Nunca acessar para testar.

## Como usar

```bash
npm ci --ignore-scripts
npm run dev
```

Testes: rode a suíte do repositório antes de qualquer mudança (comando no `package.json`/CI). Contribuição: veja `CONTRIBUTING.md`.
