# ADR 0001 — Registro de decisões de arquitetura

Status: aceito (2026-12-18, elevação ESP-02).

## Contexto
Vitrine Falsa — jogo web de investigação da compra de Natal: a loja falsa copia a vitrine, compra anúncio patrocinado e só aceita Pix para conta laranja. Inspecione domínio, desconto, cartão que dá erro e recebedor do Pix em 8 casos de dezembro/2026, marque cada sinal, dê o veredito e aprenda a explicação em linguagem simples. 100% local, offline, sem conta. evolui com auditorias recorrentes de especialistas
(ESP-01–21). Decisão relevante sem registro vira retrabalho e regressão.

## Decisão
Toda decisão estrutural (fronteira de módulo, dependência, formato de
dado, controle de segurança, superfície pública) ganha um ADR numerado
nesta pasta, com contexto, decisão, alternativas e consequência.
Núcleo de regra de negócio fica puro e testável; borda (UI, rede, disco)
depende do núcleo, nunca o contrário (fitness conferida nos testes).

## Consequência
Histórico auditável; revisão de arquitetura compara código × ADR.
