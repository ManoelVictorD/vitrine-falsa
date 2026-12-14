# Modelo de ameaças — Vitrine Falsa

Jogo web 100% local (React + Vite, site estático no GitHub Pages, sem back-end,
sem service worker, sem conta). Baseline aplicada: seção 1 + seção 3 (site
estático / jogo single-player local) de `seguranca-baseline-projetos.md`,
com auditoria no método security-audit: mapa de fronteiras, caça guiada e
verificação cética de cada achado.

## Ativos e fronteiras

- **Ativos:** integridade do código publicado; placar local do jogador
  (`localStorage`, só nome escolhido + pontos); confiança de quem joga
  (um jogo que ensina a reconhecer golpe não pode virar vetor de golpe —
  conteúdo adulterado aqui ensinaria o contrário do que promete).
- **Fronteiras:** navegador do jogador ↔ GitHub Pages (só arquivos estáticos);
  entrada do jogador (nome do placar, cliques, estado salvo) é **não confiável**
  e tratada como tal; nenhum dado sai do aparelho.
- **Fora de escopo:** servidor (não existe), autenticação (não existe),
  dados pessoais além do nome livre do placar local, lojas reais (todas as
  do jogo são fictícias).

## Ameaças e controles

| Ameaça | Controle |
|---|---|
| XSS pelo nome do placar ou estado adulterado no `localStorage` | React escapa por padrão (sem `dangerouslySetInnerHTML`); `sanitizarNome` remove HTML/controle e limita a 24 chars; `parsePlacar` valida tipo e faixa de cada campo; fuzz nos testes |
| Estado do jogo manipulado (pontos, vereditos, timer) | Lógica pura em `engine.ts` rejeita ids/sinais/vereditos/tempos inválidos; pista de outro caso não vaza; pontos nunca negativos nem acima do máximo; impacto é só o placar local do próprio jogador |
| Clone do jogo usado para golpe (ironia registrada) | SECURITY.md e a aba Fontes dizem explicitamente: o jogo nunca cobra nada nem pede dado bancário; endereço oficial publicado no README |
| Conteúdo educativo incorreto ou acusando loja real | Todas as lojas/marcas/domínios são fictícios (teste garante ausência de marcas reais conhecidas); fontes oficiais citadas (Banco Central, Febraban, Procon-SP, Receita Federal, CNDL/SPC) |
| Script de terceiro / supply chain | Zero recurso externo em runtime; CSP `default-src 'self'` via `<meta>`; fontes locais; dependências auditadas (npm audit, Trivy, Socket Firewall, Dependabot, dependency-review, SBOM) |
| Clickjacking / framing | Frame-buster em `main.tsx` (Pages não permite header; diretiva de framing nunca vai para `<meta>` — A39) |
| Segredo vazado no repo | Gitleaks histórico completo com trava A51 (`[extend] useDefault = true`), TruffleHog `--verify`, secret scanning + push protection, pre-commit gitleaks |
| Workflow comprometido | Actions fixadas por SHA + `actions.lock` (transitivas), permissões mínimas por job, `persist-credentials: false`, timeouts, zizmor, CODEOWNERS nos workflows |
| Console vazando erro / página quebrada em silêncio | Console totalmente silencioso (A39) verificado em CI jogando o fluxo real em Chromium headless; uptime horário |

## Verificação

CI (lint, typecheck, testes, build, audit, gitleaks, trivy, semgrep, codeql,
dependency-review, sbom, actions.lock, zizmor, console-check), Pages, OSSF
Scorecard, secret-scan (TruffleHog), ZAP baseline (falha em HIGH), uptime,
Socket Firewall e Dependabot semanal. PRs do Dependabot não são mergeados
automaticamente.

## Riscos residuais conhecidos

- GitHub Pages não permite headers de segurança customizados: compensado com
  CSP via `<meta>`, frame-buster e ausência total de conteúdo de terceiros.
  Findings de header ausente no ZAP aparecem como MEDIUM/LOW e não falham o
  job (A43); HIGH sem correção exigiria registro aqui com plano.
- O placar local pode ser editado pelo próprio jogador no DevTools — aceito:
  é o aparelho dele, sem ranking público nem prêmio.

## Canary A49

- **Canary token (A49) PENDENTE DE PLANTIO (14/12/2026):** a geração do
  token foi tentada 4 vezes na publicação, a partir do ambiente de
  construção, e o serviço de geração (canarytokens.org) não concluiu a
  resposta — a sessão de construção foi encerrada em cada tentativa de
  POST, sem token emitido. Nenhuma URL de canário de outro repositório foi
  reutilizada (cada repo tem a sua, para o alerta identificar a origem).
  Item aberto: gerar o token tipo URL, plantar a URL https neste arquivo
  e no README (nunca acessando a URL) e registrar a data aqui. Até lá,
  este é o único item da baseline em aberto neste repositório, declarado
  em vez de disfarçado.
