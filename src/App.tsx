import { useEffect, useMemo, useRef, useState } from 'react';
import { CASOS, FONTES, GUIA_SINAIS, ROTULO_CATEGORIA } from './lib/casos';
import type { Caso, Pista, Sinal, Veredito } from './lib/casos';
import {
  MIN_PISTAS_PARA_VEREDITO,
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
} from './lib/engine';
import type { EstadoJogo } from './lib/engine';
import { adicionarRecorde, lerPlacar, limparPlacar, salvarPlacar } from './lib/storage';
import type { Recorde } from './lib/storage';

type Aba = 'jogar' | 'guia' | 'recordes' | 'fontes';
const ABAS: { id: Aba; rotulo: string }[] = [
  { id: 'jogar', rotulo: 'Jogar' },
  { id: 'guia', rotulo: 'Guia dos sinais' },
  { id: 'recordes', rotulo: 'Recordes' },
  { id: 'fontes', rotulo: 'Fontes' },
];

export default function App() {
  const [aba, setAba] = useState<Aba>('jogar');
  const [jogo, setJogo] = useState<EstadoJogo>(() => criarJogo());
  const [placar, setPlacar] = useState<Recorde[]>(() => lerPlacar());
  const [nome, setNome] = useState('');
  const [salvo, setSalvo] = useState(false);
  const [erroNome, setErroNome] = useState('');
  const [anuncio, setAnuncio] = useState('');
  const tituloRef = useRef<HTMLHeadingElement>(null);

  // Titulo da pagina acompanha a aba aberta (WCAG 2.4.2), sem placar.
  useEffect(() => {
    const rotulo = ABAS.find((a) => a.id === aba)?.rotulo ?? 'Jogar';
    document.title = rotulo + ' | Vitrine Falsa: o jogo de investigação da compra de Natal';
  }, [aba]);

  // Cronômetro da investigação (conta para cima: sem pressão, o treino
  // é olhar com calma — o contrário do que o golpe quer).
  useEffect(() => {
    if (jogo.fase !== 'investigando' && jogo.fase !== 'revelacao') return;
    const id = window.setInterval(() => setJogo((e) => tick(e, 1)), 1000);
    return () => window.clearInterval(id);
  }, [jogo.fase]);

  const caso = casoAtualDe(jogo);
  const ultimoResultado = jogo.resultados[jogo.resultados.length - 1] ?? null;

  function iniciar() {
    setJogo((e) => comecar(e));
    setSalvo(false);
    setNome('');
    setAnuncio('Investigação começada. Caso 1 de ' + totalCasos() + '.');
  }

  function aoInspecionar(pista: Pista) {
    setJogo((e) => inspecionar(e, pista.id));
  }

  function aoClassificar(pista: Pista, sinal: Sinal) {
    setJogo((e) => classificar(e, pista.id, sinal));
    setAnuncio(
      sinal === 'golpe'
        ? `Pista "${pista.rotulo}" marcada como sinal de golpe.`
        : `Pista "${pista.rotulo}" marcada como parece normal.`,
    );
  }

  function aoVeredito(veredito: Veredito) {
    const { estado, resultado } = darVeredito(jogo, veredito);
    if (!resultado || !caso) return;
    setJogo(estado);
    setAnuncio(
      resultado.vereditoCerto
        ? `Veredito certo! ${caso.veredito === 'golpe' ? 'Era golpe.' : 'Era loja legítima.'} Você fez ${resultado.pontosCaso} pontos neste caso.`
        : `Veredito errado. ${caso.veredito === 'golpe' ? 'Era golpe.' : 'Era loja legítima.'} Veja a explicação de cada sinal.`,
    );
    tituloRef.current?.focus();
  }

  function aoProximo() {
    const proximo = proximoCaso(jogo);
    setJogo(proximo);
    if (proximo.fase === 'final') {
      setAnuncio(`Fim da investigação. ${tituloFinal(proximo)}`);
    } else {
      setAnuncio(`Caso ${proximo.casoAtual + 1} de ${totalCasos()}.`);
    }
    tituloRef.current?.focus();
  }

  function salvarRecorde() {
    if (!nome.trim()) {
      setErroNome('Escreva seu nome para salvar o recorde, ou investigue de novo sem salvar.');
      return;
    }
    setErroNome('');
    const novo = adicionarRecorde(placar, {
      nome,
      pontos: jogo.pontos,
      vereditosCertos: vereditosCertos(jogo),
      casos: totalCasos(),
      tempoSeg: jogo.tempoSeg,
      dataISO: new Date().toISOString(),
    });
    setPlacar(novo);
    salvarPlacar(novo);
    setSalvo(true);
    setAnuncio('Recorde salvo no seu aparelho.');
  }

  function apagarPlacar() {
    limparPlacar();
    setPlacar([]);
    setAnuncio('Placar apagado deste aparelho.');
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      <header className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-letreiro-400">
          Dezembro de 2026 · ronda de investigação
        </p>
        <h1 className="letreiro font-display mt-2 text-5xl font-black uppercase leading-none text-papel-50 sm:text-6xl">
          Vitrine <span className="text-anuncio-500">Falsa</span>
        </h1>
        <p className="intro-vitrine mx-auto mt-4 max-w-2xl text-base text-papel-200 sm:text-lg">
          A loja falsa copia a vitrine, compra anúncio patrocinado e só aceita Pix para a conta
          de um laranja. Você investiga <strong className="text-papel-50">{totalCasos()} casos</strong> de
          compras de Natal: inspecione as pistas, marque cada sinal e dê o veredito antes de
          "pagar".
        </p>
      </header>

      <nav role="tablist" aria-label="Seções do jogo" className="mt-8 flex flex-wrap justify-center gap-2">
        {ABAS.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={aba === a.id}
            onClick={() => setAba(a.id)}
            className={
              aba === a.id
                ? 'rounded-full bg-letreiro-500 px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wide text-noite-950'
                : 'rounded-full border-2 border-noite-700 bg-noite-800 px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wide text-papel-100 hover:border-letreiro-500'
            }
          >
            {a.rotulo}
          </button>
        ))}
      </nav>

      <p aria-live="polite" className="sr-only">{anuncio}</p>

      {aba === 'jogar' && (
        <main className="mt-8">
          {jogo.fase === 'inicio' && (
            <section className="vitrine surgir mx-auto max-w-2xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-black uppercase">Como investigar</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed">
                <li><strong>Inspecione as pistas</strong> de cada loja: endereço do site, desconto, pagamento, quem recebe o Pix, empresa, avaliações…</li>
                <li><strong>Marque cada pista</strong>: é <em>sinal de golpe</em> ou <em>parece normal</em>? Pista certa vale 20 pontos.</li>
                <li>Com pelo menos {MIN_PISTAS_PARA_VEREDITO} pistas marcadas, <strong>dê o veredito</strong>: golpe (não comprar) ou loja legítima (pode comprar). Veredito certo vale 100 pontos, com bônus por acertos seguidos.</li>
                <li>Na revelação, <strong>cada sinal é explicado em linguagem simples</strong>, é o que você leva para a compra de verdade.</li>
              </ol>
              <p className="mt-4 rounded-xl bg-papel-100 p-4 text-sm leading-relaxed">
                Atenção: nem toda loja do jogo é golpe. Duas são legítimas, inclusive uma que
                parece suspeita à primeira vista. Todas as lojas são fictícias; os golpes, não.
              </p>
              <button
                type="button"
                onClick={iniciar}
                className="mt-6 w-full rounded-full bg-anuncio-600 px-6 py-4 font-display text-lg font-black uppercase tracking-wide text-white hover:bg-anuncio-500"
              >
                Começar a investigação
              </button>
              <p className="mt-3 text-center text-sm text-noite-700">
                {totalCasos()} casos · pontuação máxima {pontuacaoMaxima()} · sem conta, sem pressa, tudo no seu aparelho
              </p>
            </section>
          )}

          {(jogo.fase === 'investigando' || jogo.fase === 'revelacao') && caso && (
            <>
              <BarraProgresso jogo={jogo} />
              <section className="vitrine surgir mt-4 p-5 sm:p-7" aria-label={`Caso ${jogo.casoAtual + 1}: ${caso.titulo}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-anuncio-600">
                      Caso {jogo.casoAtual + 1} de {totalCasos()}
                    </p>
                    <h2 ref={tituloRef} tabIndex={-1} className="font-display mt-1 text-2xl font-black leading-tight sm:text-3xl">
                      {caso.titulo}
                    </h2>
                  </div>
                  <div className="etiqueta rounded-xl bg-anuncio-600 px-4 py-2 text-center text-white">
                    <span className="font-display block text-2xl font-black leading-none">-{caso.descontoPct}%</span>
                    <span className="text-[11px] font-bold uppercase tracking-wider">na vitrine</span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-noite-700">
                  {caso.patrocinado ? '📣 ' : '🔗 '}{caso.anuncio}
                </p>

                <div className="barra-endereco mt-4 flex items-center gap-2 px-4 py-2.5 text-sm sm:text-base">
                  <span aria-hidden="true">🔒</span>
                  <span className="break-all">https://{caso.dominio}</span>
                  {caso.patrocinado && (
                    <span className="ml-auto shrink-0 rounded bg-letreiro-500 px-2 py-0.5 font-sans text-[11px] font-black uppercase text-noite-950">
                      Patrocinado
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-3 rounded-2xl bg-white p-4">
                  <div>
                    <p className="font-display text-lg font-extrabold leading-snug">{caso.produto}</p>
                    <p className="text-sm text-noite-700">Loja: <strong>{caso.loja}</strong></p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-noite-700 line-through">{caso.precoDe}</p>
                    <p className="font-display text-3xl font-black text-anuncio-600">{caso.precoPor}</p>
                  </div>
                </div>

                {jogo.fase === 'investigando' ? (
                  <Investigacao
                    caso={caso}
                    jogo={jogo}
                    onInspecionar={aoInspecionar}
                    onClassificar={aoClassificar}
                    onVeredito={aoVeredito}
                  />
                ) : (
                  ultimoResultado && (
                    <Revelacao
                      caso={caso}
                      jogo={jogo}
                      onProximo={aoProximo}
                      ultimo={jogo.casoAtual + 1 >= totalCasos()}
                    />
                  )
                )}
              </section>
            </>
          )}

          {jogo.fase === 'final' && (
            <section className="vitrine surgir mx-auto max-w-2xl p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-anuncio-600">Fim da ronda</p>
              <h2 ref={tituloRef} tabIndex={-1} className="font-display mt-1 text-3xl font-black leading-tight">
                {tituloFinal(jogo)}
              </h2>
              <dl className="mt-6 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
                <div className="rounded-2xl bg-white p-4">
                  <dt className="text-xs font-bold uppercase tracking-wide text-noite-700">Pontos</dt>
                  <dd className="font-display text-3xl font-black">{jogo.pontos}</dd>
                  <dd className="text-xs text-noite-700">de {pontuacaoMaxima()}</dd>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <dt className="text-xs font-bold uppercase tracking-wide text-noite-700">Vereditos certos</dt>
                  <dd className="font-display text-3xl font-black">{vereditosCertos(jogo)}/{totalCasos()}</dd>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <dt className="text-xs font-bold uppercase tracking-wide text-noite-700">Melhor sequência</dt>
                  <dd className="font-display text-3xl font-black">{jogo.melhorSequencia}</dd>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <dt className="text-xs font-bold uppercase tracking-wide text-noite-700">Tempo</dt>
                  <dd className="font-display text-3xl font-black">{formatarTempo(jogo.tempoSeg)}</dd>
                </div>
              </dl>

              <h3 className="font-display mt-6 text-lg font-extrabold uppercase">Seus vereditos</h3>
              <ul className="mt-2 space-y-2">
                {jogo.resultados.map((r) => {
                  const c = CASOS.find((x) => x.id === r.casoId);
                  if (!c) return null;
                  return (
                    <li key={r.casoId} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-2.5 text-sm">
                      <span><strong>{c.loja}</strong>, era {c.veredito === 'golpe' ? 'golpe' : 'legítima'}</span>
                      <span className={r.vereditoCerto ? 'font-bold text-seguro-700' : 'font-bold text-anuncio-600'}>
                        {r.vereditoCerto ? '✓ você acertou' : '✗ você errou'} · {r.pontosCaso} pts
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 rounded-2xl bg-papel-100 p-4 text-sm leading-relaxed">
                <strong>Para a compra de verdade, leve isto:</strong> confira o endereço do site,
                desconfie de desconto bom demais, não aceite cartão que "sempre dá erro" e, antes
                de confirmar qualquer Pix, leia o nome de quem recebe. Se não for a loja, pare.
              </div>

              {!salvo ? (
                <form
                  className="mt-6 flex flex-col gap-3 sm:flex-row"
                  onSubmit={(e) => { e.preventDefault(); salvarRecorde(); }}
                >
                  <label className="sr-only" htmlFor="nome-recorde">Seu nome para o placar</label>
                  <input
                    id="nome-recorde"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    maxLength={24}
                    placeholder="Seu nome para o placar"
                    className="w-full rounded-full border-2 border-papel-200 bg-white px-5 py-3 text-noite-900"
                  />
                  <button type="submit" className="shrink-0 rounded-full bg-noite-800 px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-papel-50 hover:bg-noite-700">
                    Salvar recorde
                  </button>
                </form>
              ) : (
                <p className="mt-6 text-center font-bold text-seguro-700">Recorde salvo, veja na aba Recordes.</p>
              )}
              {erroNome && !salvo && (
                <p role="alert" className="mt-3 text-center text-sm font-bold text-anuncio-600">{erroNome}</p>
              )}

              <button
                type="button"
                onClick={iniciar}
                className="mt-4 w-full rounded-full bg-anuncio-600 px-6 py-4 font-display text-lg font-black uppercase tracking-wide text-white hover:bg-anuncio-500"
              >
                Investigar de novo
              </button>
            </section>
          )}
        </main>
      )}

      {aba === 'guia' && (
        <main className="mt-8">
          <h2 className="font-display text-center text-3xl font-black uppercase">Guia dos sinais</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-papel-200">
            Os 8 sinais que separam a vitrine verdadeira da falsa, para consultar antes de
            qualquer compra, não só no jogo.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {GUIA_SINAIS.map((s) => (
              <article key={s.categoria} className="vitrine p-5">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-anuncio-600">
                  {ROTULO_CATEGORIA[s.categoria]}
                </p>
                <h3 className="font-display mt-1 text-xl font-extrabold leading-snug">{s.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-noite-800">{s.comoConferir}</p>
                <p className="mt-3 rounded-xl bg-papel-100 px-4 py-2.5 font-display text-sm font-bold">
                  “{s.frase}”
                </p>
              </article>
            ))}
          </div>
        </main>
      )}

      {aba === 'recordes' && (
        <main className="vitrine mx-auto mt-8 max-w-2xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-black uppercase">Recordes neste aparelho</h2>
          {placar.length === 0 ? (
            <p className="mt-4 text-noite-800">
              Nenhum recorde ainda. Termine uma investigação e salve seu nome, o placar fica só
              no seu navegador, sem conta e sem servidor.
            </p>
          ) : (
            <>
              <ol className="mt-4 space-y-2">
                {placar.map((r, i) => (
                  <li key={`${r.dataISO}-${i}`} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-3">
                    <span className="font-display font-extrabold">{i + 1}. {r.nome}</span>
                    <span className="text-sm text-noite-700">
                      {r.vereditosCertos}/{r.casos} vereditos · {formatarTempo(r.tempoSeg)}
                    </span>
                    <span className="font-display text-xl font-black">{r.pontos} pts</span>
                  </li>
                ))}
              </ol>
              <button
                type="button"
                onClick={apagarPlacar}
                className="mt-5 rounded-full border-2 border-anuncio-600 px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wide text-anuncio-600 hover:bg-anuncio-100"
              >
                Apagar placar
              </button>
            </>
          )}
        </main>
      )}

      {aba === 'fontes' && (
        <main className="vitrine mx-auto mt-8 max-w-2xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-black uppercase">Fontes e honestidade</h2>
          <p className="mt-3 leading-relaxed text-noite-800">
            Todas as lojas, marcas, domínios e pessoas do jogo são <strong>fictícios</strong>,
            criados para treinar o olhar sem acusar ninguém. Os golpes são os reais, descritos
            pelas fontes abaixo. Este jogo é educativo: ele não verifica lojas de verdade nem
            substitui a conferência antes de pagar.
          </p>
          <ul className="mt-5 space-y-4">
            {FONTES.map((f) => (
              <li key={f.titulo} className="rounded-2xl bg-white p-4">
                <h3 className="font-display font-extrabold">{f.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-noite-800">{f.detalhe}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-noite-700">
            Caiu num golpe de Pix? Fale com seu banco imediatamente e peça a abertura do
            Mecanismo Especial de Devolução (MED) do Pix; registre também boletim de ocorrência
            e reclamação no Procon da sua cidade.
          </p>
        </main>
      )}

      <footer className="mt-12 text-center text-sm text-papel-200">
        <p>
          Vitrine Falsa, jogo educativo, gratuito e de código aberto (MIT). Sem conta, sem
          rastreamento: o placar fica no seu aparelho.
        </p>
      </footer>
    </div>
  );
}

function BarraProgresso({ jogo }: { jogo: EstadoJogo }) {
  const pct = Math.round(progresso(jogo) * 100);
  return (
    <div className="rounded-2xl border-2 border-noite-700 bg-noite-800 px-5 py-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
        <span>Pontos: <span className="font-display text-xl text-letreiro-400">{jogo.pontos}</span></span>
        <span>Sequência: {jogo.sequencia} {jogo.sequencia >= 2 ? '🔥' : ''}</span>
        <span>Tempo: {formatarTempo(jogo.tempoSeg)}</span>
        <span>Casos: {jogo.resultados.length}/{totalCasos()}</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso da investigação"
        className="mt-3 h-3 overflow-hidden rounded-full bg-noite-950"
      >
        <div className="h-full rounded-full bg-letreiro-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Investigacao({
  caso,
  jogo,
  onInspecionar,
  onClassificar,
  onVeredito,
}: {
  caso: Caso;
  jogo: EstadoJogo;
  onInspecionar: (p: Pista) => void;
  onClassificar: (p: Pista, s: Sinal) => void;
  onVeredito: (v: Veredito) => void;
}) {
  const classificadas = pistasClassificadas(jogo);
  const pode = podeDarVeredito(jogo);
  return (
    <div className="mt-6">
      <h3 className="font-display text-lg font-extrabold uppercase">Pistas da vitrine</h3>
      <p className="mt-1 text-sm text-noite-700">
        Inspecione cada pista e marque: sinal de golpe ou parece normal? ({classificadas} de{' '}
        {caso.pistas.length} marcadas, mínimo {MIN_PISTAS_PARA_VEREDITO} para o veredito)
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {caso.pistas.map((pista) => {
          const inspecionada = jogo.inspecionadas.includes(pista.id);
          const escolha = jogo.classificacoes[pista.id];
          return (
            <li
              key={pista.id}
              className={`pista p-4 ${escolha === 'golpe' ? 'classificada-golpe' : escolha === 'ok' ? 'classificada-ok' : ''}`}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-noite-700">
                {ROTULO_CATEGORIA[pista.categoria]}
              </p>
              <p className="mt-1 font-display font-extrabold leading-snug">{pista.rotulo}</p>
              {!inspecionada ? (
                <button
                  type="button"
                  onClick={() => onInspecionar(pista)}
                  aria-label={`Inspecionar: ${pista.rotulo}`}
                  className="mt-3 rounded-full bg-noite-800 px-4 py-2 font-display text-sm font-extrabold uppercase tracking-wide text-papel-50 hover:bg-noite-700"
                >
                  🔎 Inspecionar
                </button>
              ) : (
                <>
                  <p className="surgir mt-2 text-sm leading-relaxed text-noite-800">{pista.detalhe}</p>
                  <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={`Classificar pista: ${pista.rotulo}`}>
                    <button
                      type="button"
                      aria-pressed={escolha === 'golpe'}
                      onClick={() => onClassificar(pista, 'golpe')}
                      className={
                        escolha === 'golpe'
                          ? 'rounded-full bg-anuncio-600 px-4 py-2 font-display text-sm font-extrabold uppercase text-white'
                          : 'rounded-full border-2 border-anuncio-600 px-4 py-2 font-display text-sm font-extrabold uppercase text-anuncio-600 hover:bg-anuncio-100'
                      }
                    >
                      ⚠ Sinal de golpe
                    </button>
                    <button
                      type="button"
                      aria-pressed={escolha === 'ok'}
                      onClick={() => onClassificar(pista, 'ok')}
                      className={
                        escolha === 'ok'
                          ? 'rounded-full bg-seguro-700 px-4 py-2 font-display text-sm font-extrabold uppercase text-white'
                          : 'rounded-full border-2 border-seguro-700 px-4 py-2 font-display text-sm font-extrabold uppercase text-seguro-700 hover:bg-seguro-100'
                      }
                    >
                      ✓ Parece normal
                    </button>
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-6 rounded-2xl bg-noite-900 p-5 text-papel-50">
        <h3 className="font-display text-lg font-extrabold uppercase">Seu veredito</h3>
        <p className="mt-1 text-sm text-papel-200">
          {pode
            ? 'Você já tem pistas suficientes. Vai pagar ou vai fugir?'
            : `Marque pelo menos ${MIN_PISTAS_PARA_VEREDITO} pistas antes de decidir, investigar antes de pagar é exatamente o hábito que o jogo treina.`}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={!pode}
            onClick={() => onVeredito('golpe')}
            className="rounded-full bg-anuncio-600 px-6 py-4 font-display text-base font-black uppercase tracking-wide text-white hover:bg-anuncio-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            🚫 É golpe, não comprar
          </button>
          <button
            type="button"
            disabled={!pode}
            onClick={() => onVeredito('legitima')}
            className="rounded-full bg-seguro-500 px-6 py-4 font-display text-base font-black uppercase tracking-wide text-noite-950 hover:bg-seguro-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            🛒 Loja legítima, pode comprar
          </button>
        </div>
      </div>
    </div>
  );
}

function Revelacao({
  caso,
  jogo,
  onProximo,
  ultimo,
}: {
  caso: Caso;
  jogo: EstadoJogo;
  onProximo: () => void;
  ultimo: boolean;
}) {
  const resultado = jogo.resultados[jogo.resultados.length - 1];
  const resumoPontos = useMemo(() => {
    if (!resultado) return '';
    const partes = [`${resultado.pontosPistas} das pistas`, `${resultado.pontosVeredito} do veredito`];
    if (resultado.bonusSequencia > 0) partes.push(`${resultado.bonusSequencia} de bônus de sequência`);
    return partes.join(' + ');
  }, [resultado]);
  if (!resultado) return null;
  return (
    <div className="surgir mt-6">
      <div
        className={`rounded-2xl p-5 text-white ${resultado.vereditoCerto ? 'bg-seguro-700' : 'bg-anuncio-600'}`}
        role="status"
      >
        <p className="font-display text-2xl font-black uppercase">
          {resultado.vereditoCerto ? '✓ Veredito certo' : '✗ Veredito errado'}, {' '}
          {caso.veredito === 'golpe' ? 'era golpe' : 'era loja legítima'}
        </p>
        <p className="mt-2 leading-relaxed">{caso.resumo}</p>
        <p className="mt-3 font-display font-extrabold">
          +{resultado.pontosCaso} pontos neste caso ({resumoPontos}) · pistas certas:{' '}
          {resultado.pistasCertas}/{resultado.pistasClassificadas}
        </p>
      </div>

      <h3 className="font-display mt-6 text-lg font-extrabold uppercase">Cada sinal, explicado</h3>
      <ul className="mt-3 space-y-3">
        {caso.pistas.map((pista) => {
          const escolha = jogo.classificacoes[pista.id];
          const acertou = escolha === pista.sinal;
          return (
            <li key={pista.id} className="rounded-2xl bg-white p-4">
              <p className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-white ${pista.sinal === 'golpe' ? 'bg-anuncio-600' : 'bg-seguro-700'}`}
                >
                  {pista.sinal === 'golpe' ? 'Sinal de golpe' : 'Parece normal'}
                </span>
                <strong className="font-display">{pista.rotulo}</strong>
                {escolha !== undefined && (
                  <span className={acertou ? 'text-sm font-bold text-seguro-700' : 'text-sm font-bold text-anuncio-600'}>
                    {acertou ? '✓ você marcou certo' : '✗ você marcou o contrário'}
                  </span>
                )}
                {escolha === undefined && <span className="text-sm text-noite-700">(você não marcou esta)</span>}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-noite-800">{pista.explicacao}</p>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={onProximo}
        className="mt-6 w-full rounded-full bg-noite-800 px-6 py-4 font-display text-lg font-black uppercase tracking-wide text-papel-50 hover:bg-noite-700"
      >
        {ultimo ? 'Ver o resultado final' : 'Próximo caso →'}
      </button>
    </div>
  );
}
