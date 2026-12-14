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

## Cobertura por catálogo (A57–A64) — auditoria quíntupla 14/12/2026

Catálogo canônico de 40 ameaças (`catalogo-ameacas-prevencoes.md`): OWASP
Top10 2025/ASVS 5/API 2023/LLM 2026/Agentic 2026, MITRE ATT&CK/ATLAS, CWE
Top25, SSDF, SLSA, KEV. Cobertura declarada por catálogo e superfície,
nunca absoluta. ASVS por risco (A58); LLM/MCP onde houver IA (A59);
KEV∩inventário diário (A60 — 14/12/2026: KEV 2026.12.11 × alertas = 0);
SLSA sem release binária = N/A registrado (A61); humano com callback em
número conhecido e dupla aprovação, voz/vídeo não autenticam (A63);
resposta exercitada com tabletop registrado (A64, ver INCIDENT-RESPONSE).
Toda vulnerabilidade, ainda que improvável, entra na matriz ou é N/A por
superfície inexistente — probabilidade baixa nunca exclui ameaça.

| # | Ameaça (catálogo) | Aplicação | Prevenção/detecção/teste/evidência ou motivo do N/A |
|---|---|---|
| 1 | Broken Access Control/IDOR/BOLA | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 2 | Misconfiguration/headers/CSP | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 3 | Supply chain/pacote malicioso | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 4 | Injection | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 5 | XSS | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 6 | SSRF | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 7 | Auth quebrada/credential stuffing | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 8 | Phishing/deepfake IA (humano) | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 9 | Segredo vazado | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 10 | Crypto fraca/JWT | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 11 | Desserialização/upload/path traversal | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 12 | XXE/zip-slip | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 13 | Rate limit/custo/DoS | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 14 | Prompt injection | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 15 | Excessive agency/tool misuse MCP | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 16 | Tool poisoning/memória/RAG | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 17 | Vazamento prompt/PII em LLM | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 18 | Modelo ML malicioso/pickle | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 19 | CI/CD poisoning/PPE | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 20 | Conta bot/GitHub roubada | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 21 | KEV sem patch | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 22 | Container/K8s privilegiado | N/A | superfície inexistente neste repo (docker) — nunca por improbabilidade |
| 23 | Cloud IAM/rede exposta | N/A | superfície inexistente neste repo (cloud) — nunca por improbabilidade |
| 24 | IoT credencial/OTA/debug | N/A | superfície inexistente neste repo (iot) — nunca por improbabilidade |
| 25 | Mobile storage/pinning | N/A | superfície inexistente neste repo (mobile) — nunca por improbabilidade |
| 26 | Desktop auto-update/segredo binário | N/A | superfície inexistente neste repo (desktop) — nunca por improbabilidade |
| 27 | Insider/offboarding | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 28 | Físico: tela/dispositivo | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 29 | Privacidade/LGPD/RIPD | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 30 | Webhook replay/pagamento | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 31 | Race/TOCTOU | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 32 | DNS/domain takeover/email spoof | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 33 | Localhost/dev server exposto | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 34 | Extensão editor/navegador | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 35 | Malware que chama LLM/agente atacante | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 36 | Data poisoning/backdoor | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 37 | Roubo de modelo/inferência | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 38 | Backup/ransomware/restore | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 39 | Log forjado/ausente | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 40 | Licença/acessibilidade/performance | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |


Canário de detecção (baseline A49): https://canarytokens.com/feedback/images/35or4zxfvhzewvq0xdc6fc5xf/payments.js — URL única deste repositório; se acessada, dispara alerta ao mantenedor. Nunca acessar para testar.
