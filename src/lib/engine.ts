/**
 * engine.ts — regras puras do Vitrine Falsa (sem React, sem DOM).
 *
 * Fluxo de cada caso: inspecionar pistas → classificar cada pista
 * ("sinal de golpe" ou "parece normal") → dar o veredito (golpe ou
 * legítima) → revelação com a explicação de cada sinal.
 *
 * Toda entrada inválida é rejeitada sem quebrar o estado (fuzz nos
 * testes): ids desconhecidos, tipos errados e ações fora de fase são
 * ignorados, nunca lançam exceção.
 */
import { CASOS } from './casos';
import type { Caso, Sinal, Veredito } from './casos';

export type Fase = 'inicio' | 'investigando' | 'revelacao' | 'final';

export const MIN_PISTAS_PARA_VEREDITO = 3;
export const PONTOS_PISTA_CERTA = 20;
export const PENALIDADE_PISTA_ERRADA = 5;
export const PONTOS_VEREDITO_CERTO = 100;
export const BONUS_SEQUENCIA_MAX = 50;

export interface ResultadoCaso {
  casoId: string;
  vereditoDado: Veredito;
  vereditoCerto: boolean;
  pistasClassificadas: number;
  pistasCertas: number;
  pontosPistas: number;
  pontosVeredito: number;
  bonusSequencia: number;
  pontosCaso: number;
}

export interface EstadoJogo {
  fase: Fase;
  casoAtual: number;
  inspecionadas: string[];
  classificacoes: Record<string, Sinal>;
  resultados: ResultadoCaso[];
  pontos: number;
  sequencia: number;
  melhorSequencia: number;
  tempoSeg: number;
}

export function criarJogo(): EstadoJogo {
  return {
    fase: 'inicio',
    casoAtual: 0,
    inspecionadas: [],
    classificacoes: {},
    resultados: [],
    pontos: 0,
    sequencia: 0,
    melhorSequencia: 0,
    tempoSeg: 0,
  };
}

export function comecar(estado: EstadoJogo): EstadoJogo {
  if (estado.fase !== 'inicio' && estado.fase !== 'final') return estado;
  return { ...criarJogo(), fase: 'investigando' };
}

export function casoAtualDe(estado: EstadoJogo): Caso | null {
  return CASOS[estado.casoAtual] ?? null;
}

export function totalCasos(): number {
  return CASOS.length;
}

/** Pontuação máxima teórica (todas as pistas + vereditos + bônus). */
export function pontuacaoMaxima(): number {
  let total = 0;
  CASOS.forEach((caso, i) => {
    total += caso.pistas.length * PONTOS_PISTA_CERTA;
    total += PONTOS_VEREDITO_CERTO;
    total += Math.min(i * 10, BONUS_SEQUENCIA_MAX);
  });
  return total;
}

function pistaDoCasoAtual(estado: EstadoJogo, pistaId: unknown) {
  if (typeof pistaId !== 'string') return null;
  const caso = casoAtualDe(estado);
  if (!caso) return null;
  return caso.pistas.find((p) => p.id === pistaId) ?? null;
}

/** Inspeciona uma pista (revela o detalhe). Idempotente. */
export function inspecionar(estado: EstadoJogo, pistaId: unknown): EstadoJogo {
  if (estado.fase !== 'investigando') return estado;
  const pista = pistaDoCasoAtual(estado, pistaId);
  if (!pista) return estado;
  if (estado.inspecionadas.includes(pista.id)) return estado;
  return { ...estado, inspecionadas: [...estado.inspecionadas, pista.id] };
}

/**
 * Classifica uma pista já inspecionada. Classificar de novo troca a
 * escolha (o jogador pode mudar de ideia antes do veredito).
 */
export function classificar(estado: EstadoJogo, pistaId: unknown, sinal: unknown): EstadoJogo {
  if (estado.fase !== 'investigando') return estado;
  if (sinal !== 'golpe' && sinal !== 'ok') return estado;
  const pista = pistaDoCasoAtual(estado, pistaId);
  if (!pista) return estado;
  if (!estado.inspecionadas.includes(pista.id)) return estado;
  return { ...estado, classificacoes: { ...estado.classificacoes, [pista.id]: sinal } };
}

export function pistasClassificadas(estado: EstadoJogo): number {
  const caso = casoAtualDe(estado);
  if (!caso) return 0;
  return caso.pistas.filter((p) => estado.classificacoes[p.id] !== undefined).length;
}

export function podeDarVeredito(estado: EstadoJogo): boolean {
  return estado.fase === 'investigando' && pistasClassificadas(estado) >= MIN_PISTAS_PARA_VEREDITO;
}

