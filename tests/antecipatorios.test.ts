// Testes antecipatórios (A109, 17/12/2026): técnicas além da suíte
// funcional — metamórfico, golden e combinatorial sobre o motor do jogo.
import { describe, expect, it } from 'vitest';
import { CASOS } from '../src/lib/casos';
import {
  classificar, comecar, criarJogo, darVeredito, inspecionar,
  pontuacaoMaxima, proximoCaso, totalCasos,
} from '../src/lib/engine';
import { adicionarRecorde } from '../src/lib/storage';

describe('antecipatórios — metamórfico', () => {
  it('inspecionar/classificar em ordens diferentes rende os mesmos pontos', () => {
    const caso = CASOS[0];
    const jogar = (ordem: number[]) => {
      let e = comecar(criarJogo());
      for (const i of ordem) {
        e = inspecionar(e, caso.pistas[i].id);
        e = classificar(e, caso.pistas[i].id, caso.pistas[i].sinal);
      }
      return darVeredito(e, caso.veredito).estado.pontos;
    };
    const base = jogar([0, 1, 2]);
    expect(jogar([2, 0, 1])).toBe(base);
    expect(jogar([1, 2, 0])).toBe(base);
  });

  it('adicionar recorde pior nunca rebaixa o topo do placar', () => {
    const placar = adicionarRecorde([], { nome: 'Ana', pontos: 500, vereditosCertos: 8, casos: 8, tempoSeg: 90, dataISO: '2026-12-17T00:00:00.000Z' });
    const depois = adicionarRecorde(placar, { nome: 'Bia', pontos: 10, vereditosCertos: 1, casos: 8, tempoSeg: 300, dataISO: '2026-12-17T01:00:00.000Z' });
    expect(depois[0].nome).toBe('Ana');
    expect(depois).toHaveLength(2);
  });
});

describe('antecipatórios — golden + combinatorial', () => {
  it('golden: forma do catálogo de casos não muda sem revisão', () => {
    expect(totalCasos()).toBe(8);
    expect(CASOS.map((c) => c.veredito)).toEqual([
      'golpe', 'legitima', 'golpe', 'golpe', 'legitima', 'golpe', 'golpe', 'golpe',
    ]);
    expect(pontuacaoMaxima()).toBeGreaterThan(8 * 100);
  });

  it('combinatorial: todo caso × veredito possível é aceito ou recusado sem quebrar', () => {
    for (const caso of CASOS) {
      for (const v of ['golpe', 'legitima'] as const) {
        let e = comecar(criarJogo());
        // posiciona no caso alvo jogando os anteriores com veredito qualquer
        while (e.casoAtual < CASOS.indexOf(caso)) {
          const atual = CASOS[e.casoAtual];
          for (const pista of atual.pistas.slice(0, 3)) {
            e = classificar(inspecionar(e, pista.id), pista.id, pista.sinal);
          }
          e = darVeredito(e, atual.veredito).estado;
          e = proximoCaso(e);
        }
        for (const pista of caso.pistas.slice(0, 3)) {
          e = classificar(inspecionar(e, pista.id), pista.id, pista.sinal);
        }
        const r = darVeredito(e, v);
        expect(r.resultado?.vereditoCerto).toBe(v === caso.veredito);
      }
    }
  });
});
