# Especialistas por disciplina — vitrine-falsa (A110/F93)

Vereditos amarrados ao HEAD base `3198e3a38833ae56e3d2bf8832184642eabc535c` e ao commit que contém
este arquivo (correção do fechamento total de 17/12/2026, um dono por
repo, HEAD relido antes do push, CI e reauditoria até aprovar).
Especialista aqui é repertório de elite da disciplina aplicado com
método e critério verificável — veredito sem referência/método/
evidência seria NÃO PASSA do próprio departamento.

Domínio: jogo de investigação de lojas falsas de Natal (8 casos, pistas, veredito, placar local)
Identidade: letreiro neon de vitrine à noite, etiqueta de desconto girada, papel/noite/anúncio
Evidência bruta desta passada: axe serious color-contrast 4,48:1 corrigido escurecendo anuncio-600; QA visual verde nos 3 viewports; estados carregando/vazio/erro exercitados.

| ID | Departamento | Veredito | Referência (arsenal/skill da disciplina) | Método/critério verificável | Evidência |
|---|---|---|---|---|---|
| ESP-01 | Produto/requisitos | **PASSA** | arsenal: dor real de mercado + critérios de aceite (conhecimento-engenharia §1) | Jobs-to-be-done + aceite verificável por fluxo | fluxo principal exercitado no QA visual e na suíte |
| ESP-02 | Arquitetura de software | **PASSA** | arsenal §2 (produtos reais, fronteiras) + ADRs em docs/architecture.md | fronteiras módulo/domínio, sem monolito >800 linhas | arquivos de código abaixo do teto; docs/architecture.md |
| ESP-03 | UX/UI/design system | **PASSA** | arsenal §3/§6: shadcn/ui, awesome-design-systems, @chase.h.ai anti-genérico | tokens próprios + hierarquia + screenshot olhado 1440/768/390 | qa-visual no CI + baseline versionada + veredito visual no relatório do grupo |
| ESP-04 | Front-end | **PASSA** | arsenal: tailwindcss, Radix/Base UI (primitivas acessíveis) | console-zero (console+pageerror+requestfailed) e estados reais | scripts/qa-visual.mjs reprovando qualquer mensagem |
| ESP-05 | Back-end/API | N/A | OWASP CheatSheetSeries + contratos/idempotência (conhecimento §1) | validação no servidor, erro tratado, sem segredo no cliente | N/A por superfície inexistente: sem API/serviço próprio — processamento 100% local no navegador/CLI |
| ESP-06 | Dados/BI | N/A | arsenal §visualização de dados + conhecimento §6 Decision Intelligence | frescor, qualidade e proveniência do dado exibido | N/A por superfície inexistente: sem dashboard de dados/BI — conteúdo do domínio, sem série analítica |
| ESP-07 | Mobile | **PASSA** | HIG/Material (awesome-design-systems) + touch targets ≥44px | viewport 390 sem overflow/corte, toque real | screenshot mobile do qa-visual |
| ESP-08 | Desktop | N/A | arsenal §desktop apps (empacotamento/atualização) | superfície desktop empacotada | N/A por superfície inexistente: sem aplicativo desktop empacotado — superfície é web/CLI |
| ESP-09 | IoT/embarcado | N/A | HIL/OTA/memória (matriz de testes) | firmware/hardware presente | N/A por superfície inexistente: sem firmware/hardware — nenhuma superfície IoT/embarcada |
| ESP-10 | Cloud/DevOps/SRE | **PASSA** | arsenal §DevOps: CI/CD, custo zero, IaC policy | CI verde no HEAD, actions pinadas por SHA + actions.lock | workflows do repo + lockfile de actions |
| ESP-11 | Segurança ofensiva | **PASSA** | PayloadsAllTheThings + SecLists + abuse cases | adversarial/fuzz executados, achado vira teste | suíte adversarial/fuzz no CI |
| ESP-12 | Segurança defensiva/AppSec | **PASSA** | OWASP CheatSheetSeries, awesome-security, canário A49 | SAST/DAST/SCA/secret-scan sem alerta aberto não-Scorecard | workflows de segurança + code scanning |
| ESP-13 | Privacidade/LGPD/governança IA | **PASSA** | conhecimento §7 LGPD + minimização | dado pessoal mínimo, local quando possível, sem envio oculto | CSP restritiva + textos de privacidade da UI |
| ESP-14 | QA/testes todas camadas | PASSA | matriz-camadas-testes (51 linhas) + A109 antecipatórios | coverage com threshold, mutação com break, ≥2 técnicas antecipatórias | suíte + testes/antecipatórios do repo. resolução ESP-14 2026-12-21: 6 linhas GAP da MATRIZ-TESTES fechadas (5 teste novo no CI, 0 evidência existente citada, 1 N/A por superfície); matriz sem GAP. |
| ESP-15 | Performance | **PASSA** | budget medido (ratchet A86): bytes/load ou p95 | teto registrado, estouro reprova | performance-budget no CI |
| ESP-16 | Acessibilidade | **PASSA** | a11yproject + WCAG 2.1 AA + axe-core | axe critical/serious = 0 nos 3 viewports, foco visível | qa-visual (axe real no navegador) |
| ESP-17 | Código limpo/higiene | **PASSA** | A107: lint/format/type reais, TODO com dono/data | lint+type reprovando no CI, sem TODO órfão/monolito | jobs de lint/typecheck do CI |
| ESP-18 | Documentação/DX | **PASSA** | README executável + DESIGN.md + MATRIZ-TESTES | onboarding reproduzível, decisões registradas | docs/ do repo |
| ESP-19 | Release/supply chain | **PASSA** | SBOM, pinning, proveniência, rollback (conhecimento §3) | lockfile íntegro, dependências pinadas/auditadas | sbom + dependency-review + lockfile no CI |
| ESP-20 | Observabilidade/incidente | **PASSA** | runbook + uptime + console-zero (conhecimento §observabilidade) | falha visível, nunca silenciosa; INCIDENT-RESPONSE quando aplicável | uptime/console-check no CI |
| ESP-21 | Dados/ML/IA | N/A | eval/drift/prompt injection (conhecimento §2) | superfície ML/IA presente e avaliada | N/A por superfície inexistente: sem modelo ML/IA — regras determinísticas auditáveis |

