# Changelog

Todas as mudanças relevantes deste projeto são registradas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [1.0.0] — 2026-12-14

### Adicionado

- Jogo completo de investigação da compra de Natal: 8 casos de
  dezembro/2026 (6 golpes, 2 lojas legítimas), 5 pistas por caso —
  endereço do site, desconto, cartão que "dá erro", recebedor do Pix,
  empresa, avaliações, pressão e entrega — com explicação de cada sinal
  em linguagem simples na revelação.
- Pontuação por pista (20, erro custa 5), veredito (100) e bônus de
  sequência; título final por desempenho; cronômetro sem pressão.
- Guia dos sinais (8 sinais para consultar antes de qualquer compra) e
  aba Fontes (CNDL/SPC Brasil — Natal R$ 82,9 bi e Pix 51%; Banco
  Central; Febraban; Procon-SP; Receita Federal). Lojas fictícias,
  golpes reais.
- Placar local (top 10) no aparelho, com nome sanitizado e parse defensivo.
- Acessibilidade: teclado completo, foco visível, `aria-live`, contraste
  alto, `prefers-reduced-motion`, pt-BR.
- Identidade própria "shopping à noite": noite roxa, letreiro âmbar,
  rosa de anúncio e menta de compra segura; fontes Archivo + Work Sans;
  demo jogável no GitHub Pages.
- CI completa da baseline (testes, gitleaks A51, audit, semgrep/codeql,
  dependency-review, console silencioso A39 jogando o fluxo), Pages,
  Scorecard, TruffleHog, ZAP, uptime, Socket, Dependabot, actions por SHA
  com `actions.lock`, `security.txt`.
- Ressalva registrada: canary A49 pendente de plantio (geração do token
  não concluiu a partir do ambiente de construção em 14/12/2026) — ver
  THREAT-MODEL.md.
