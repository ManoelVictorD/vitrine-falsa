import { describe, expect, it } from 'vitest';
import { CASOS } from '../src/lib/casos';
import {
  MIN_PISTAS_PARA_VEREDITO,
  PONTOS_PISTA_CERTA,
  PONTOS_VEREDITO_CERTO,
  casoAtualDe,
  classificar,
  comecar,
  criarJogo,
  darVeredito,
  formatarTempo,
  inspecionar,
  pistasClassificadas,
  podeDarVeredito,
  pontuacaoMaxima,
  progresso,
  proximoCaso,
  tick,
  tituloFinal,
  totalCasos,
  vereditosCertos,
} from '../src/lib/engine';
import type { EstadoJogo } from '../src/lib/engine';

/** Joga um caso classificando todas as pistas do jeito certo. */
function jogarCasoPerfeito(estado: EstadoJogo): EstadoJogo {
  const caso = casoAtualDe(estado);
  if (!caso) throw new Error('sem caso');
  let e = estado;
  for (const pista of caso.pistas) {
    e = inspecionar(e, pista.id);
    e = classificar(e, pista.id, pista.sinal);
  }
  const { estado: depois, resultado } = darVeredito(e, caso.veredito);
  if (!resultado) throw new Error('veredito recusado');
  return proximoCaso(depois);
}

describe('engine — fluxo básico', () => {
  it('criarJogo começa na fase inicio, zerado', () => {
    const e = criarJogo();
    expect(e.fase).toBe('inicio');
    expect(e.pontos).toBe(0);
    expect(e.resultados).toHaveLength(0);
  });

  it('comecar entra em investigação no caso 1', () => {
    const e = comecar(criarJogo());
    expect(e.fase).toBe('investigando');
    expect(e.casoAtual).toBe(0);
    expect(casoAtualDe(e)?.id).toBe(CASOS[0].id);
  });

  it('comecar no meio do jogo é ignorado', () => {
    const e = comecar(criarJogo());
    expect(comecar(e)).toBe(e);
  });

  it('inspecionar revela a pista e é idempotente', () => {
    let e = comecar(criarJogo());
    const pista = CASOS[0].pistas[0];
    e = inspecionar(e, pista.id);
    expect(e.inspecionadas).toEqual([pista.id]);
    expect(inspecionar(e, pista.id)).toBe(e);
  });

  it('não classifica pista não inspecionada', () => {
    const e = comecar(criarJogo());
    const pista = CASOS[0].pistas[0];
    expect(classificar(e, pista.id, 'golpe')).toBe(e);
  });

  it('classificar de novo troca a escolha', () => {
    let e = comecar(criarJogo());
    const pista = CASOS[0].pistas[0];
    e = inspecionar(e, pista.id);
    e = classificar(e, pista.id, 'golpe');
    e = classificar(e, pista.id, 'ok');
    expect(e.classificacoes[pista.id]).toBe('ok');
    expect(pistasClassificadas(e)).toBe(1);
  });

  it('veredito exige o mínimo de pistas classificadas', () => {
    let e = comecar(criarJogo());
    expect(podeDarVeredito(e)).toBe(false);
    for (const pista of CASOS[0].pistas.slice(0, MIN_PISTAS_PARA_VEREDITO - 1)) {
      e = classificar(inspecionar(e, pista.id), pista.id, pista.sinal);
    }
    expect(podeDarVeredito(e)).toBe(false);
    const terceira = CASOS[0].pistas[MIN_PISTAS_PARA_VEREDITO - 1];
    e = classificar(inspecionar(e, terceira.id), terceira.id, terceira.sinal);
    expect(podeDarVeredito(e)).toBe(true);
  });

  it('veredito recusado não muda o estado', () => {
    const e = comecar(criarJogo());
    const { estado, resultado } = darVeredito(e, 'golpe');
    expect(resultado).toBeNull();
    expect(estado).toBe(e);
  });
});

