// Regressao CLS 2026-12-23 (AUD-04, classe F103).
// Erro: em 430px o letreiro cabia em uma linha na fonte reserva e
// quebrava para duas quando a Archivo chegava, empurrando navegacao
// e cartao; CLS medido no build real (dist, artefato do Pages) foi
// 0,1009, acima do teto de 0,1. Correcao: letreiro sempre de duas
// linhas ate 430px com altura reservada, e introducao com altura
// reservada na faixa em que a Work Sans ocupa uma linha a mais.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const processo = (globalThis as unknown as {
  process: { cwd: () => string };
}).process;
const raiz = processo.cwd();
const css = readFileSync(join(raiz, 'src/index.css'), 'utf8');
const app = readFileSync(join(raiz, 'src/App.tsx'), 'utf8');

describe('cls do letreiro em 430px nao volta', () => {
  it('letreiro de duas linhas com altura reservada ate 430px', () => {
    expect(css).toContain('@media (max-width: 430px)');
    expect(css).toContain('h1.letreiro { min-height: var(--reserva-letreiro); }');
    expect(css).toContain('h1.letreiro span { display: block; }');
    expect(css).toContain('--reserva-letreiro: 2em;');
  });

  it('introducao reserva a linha extra da Work Sans', () => {
    expect(app).toContain('intro-vitrine');
    expect(css).toContain('.intro-vitrine { min-height: var(--reserva-intro); }');
    expect(css).toContain('--reserva-intro: 9rem;');
  });
});
