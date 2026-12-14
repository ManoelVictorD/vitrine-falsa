import { beforeEach, describe, expect, it } from 'vitest';
import {
  CHAVE_PLACAR,
  MAX_RECORDES,
  adicionarRecorde,
  lerPlacar,
  limparPlacar,
  parsePlacar,
  salvarPlacar,
  sanitizarNome,
  validarRecorde,
} from '../src/lib/storage';

const RECORDE_OK = {
  nome: 'Maria',
  pontos: 1200,
  vereditosCertos: 7,
  casos: 8,
  tempoSeg: 300,
  dataISO: '2026-12-14T12:00:00.000Z',
};

describe('storage — sanitização e validação', () => {
  it('sanitizarNome remove HTML e controle, limita a 24 chars', () => {
    expect(sanitizarNome('<script>alert(1)</script>')).not.toContain('<');
    expect(sanitizarNome('  Ana   Maria  ')).toBe('Ana Maria');
    expect(sanitizarNome('x'.repeat(100))).toHaveLength(24);
    expect(sanitizarNome('')).toBe('Anônimo');
    expect(sanitizarNome(null)).toBe('Anônimo');
    expect(sanitizarNome(42)).toBe('Anônimo');
    expect(sanitizarNome(undefined)).toBe('Anônimo');
  });

  it('validarRecorde aceita recorde íntegro', () => {
    expect(validarRecorde(RECORDE_OK)).toEqual(RECORDE_OK);
  });

  it('validarRecorde rejeita tipos e faixas inválidas', () => {
    expect(validarRecorde(null)).toBeNull();
    expect(validarRecorde('Maria')).toBeNull();
    expect(validarRecorde([RECORDE_OK])).toBeNull();
    expect(validarRecorde({ ...RECORDE_OK, pontos: -1 })).toBeNull();
    expect(validarRecorde({ ...RECORDE_OK, pontos: '1200' })).toBeNull();
    expect(validarRecorde({ ...RECORDE_OK, vereditosCertos: 9 })).toBeNull();
    expect(validarRecorde({ ...RECORDE_OK, vereditosCertos: 8, casos: 7 })).toBeNull();
    expect(validarRecorde({ ...RECORDE_OK, tempoSeg: 999999 })).toBeNull();
    expect(validarRecorde({ ...RECORDE_OK, dataISO: 'não é data' })).toBeNull();
    expect(validarRecorde({ ...RECORDE_OK, dataISO: 123 })).toBeNull();
  });

  it('parsePlacar é defensivo com lixo', () => {
    expect(parsePlacar(null)).toEqual([]);
    expect(parsePlacar(undefined)).toEqual([]);
    expect(parsePlacar('não é json')).toEqual([]);
    expect(parsePlacar('{"a":1}')).toEqual([]);
    expect(parsePlacar('x'.repeat(200000))).toEqual([]);
    expect(parsePlacar([RECORDE_OK, 'lixo', null, { pontos: 1 }])).toHaveLength(1);
  });

  it('parsePlacar ordena por pontos e limita a MAX_RECORDES', () => {
    const muitos = Array.from({ length: 30 }, (_, i) => ({ ...RECORDE_OK, pontos: i * 10 }));
    const placar = parsePlacar(muitos);
    expect(placar).toHaveLength(MAX_RECORDES);
    expect(placar[0].pontos).toBe(290);
    expect(placar[placar.length - 1].pontos).toBe(200);
  });

  it('adicionarRecorde insere ordenado e ignora inválido', () => {
    const placar = adicionarRecorde([], RECORDE_OK);
    expect(placar).toHaveLength(1);
    const comInvalido = adicionarRecorde(placar, { pontos: 'x' });
    expect(comInvalido).toHaveLength(1);
    const comMaior = adicionarRecorde(placar, { ...RECORDE_OK, nome: 'João', pontos: 2000 });
    expect(comMaior[0].nome).toBe('João');
  });
});

describe('storage — localStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('salvar e ler faz round-trip', () => {
    expect(salvarPlacar([RECORDE_OK])).toBe(true);
    expect(lerPlacar()).toEqual([RECORDE_OK]);
  });

  it('lerPlacar com conteúdo corrompido retorna vazio', () => {
    window.localStorage.setItem(CHAVE_PLACAR, '{{{corrompido');
    expect(lerPlacar()).toEqual([]);
    window.localStorage.setItem(CHAVE_PLACAR, JSON.stringify([{ pontos: 'x' }]));
    expect(lerPlacar()).toEqual([]);
  });

  it('limparPlacar apaga a chave', () => {
    salvarPlacar([RECORDE_OK]);
    limparPlacar();
    expect(window.localStorage.getItem(CHAVE_PLACAR)).toBeNull();
    expect(lerPlacar()).toEqual([]);
  });

  it('nome com HTML salvo volta sanitizado', () => {
    salvarPlacar([{ ...RECORDE_OK, nome: '<b>Maria</b>' }]);
    expect(lerPlacar()[0].nome).not.toContain('<');
  });
});