describe('engine — pontuação', () => {
  it('caso perfeito: 5 pistas certas + veredito certo', () => {
    let e = comecar(criarJogo());
    const caso = CASOS[0];
    for (const pista of caso.pistas) e = classificar(inspecionar(e, pista.id), pista.id, pista.sinal);
    const { estado, resultado } = darVeredito(e, caso.veredito);
    expect(resultado?.pistasCertas).toBe(5);
    expect(resultado?.pontosPistas).toBe(5 * PONTOS_PISTA_CERTA);
    expect(resultado?.pontosVeredito).toBe(PONTOS_VEREDITO_CERTO);
    expect(resultado?.bonusSequencia).toBe(0);
    expect(estado.pontos).toBe(5 * PONTOS_PISTA_CERTA + PONTOS_VEREDITO_CERTO);
    expect(estado.fase).toBe('revelacao');
  });

  it('pista errada custa pontos, sem deixar o caso negativo', () => {
    let e = comecar(criarJogo());
    const caso = CASOS[0];
    // Classifica 3 pistas do jeito errado.
    for (const pista of caso.pistas.slice(0, 3)) {
      e = classificar(inspecionar(e, pista.id), pista.id, pista.sinal === 'golpe' ? 'ok' : 'golpe');
    }
    const { resultado } = darVeredito(e, caso.veredito === 'golpe' ? 'legitima' : 'golpe');
    expect(resultado?.pistasCertas).toBe(0);
    expect(resultado?.pontosPistas).toBe(0);
    expect(resultado?.pontosCaso).toBe(0);
    expect(resultado?.vereditoCerto).toBe(false);
  });

  it('bônus de sequência cresce e tem teto', () => {
    let e = comecar(criarJogo());
    const bonus: number[] = [];
    while (e.fase === 'investigando') {
      const caso = casoAtualDe(e);
      if (!caso) break;
      let atual = e;
      for (const pista of caso.pistas) atual = classificar(inspecionar(atual, pista.id), pista.id, pista.sinal);
      const { estado, resultado } = darVeredito(atual, caso.veredito);
      bonus.push(resultado?.bonusSequencia ?? -1);
      e = proximoCaso(estado);
    }
    expect(bonus).toEqual([0, 10, 20, 30, 40, 50, 50, 50]);
  });

  it('jogo perfeito atinge a pontuação máxima e termina em final', () => {
    let e = comecar(criarJogo());
    while (e.fase === 'investigando') e = jogarCasoPerfeito(e);
    expect(e.fase).toBe('final');
    expect(e.pontos).toBe(pontuacaoMaxima());
    expect(vereditosCertos(e)).toBe(totalCasos());
    expect(progresso(e)).toBe(1);
    expect(tituloFinal(e)).toContain('Olho de águia');
  });

  it('errar o veredito zera a sequência', () => {
    let e = comecar(criarJogo());
    e = jogarCasoPerfeito(e);
    expect(e.sequencia).toBe(1);
    const caso = casoAtualDe(e);
    if (!caso) throw new Error('sem caso');
    let atual = e;
    for (const pista of caso.pistas) atual = classificar(inspecionar(atual, pista.id), pista.id, pista.sinal);
    const { estado } = darVeredito(atual, caso.veredito === 'golpe' ? 'legitima' : 'golpe');
    expect(estado.sequencia).toBe(0);
    expect(estado.melhorSequencia).toBe(1);
  });

  it('proximoCaso limpa pistas e classificações', () => {
    let e = comecar(criarJogo());
    e = jogarCasoPerfeito(e);
    expect(e.casoAtual).toBe(1);
    expect(e.inspecionadas).toEqual([]);
    expect(e.classificacoes).toEqual({});
  });

  it('proximoCaso fora da revelação é ignorado', () => {
    const e = comecar(criarJogo());
    expect(proximoCaso(e)).toBe(e);
  });

  it('reiniciar a partir do final zera tudo', () => {
    let e = comecar(criarJogo());
    while (e.fase === 'investigando') e = jogarCasoPerfeito(e);
    const novo = comecar(e);
    expect(novo.fase).toBe('investigando');
    expect(novo.pontos).toBe(0);
    expect(novo.resultados).toHaveLength(0);
  });
});