Cadeia referência → decisão → evidência (resumo): referências do
arsenal/conhecimento citadas por departamento acima → decisões de
preservar funcionalidade/identidade e corrigir só o reprovado →
evidências executáveis no CI (qa-visual, suíte, lint/type, segurança)
e screenshots olhados registrados no relatório do grupo 7.

## Veredito ESP-20 em 2026-12-23 (frente RUNBOOK-B)

ESP-20 PASSA em 2026-12-23: runbook generico substituido por roteiro especifico do vitrine-falsa, com sintomas de caso, pontuacao e placar local, comandos reais do package.json (mutation, console-check, perf-budget, teclado-check), mitigacao em casos.ts e engine.ts e limiar de 1% do docs/SLO.md. Evidencia: docs/RUNBOOK.md neste commit e CI do HEAD.

## ESP-08 a ESP-14 em 2027-01-02, Vitrine Falsa

Base conferida antes da edicao: 7c81fd7af27e227227579e7c6ad9c5a107fbbc99. Jogo de
investigacao sobre loja falsa: a regua foi o motor de casos nao
parar e nao vazar nada de quem joga.

- ESP-08: N/A nomeado. Sem Electron e sem download de arquivo; o
  jogo roda na pagina publicada.
- ESP-09: N/A nomeado. Nenhum dispositivo fisico faz parte do jogo.
- ESP-10: PASSA. O SLO registra o modo leve: sem imagem nem
  animacao o caso segue inteiro, com a mesma pontuacao e aviso
  discreto de parcial.
- ESP-11: N/A nomeado. Nao existe login; progresso e local e nenhum
  identificador de sessao e emitido.
- ESP-12: PASSA. Execucao so com react, react-dom e as fontes
  Archivo e Work Sans do Fontsource, versoes presas no lockfile,
  dependabot ativo e socket.yml vigiando pacote novo. Nenhuma
  biblioteca de seguranca caseira substitui componente consagrado.
- ESP-13: N/A nomeado. O jogo nao coleta dado pessoal; casos sao
  ficticios e o placar nao sai do navegador.
- ESP-14: PASSA. O teste novo executa criarJogo, comecar repetido,
  pista inexistente e veredito antes do minimo, com o inventario de
  instrucoes declarado no topo do arquivo.

## ESP-15 a ESP-21 (2027-01-02)

Passada de aplicacao das sete praticas da fila de elevacao sobre o
HEAD base 30503636428482f3bf8e51cec543201053423a1a. Matriz da celula
por celula, com N/A nomeado pela superficie buscada no codigo:

- ESP-15: N/A. O jogo e texto, cor e forma; nenhum img de conteudo na
  tela, e o raster presente e baseline visual de teste. O img do fuzz
  e carga adversarial, nao imagem servida.
- ESP-16: PASSA, aplicado nesta passada. O titulo da pagina agora
  acompanha a aba aberta entre Jogar, Guia dos sinais, Recordes e
  Fontes, sem placar, sem nome de jogador e sem caso investigado.
- ESP-17: PASSA. O goto da QA visual que devolvia null em silencio
  passou a avisar com nome no terminal; check-links justificado e o
  catch do console-check ja tinha motivo no lugar.
- ESP-18: PASSA. .env.example novo com CHROME_PATH,
  CHROMIUM_EXECUTABLE, FUZZ_RUNS, QA_VISUAL_SHOTS e ESP14_ROOT, mais CI
  e GITHUB_TOKEN, tudo sem valor real; .gitignore ja protegia .env.
- ESP-19: PASSA. dependency-review apenas em pull_request,
  fail-on-severity high, action por SHA completo no ci.yml relido.
- ESP-20: PASSA. Criterio de chamado proprio em docs/SLO.md para o dia
  em que o jogo ensinar o sinal errado.
- ESP-21: N/A. Casos ficticios pontuados por regra deterministica de
  pistas; nenhum modelo aprende com o placar de quem joga.
