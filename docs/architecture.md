# Arquitetura — Vitrine Falsa

Site estático React 19 + TypeScript + Vite + Tailwind CSS 4, publicado no
GitHub Pages. Sem back-end, sem conta, sem chamada de rede em runtime.

- `src/lib/casos.ts` — os 8 casos de dezembro/2026 (lojas fictícias, golpes
  reais), 5 pistas por caso com sinal e explicação, guia dos 8 sinais e
  fontes (CNDL/SPC, Banco Central, Febraban, Procon-SP, Receita Federal).
- `src/lib/engine.ts` — regras puras: inspecionar, classificar, veredito,
  pontuação/bônus de sequência, cronômetro, título final. Entrada inválida
  é ignorada sem quebrar o estado (fuzz em `tests/engine.test.ts`).
- `src/lib/storage.ts` — placar local defensivo: sanitização de nome,
  validação de cada campo, teto de 10 recordes (fuzz em `tests/storage.test.ts`).
- `src/App.tsx` — interface: abas Jogar / Guia dos sinais / Recordes /
  Fontes, vitrine da loja investigada (barra de endereço, selo
  Patrocinado, etiqueta de desconto), cartões de pista, veredito,
  revelação com cada sinal explicado, HUD (pontos, sequência, tempo,
  progresso), feedback `aria-live`.
- `scripts/console-check.mjs` — A39: Chromium headless joga o fluxo real
  (começar, inspecionar e classificar 3 pistas, veredito, revelação, 4
  abas) e falha com qualquer mensagem de console.
