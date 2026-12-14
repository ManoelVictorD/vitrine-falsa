// A46 — fuzzing da entrada não confiável real (auditoria 14/12/2026):
// o placar lido do localStorage (parsePlacar/validarRecorde/sanitizarNome)
// e as ações do motor com ids hostis. Invariantes: nunca lança; nome sem
// HTML/controle e <= 24 chars; placar <= MAX_RECORDES e ordenado; estado
// do jogo sempre finito e dentro das faixas. RNG determinístico com
// semente fixa: falha reproduz sempre igual. FUZZ_RUNS escala (CI: 5000).
import { describe, expect, it } from 'vitest';
import {
  MAX_RECORDES, adicionarRecorde, parsePlacar, sanitizarNome, validarRecorde,
} from '../src/lib/storage';
import {
  casoAtualDe, classificar, comecar, criarJogo, darVeredito, formatarTempo, inspecionar,
  progresso, proximoCaso, tick,
} from '../src/lib/engine';

const RUNS = Number(process.env.FUZZ_RUNS ?? 1000);
function rng(semente: number) {
  let h = semente >>> 0;
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h ^= h >>> 13;
    return (h >>> 0) / 4294967295;
  };
}
const HOSTIS: unknown[] = [
  '__proto__', 'constructor', 'prototype', '', 'x'.repeat(5000), null,
  undefined, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY,
  -1, 0, 1e9, {}, [], ['<script>'], '<script>alert(1)</script>',
  { nome: '<img src=x onerror=alert(1)>' }, '\u0000\u001f\u007f',
];
function lixo(aleatorio: () => number, profundidade = 0): unknown {
  const r = aleatorio();
  if (profundidade > 3 || r < 0.45) return HOSTIS[Math.floor(aleatorio() * HOSTIS.length)];
  if (r < 0.7) return Array.from({ length: Math.floor(aleatorio() * 12) }, () => lixo(aleatorio, profundidade + 1));
  const obj: Record<string, unknown> = {};
  const chaves = ['nome', 'pontos', 'vereditosCertos', 'casos', 'tempoSeg', 'dataISO',
    'version', 'bestScore', 'bestCombo', 'gamesPlayed', 'totalCorrect',
    'totalAnswered', 'totalXp', 'recentAccuracy', 'byChannel', 'whatsapp',
    'sms', 'email', 'correct', 'total', '__proto__', 'constructor'];
  for (let i = 0; i < 6; i++) obj[chaves[Math.floor(aleatorio() * chaves.length)]] = lixo(aleatorio, profundidade + 1);
  return obj;
}

describe('fuzz do placar/engine (A46)', () => {
  it(`${RUNS} placares hostis nunca quebram nem violam os limites`, () => {
    const aleatorio = rng(20261214);
    for (let i = 0; i < RUNS; i++) {
      const bruto = lixo(aleatorio);
      const placar = parsePlacar(aleatorio() < 0.5 ? JSON.stringify(bruto) : bruto);
      expect(placar.length).toBeLessThanOrEqual(MAX_RECORDES);
      for (let j = 0; j < placar.length; j++) {
        const rec = placar[j];
        expect(rec.nome.length).toBeLessThanOrEqual(24);
        // eslint-disable-next-line no-control-regex
        expect(rec.nome).not.toMatch(/[<>&"'`\\\u0000-\u001F\u007F]/);
        expect(Number.isFinite(rec.pontos)).toBe(true);
        if (j > 0) expect(placar[j - 1].pontos).toBeGreaterThanOrEqual(rec.pontos);
      }
      const nome = sanitizarNome(bruto);
      expect(nome.length).toBeLessThanOrEqual(24);
      expect(nome).not.toMatch(/[<>&"'`\\]/);
      validarRecorde(bruto);
      expect(adicionarRecorde(placar, bruto).length).toBeLessThanOrEqual(MAX_RECORDES);
    }
  });

  it(`${RUNS} partidas com ações hostis mantêm os invariantes`, () => {
    const aleatorio = rng(42);
    for (let i = 0; i < RUNS; i++) {
      let estado = comecar(criarJogo());
      for (let passo = 0; passo < 30; passo++) {
        const hostil = HOSTIS[Math.floor(aleatorio() * HOSTIS.length)];
        const caso = casoAtualDe(estado);
        const pistaValida = caso?.pistas[Math.floor(aleatorio() * caso.pistas.length)]?.id;
        const id = aleatorio() < 0.6 ? pistaValida : hostil;
        const acao = Math.floor(aleatorio() * 6);
        if (acao === 0) estado = inspecionar(estado, id);
        else if (acao === 1) estado = classificar(estado, id, aleatorio() < 0.7 ? (aleatorio() < 0.5 ? 'golpe' : 'ok') : hostil);
        else if (acao === 2) estado = darVeredito(estado, aleatorio() < 0.7 ? (aleatorio() < 0.5 ? 'golpe' : 'legitima') : hostil).estado;
        else if (acao === 3) estado = proximoCaso(estado);
        else if (acao === 4) estado = tick(estado, hostil as number);
        else formatarTempo(hostil);
        expect(Number.isFinite(estado.pontos)).toBe(true);
        expect(estado.pontos).toBeGreaterThanOrEqual(0);
        expect(progresso(estado)).toBeGreaterThanOrEqual(0);
        expect(progresso(estado)).toBeLessThanOrEqual(1);
      }
    }
  });
});
