# SLO e recuperação — Vitrine Falsa — o jogo de investigação da compra de Natal

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Degradacao graciosa com resultado parcial (2027-01-02, ESP-10)

O jogo de investigacao nao pode parar no meio do caso. Gatilho:
fonte ou imagem da vitrine que nao baixa, ou aparelho lento com
animacao pesada. Modo degradado aceito: o caso continua jogavel com
texto e pistas completas, sem a camada visual decorativa, e a
pontuacao segue a mesma regra. O parcial aparece como aviso discreto
de modo leve, nunca como pista escondida nem caso encurtado.
Exercicio: os testes do motor rodam sem nenhuma imagem e provam o
fluxo inteiro; a volta ao visual completo acontece no proximo
carregamento bem-sucedido. Chave rapida: reduzir movimento nas
preferencias do sistema ja corta a animacao sem tocar no jogo.

## Quando chamar uma pessoa (ESP-20, 2027-01-02)

Chama uma pessoa quando uma pista ou o veredito do jogo passa a
ensinar o contrario do sinal real de golpe, por exemplo tratando Pix
para laranja como detalhe menor, porque o treino errado sai daqui
para a compra de verdade. Jogo que nao abre na vespera de Natal
tambem chama. Erro de placar local ou recorde que nao salva espera a
proxima rodada sem acordar ninguem.
