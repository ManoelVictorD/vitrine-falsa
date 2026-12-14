# Teste adversário — Vitrine Falsa

Método security-audit: cada achado candidato foi tentado desprovar no
código real antes de virar correção ou registro.

- **XSS pelo nome do placar:** candidato rejeitado — React escapa texto, não há
  `dangerouslySetInnerHTML`, e `sanitizarNome` remove `<>&"'``\` e controles.
  Coberto por teste com `<script>` e `<b>`.
- **Estado adulterado no localStorage:** `parsePlacar` valida tipo/faixa
  (inclusive vereditos ≤ casos) e descarta o resto; JSON gigante
  (>100 KB) é rejeitado; fuzz nos testes de storage.
- **Manipular pontos/veredito pelo DevTools:** possível no próprio aparelho,
  sem impacto em terceiros (sem ranking público). Aceito e registrado no
  THREAT-MODEL.
- **Ids/sinais/vereditos inválidos na engine:** fuzz com lixo (null, NaN,
  objetos, strings erradas) e pista de outro caso — tudo ignorado,
  invariantes mantidas em 500 ações pseudo-aleatórias (pontos entre 0 e o
  máximo, resultados ≤ 8, caso sempre válido).
- **Acusar loja real por acidente:** teste garante que nenhum nome de marca
  real conhecida aparece nos casos; lojas, domínios e pessoas são fictícios.
- **Framing:** frame-buster + CSP via meta sem diretiva de framing (A39).
- **Canary A49:** geração tentada 4 vezes na publicação; o serviço não
  concluiu a partir do ambiente de construção. Registrado como item aberto
  no THREAT-MODEL e no README — sem reutilizar canário de outro repo.