describe('engine — relógio e títulos', () => {
  it('tick só anda investigando/revelação', () => {
    expect(tick(criarJogo(), 5).tempoSeg).toBe(0);
    const e = comecar(criarJogo());
    expect(tick(e, 5).tempoSeg).toBe(5);
    expect(tick(e).tempoSeg).toBe(1);
  });

  it('tick rejeita segundos inválidos e limita o passo', () => {
    const e = comecar(criarJogo());
    for (const invalido of [0, -3, Number.NaN, Number.POSITIVE_INFINITY, '5', null, {}]) {
      expect(tick(e, invalido)).toBe(e);
    }
    expect(tick(e, 999999).tempoSeg).toBe(3600);
  });

  it('formatarTempo formata e rejeita inválidos', () => {
    expect(formatarTempo(0)).toBe('00:00');
    expect(formatarTempo(65)).toBe('01:05');
    expect(formatarTempo(600)).toBe('10:00');
    expect(formatarTempo(-1)).toBe('--:--');
    expect(formatarTempo('60')).toBe('--:--');
    expect(formatarTempo(Number.NaN)).toBe('--:--');
  });

  it('tituloFinal cobre as faixas de desempenho', () => {
    const base = criarJogo();
    const comCertos = (n: number): EstadoJogo => ({
      ...base,
      fase: 'final',
      resultados: CASOS.map((c, i) => ({
        casoId: c.id,
        vereditoDado: c.veredito,
        vereditoCerto: i < n,
        pistasClassificadas: 5,
        pistasCertas: 5,
        pontosPistas: 100,
        pontosVeredito: i < n ? 100 : 0,
        bonusSequencia: 0,
        pontosCaso: 100,
      })),
    });
    expect(tituloFinal(comCertos(8))).toContain('Olho de águia');
    expect(tituloFinal(comCertos(7))).toContain('Investigador');
    expect(tituloFinal(comCertos(5))).toContain('esperto');
    expect(tituloFinal(comCertos(3))).toContain('treinamento');
    expect(tituloFinal(comCertos(0))).toContain('Primeira ronda');
  });
});

describe('engine — fuzz de entradas inválidas', () => {
  const lixo: unknown[] = [null, undefined, 42, -1, {}, [], '', 'golpe', 'ok', true, Number.NaN];

  it('inspecionar/classificar/darVeredito nunca lançam com lixo', () => {
    const e = comecar(criarJogo());
    for (const valor of lixo) {
      expect(() => inspecionar(e, valor)).not.toThrow();
      expect(() => classificar(e, valor, valor)).not.toThrow();
      expect(() => darVeredito(e, valor)).not.toThrow();
      expect(() => tick(e, valor)).not.toThrow();
    }
  });

  it('pista de outro caso não vaza para o caso atual', () => {
    const e = comecar(criarJogo());
    const pistaOutroCaso = CASOS[1].pistas[0];
    expect(inspecionar(e, pistaOutroCaso.id)).toBe(e);
  });

  it('ações fora de fase são ignoradas', () => {
    const inicio = criarJogo();
    expect(inspecionar(inicio, CASOS[0].pistas[0].id)).toBe(inicio);
    expect(classificar(inicio, CASOS[0].pistas[0].id, 'golpe')).toBe(inicio);
    expect(darVeredito(inicio, 'golpe').resultado).toBeNull();
  });

  it('sequência aleatória de ações mantém invariantes', () => {
    // Fuzz determinístico (LCG) — 500 ações mistas.
    let semente = 123456789;
    const rand = () => {
      semente = (semente * 1103515245 + 12345) % 2147483648;
      return semente / 2147483648;
    };
    let e = comecar(criarJogo());
    const todasPistas = CASOS.flatMap((c) => c.pistas.map((p) => p.id));
    for (let i = 0; i < 500; i++) {
      const acao = Math.floor(rand() * 5);
      const pistaId = todasPistas[Math.floor(rand() * todasPistas.length)];
      if (acao === 0) e = inspecionar(e, pistaId);
      else if (acao === 1) e = classificar(e, pistaId, rand() < 0.5 ? 'golpe' : 'ok');
      else if (acao === 2) e = darVeredito(e, rand() < 0.5 ? 'golpe' : 'legitima').estado;
      else if (acao === 3) e = proximoCaso(e);
      else e = tick(e, Math.floor(rand() * 10));
      expect(e.pontos).toBeGreaterThanOrEqual(0);
      expect(e.pontos).toBeLessThanOrEqual(pontuacaoMaxima());
      expect(e.resultados.length).toBeLessThanOrEqual(totalCasos());
      expect(e.casoAtual).toBeGreaterThanOrEqual(0);
      expect(e.casoAtual).toBeLessThan(totalCasos());
      expect(e.tempoSeg).toBeGreaterThanOrEqual(0);
    }
  });
});
