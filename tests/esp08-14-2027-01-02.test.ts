// Cobertura de instrucoes (ESP-14, ISTQB CTFL v4.0) sobre o motor do jogo em src/lib/engine.ts (criarJogo, comecar, inspecionar, podeDarVeredito).
// Inventario de instrucoes exercitadas: criacao zerada, transicao para investigando, comecar repetido ignorado, pista inexistente sem efeito, veredito bloqueado antes do minimo de pistas.
// Nivel aceito declarado antes da medicao: toda instrucao listada
// acima executada ao menos uma vez nesta suite; instrucao fora da
// lista nao e declarada coberta. Cobertura de instrucoes nao prova
// correcao nem requisito presente.
import { describe, expect, it } from 'vitest';
import { casoAtualDe, comecar, criarJogo, inspecionar, podeDarVeredito } from '../src/lib/engine';

describe('ESP-14 instrucoes da decisao do motor de investigacao', () => {
  it('jogo nasce zerado e so comeca uma vez', () => {
    const e = criarJogo();
    expect(e.fase).toBe('inicio');
    expect(e.pontos).toBe(0);
    const jogando = comecar(e);
    expect(jogando.fase).toBe('investigando');
    expect(comecar(jogando)).toBe(jogando);
  });
  it('pista inexistente nao muda o estado e veredito espera o minimo', () => {
    const e = comecar(criarJogo());
    expect(inspecionar(e, 'pista-que-nao-existe')).toBe(e);
    expect(inspecionar(e, 42)).toBe(e);
    expect(podeDarVeredito(e)).toBe(false);
    const caso = casoAtualDe(e);
    expect(caso).not.toBeNull();
    const uma = inspecionar(e, caso!.pistas[0].id);
    expect(podeDarVeredito(uma)).toBe(false);
  });
});