/**
 * Dá o veredito do caso atual e pontua: pistas certas valem
 * PONTOS_PISTA_CERTA, erradas custam PENALIDADE_PISTA_ERRADA (o caso
 * nunca fica negativo), veredito certo vale PONTOS_VEREDITO_CERTO mais
 * bônus pela sequência de vereditos certos.
 */
export function darVeredito(
  estado: EstadoJogo,
  veredito: unknown,
): { estado: EstadoJogo; resultado: ResultadoCaso | null } {
  if (!podeDarVeredito(estado)) return { estado, resultado: null };
  if (veredito !== 'golpe' && veredito !== 'legitima') return { estado, resultado: null };
  const caso = casoAtualDe(estado);
  if (!caso) return { estado, resultado: null };

  let certas = 0;
  let classificadas = 0;
  for (const pista of caso.pistas) {
    const escolha = estado.classificacoes[pista.id];
    if (escolha === undefined) continue;
    classificadas += 1;
    if (escolha === pista.sinal) certas += 1;
  }
  const erradas = classificadas - certas;
  const pontosPistas = Math.max(0, certas * PONTOS_PISTA_CERTA - erradas * PENALIDADE_PISTA_ERRADA);
  const vereditoCerto = veredito === caso.veredito;
  const sequencia = vereditoCerto ? estado.sequencia + 1 : 0;
  const bonusSequencia = vereditoCerto ? Math.min((sequencia - 1) * 10, BONUS_SEQUENCIA_MAX) : 0;
  const pontosVeredito = vereditoCerto ? PONTOS_VEREDITO_CERTO : 0;
  const resultado: ResultadoCaso = {
    casoId: caso.id,
    vereditoDado: veredito,
    vereditoCerto,
    pistasClassificadas: classificadas,
    pistasCertas: certas,
    pontosPistas,
    pontosVeredito,
    bonusSequencia,
    pontosCaso: pontosPistas + pontosVeredito + bonusSequencia,
  };
  return {
    estado: {
      ...estado,
      fase: 'revelacao',
      resultados: [...estado.resultados, resultado],
      pontos: estado.pontos + resultado.pontosCaso,
      sequencia,
      melhorSequencia: Math.max(estado.melhorSequencia, sequencia),
    },
    resultado,
  };
}

/** Avança da revelação para o próximo caso (ou para o final). */
export function proximoCaso(estado: EstadoJogo): EstadoJogo {
  if (estado.fase !== 'revelacao') return estado;
  const proximo = estado.casoAtual + 1;
  if (proximo >= CASOS.length) {
    return { ...estado, fase: 'final', inspecionadas: [], classificacoes: {} };
  }
  return {
    ...estado,
    fase: 'investigando',
    casoAtual: proximo,
    inspecionadas: [],
    classificacoes: {},
  };
}

/** Avança o cronômetro (só durante a investigação/revelação). */
export function tick(estado: EstadoJogo, segundos: unknown = 1): EstadoJogo {
  if (estado.fase !== 'investigando' && estado.fase !== 'revelacao') return estado;
  if (typeof segundos !== 'number' || !Number.isFinite(segundos) || segundos <= 0) return estado;
  const passo = Math.min(Math.floor(segundos), 3600);
  if (passo <= 0) return estado;
  return { ...estado, tempoSeg: estado.tempoSeg + passo };
}

export function formatarTempo(segundos: unknown): string {
  if (typeof segundos !== 'number' || !Number.isFinite(segundos) || segundos < 0) return '--:--';
  const s = Math.floor(segundos);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function vereditosCertos(estado: EstadoJogo): number {
  return estado.resultados.filter((r) => r.vereditoCerto).length;
}

/** Título final conforme o desempenho — linguagem simples, sem humilhar. */
export function tituloFinal(estado: EstadoJogo): string {
  const certos = vereditosCertos(estado);
  const total = CASOS.length;
  if (certos === total) return 'Olho de águia: nenhuma vitrine falsa passa por você.';
  if (certos >= total - 1) return 'Investigador de vitrine: quase impecável.';
  if (certos >= Math.ceil(total / 2)) return 'Comprador esperto: você já separa a maioria dos golpes.';
  if (certos >= 2) return 'Em treinamento: os sinais já começaram a aparecer.';
  return 'Primeira ronda: agora você conhece os sinais — a próxima compra é outra história.';
}

/** Fração do caminho (casos concluídos / total), para a barra de progresso. */
export function progresso(estado: EstadoJogo): number {
  if (CASOS.length === 0) return 1;
  return Math.min(1, estado.resultados.length / CASOS.length);
}
