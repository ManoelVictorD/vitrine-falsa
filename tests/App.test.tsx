import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App';
import { CASOS } from '../src/lib/casos';

describe('App — interface do jogo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('mostra título, explicação e botão de começar', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Vitrine Falsa/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Começar a investigação/i })).toBeInTheDocument();
    expect(screen.getByText(/conta de um laranja/i)).toBeInTheDocument();
  });

  it('começar abre o caso 1 com vitrine, domínio e pistas', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Começar a investigação/i }));
    expect(screen.getAllByText(/Caso 1 de 8/).length).toBeGreaterThan(0);
    // Texto exato, sem RegExp dinâmico a partir do domínio: um padrão sem
    // âncoras casaria qualquer host que contivesse o domínio como trecho
    // (alertas CodeQL js/regex/missing-regexp-anchor 17, 18 e 19).
    expect(screen.getAllByText(`https://${CASOS[0].dominio}`).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: /Inspecionar:/ })).toHaveLength(5);
  });

  it('veredito fica desabilitado até classificar 3 pistas', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Começar a investigação/i }));
    const veredito = screen.getByRole('button', { name: /É golpe, não comprar/i });
    expect(veredito).toBeDisabled();
    for (let i = 0; i < 3; i++) {
      await user.click(screen.getAllByRole('button', { name: /Inspecionar:/ })[0]);
      await user.click(screen.getAllByRole('button', { name: /Sinal de golpe/i })[i]);
    }
    expect(veredito).toBeEnabled();
  });

  it('fluxo completo do caso 1: inspecionar, classificar, veredito, revelação', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Começar a investigação/i }));
    const caso = CASOS[0];
    for (let i = 0; i < caso.pistas.length; i++) {
      await user.click(screen.getAllByRole('button', { name: /Inspecionar:/ })[0]);
      const rotulo = caso.pistas[i].sinal === 'golpe' ? /Sinal de golpe/i : /Parece normal/i;
      const botoes = screen.getAllByRole('button', { name: rotulo });
      await user.click(botoes[botoes.length - 1]);
    }
    await user.click(
      screen.getByRole('button', {
        name: caso.veredito === 'golpe' ? /É golpe, não comprar/i : /Loja legítima/i,
      }),
    );
    expect(screen.getAllByText(/Veredito certo/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Cada sinal, explicado/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Próximo caso/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Próximo caso/i }));
    expect(screen.getAllByText(/Caso 2 de 8/).length).toBeGreaterThan(0);
  });

  it('joga os 8 casos até o resultado final e salva recorde', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Começar a investigação/i }));
    for (const caso of CASOS) {
      for (let i = 0; i < caso.pistas.length; i++) {
        await user.click(screen.getAllByRole('button', { name: /Inspecionar:/ })[0]);
        const rotulo = caso.pistas[i].sinal === 'golpe' ? /Sinal de golpe/i : /Parece normal/i;
        // O botão da pista atual é o último do grupo ainda sem marcação:
        // clicar no primeiro botão com o rótulo certo da pista recém-aberta.
        const botoes = screen.getAllByRole('button', { name: rotulo });
        await user.click(botoes[botoes.length - 1]);
      }
      await user.click(
        screen.getByRole('button', {
          name: caso.veredito === 'golpe' ? /É golpe, não comprar/i : /Loja legítima/i,
        }),
      );
      const proximo = screen.queryByRole('button', { name: /Próximo caso/i })
        ?? screen.getByRole('button', { name: /Ver o resultado final/i });
      await user.click(proximo);
    }
    expect(screen.getAllByText(/Olho de águia/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Seus vereditos/i)).toBeInTheDocument();
    await user.type(screen.getByLabelText(/Seu nome para o placar/i), 'Investigadora');
    await user.click(screen.getByRole('button', { name: /Salvar recorde/i }));
    expect(screen.getAllByText(/Recorde salvo/i).length).toBeGreaterThan(0);
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText(/Investigadora/)).toBeInTheDocument();
  }, 90000); // jogo completo (8 casos) em jsdom: margem p/ runner lento, sem reduzir cobertura

  it('abas Guia dos sinais e Fontes renderizam conteúdo', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Guia dos sinais' }));
    expect(screen.getByText(/Confira o endereço, não a vitrine/i)).toBeInTheDocument();
    expect(screen.getByText(/O nome de quem recebe o Pix decide/i)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Fontes' }));
    expect(screen.getByText(/Fontes e honestidade/i)).toBeInTheDocument();
    expect(screen.getByText(/fictícios/i)).toBeInTheDocument();
  });

  it('recordes vazio orienta a jogar', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText(/Nenhum recorde ainda/i)).toBeInTheDocument();
  });
});
