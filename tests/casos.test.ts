import { describe, expect, it } from 'vitest';
import { CASOS, FONTES, GUIA_SINAIS, ROTULO_CATEGORIA, casoPorId } from '../src/lib/casos';

describe('casos — integridade dos dados', () => {
  it('tem 8 casos de dezembro/2026', () => {
    expect(CASOS).toHaveLength(8);
  });

  it('ids de casos são únicos', () => {
    expect(new Set(CASOS.map((c) => c.id)).size).toBe(CASOS.length);
  });

  it('ids de pistas são únicos no jogo inteiro', () => {
    const ids = CASOS.flatMap((c) => c.pistas.map((p) => p.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toHaveLength(40);
  });

  it('cada caso tem exatamente 5 pistas', () => {
    for (const caso of CASOS) expect(caso.pistas).toHaveLength(5);
  });

  it('há lojas legítimas e golpes (nem tudo é golpe)', () => {
    const golpes = CASOS.filter((c) => c.veredito === 'golpe');
    const legitimas = CASOS.filter((c) => c.veredito === 'legitima');
    expect(golpes.length).toBeGreaterThanOrEqual(5);
    expect(legitimas.length).toBeGreaterThanOrEqual(2);
  });

  it('caso golpe tem maioria de pistas de golpe; legítima, maioria ok', () => {
    for (const caso of CASOS) {
      const sinaisGolpe = caso.pistas.filter((p) => p.sinal === 'golpe').length;
      if (caso.veredito === 'golpe') expect(sinaisGolpe).toBeGreaterThanOrEqual(3);
      else expect(sinaisGolpe).toBeLessThanOrEqual(1);
    }
  });

  it('todo caso golpe tem pista de Pix ou de pagamento (o coração do golpe)', () => {
    for (const caso of CASOS.filter((c) => c.veredito === 'golpe')) {
      const categorias = caso.pistas.map((p) => p.categoria);
      expect(categorias.some((c) => c === 'pix' || c === 'pagamento')).toBe(true);
    }
  });

  it('toda pista tem rótulo, detalhe e explicação em linguagem simples', () => {
    for (const caso of CASOS) {
      for (const pista of caso.pistas) {
        expect(pista.rotulo.length).toBeGreaterThan(8);
        expect(pista.detalhe.length).toBeGreaterThan(30);
        expect(pista.explicacao.length).toBeGreaterThan(40);
        expect(ROTULO_CATEGORIA[pista.categoria]).toBeTruthy();
      }
    }
  });

  it('todo caso tem resumo, preços e desconto coerentes', () => {
    for (const caso of CASOS) {
      expect(caso.resumo.length).toBeGreaterThan(60);
      expect(caso.precoDe).toMatch(/^R\$ /);
      expect(caso.precoPor).toMatch(/^R\$ /);
      expect(caso.descontoPct).toBeGreaterThan(0);
      expect(caso.descontoPct).toBeLessThan(100);
      expect(caso.dominio).not.toContain(' ');
      expect(caso.dominio).toContain('.');
      // Domínio é hostname exato, ancorado dos dois lados: nada de
      // esquema, caminho ou host embutido em outro host.
      expect(caso.dominio).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z]{2,})+$/);
    }
  });

  it('nenhum caso usa marca real conhecida como loja', () => {
    const texto = JSON.stringify(CASOS).toLowerCase();
    for (const marca of ['amazon', 'shopee', 'mercado livre', 'magalu', 'magazine luiza', 'americanas', 'casas bahia']) {
      expect(texto).not.toContain(marca);
    }
  });

  it('guia cobre as 8 categorias de sinais', () => {
    expect(GUIA_SINAIS).toHaveLength(8);
    expect(new Set(GUIA_SINAIS.map((g) => g.categoria)).size).toBe(8);
    for (const sinal of GUIA_SINAIS) {
      expect(sinal.comoConferir.length).toBeGreaterThan(60);
      expect(sinal.frase.length).toBeGreaterThan(10);
    }
  });

  it('fontes citam o contexto de Natal/Pix e órgãos oficiais', () => {
    const texto = JSON.stringify(FONTES);
    expect(texto).toContain('82,9');
    expect(texto).toContain('51%');
    expect(texto).toContain('Banco Central');
    expect(texto).toContain('Procon');
  });

  it('casoPorId encontra e rejeita entradas inválidas', () => {
    expect(casoPorId(CASOS[0].id)?.id).toBe(CASOS[0].id);
    expect(casoPorId('nao-existe')).toBeNull();
    expect(casoPorId(null)).toBeNull();
    expect(casoPorId(42)).toBeNull();
    expect(casoPorId(undefined)).toBeNull();
    expect(casoPorId({})).toBeNull();
  });
});
