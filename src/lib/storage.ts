/**
 * storage.ts — placar local (localStorage), 100% no aparelho.
 * Todo dado lido é tratado como não confiável: parse defensivo,
 * sanitização de nome e limites numéricos (fuzz nos testes).
 */
export const CHAVE_PLACAR = 'vitrine-falsa:placar:v1';
export const MAX_RECORDES = 10;

export interface Recorde {
  nome: string;
  pontos: number;
  vereditosCertos: number;
  casos: number;
  tempoSeg: number;
  dataISO: string;
}

/** Nome seguro para exibição: sem HTML, sem controle, no máximo 24 chars. */
export function sanitizarNome(bruto: unknown): string {
  if (typeof bruto !== 'string') return 'Anônimo';
  const limpo = bruto
    .replace(/[<>&"'`\\]/g, '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 24);
  return limpo.length > 0 ? limpo : 'Anônimo';
}

function numeroSeguro(v: unknown, min: number, max: number): number | null {
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  const n = Math.floor(v);
  if (n < min || n > max) return null;
  return n;
}

export function validarRecorde(bruto: unknown): Recorde | null {
  if (typeof bruto !== 'object' || bruto === null || Array.isArray(bruto)) return null;
  const r = bruto as Record<string, unknown>;
  const pontos = numeroSeguro(r.pontos, 0, 100000);
  const vereditosCertos = numeroSeguro(r.vereditosCertos, 0, 8);
  const casos = numeroSeguro(r.casos, 0, 8);
  const tempoSeg = numeroSeguro(r.tempoSeg, 0, 86400);
  if (pontos === null || vereditosCertos === null || casos === null || tempoSeg === null) return null;
  if (vereditosCertos > casos) return null;
  if (typeof r.dataISO !== 'string' || Number.isNaN(Date.parse(r.dataISO))) return null;
  return {
    nome: sanitizarNome(r.nome),
    pontos,
    vereditosCertos,
    casos,
    tempoSeg,
    dataISO: new Date(r.dataISO).toISOString(),
  };
}

/** Parse defensivo de qualquer entrada (string JSON, lixo, tipos errados). */
export function parsePlacar(bruto: unknown): Recorde[] {
  let dados: unknown = bruto;
  if (typeof bruto === 'string') {
    if (bruto.length > 100000) return [];
    try { dados = JSON.parse(bruto); } catch { return []; }
  }
  if (!Array.isArray(dados)) return [];
  const validos: Recorde[] = [];
  for (const item of dados.slice(0, 100)) {
    const v = validarRecorde(item);
    if (v) validos.push(v);
  }
  return validos.sort((a, b) => b.pontos - a.pontos).slice(0, MAX_RECORDES);
}

export function adicionarRecorde(placar: Recorde[], novo: unknown): Recorde[] {
  const v = validarRecorde(novo);
  if (!v) return parsePlacar(placar);
  return [...parsePlacar(placar), v].sort((a, b) => b.pontos - a.pontos).slice(0, MAX_RECORDES);
}

function storageSeguro(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch { return null; }
}

export function lerPlacar(): Recorde[] {
  const s = storageSeguro();
  if (!s) return [];
  try { return parsePlacar(s.getItem(CHAVE_PLACAR)); } catch { return []; }
}

export function salvarPlacar(placar: Recorde[]): boolean {
  const s = storageSeguro();
  if (!s) return false;
  try {
    s.setItem(CHAVE_PLACAR, JSON.stringify(parsePlacar(placar)));
    return true;
  } catch { return false; }
}

export function limparPlacar(): void {
  const s = storageSeguro();
  if (!s) return;
  try { s.removeItem(CHAVE_PLACAR); } catch { /* sem storage: nada a limpar */ }
}
