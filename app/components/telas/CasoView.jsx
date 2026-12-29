'use client';
import { useEffect, useRef, useState } from 'react';
import { REDUCED, magnet, matches, onFrame, pointer, useCanvasLoop, useReveal } from '@/lib/motion';
import { TLink } from './TelasShell';
import { Lab, SplitTitle } from './Kit';

const G = '/portfolio/gfinance/';

const SECOES = [
  { id: 'visao', label: 'Visão geral' },
  { id: 'desafio', label: 'O desafio' },
  { id: 'fiz', label: 'O que eu fiz' },
  { id: 'telas', label: 'Telas' },
  { id: 'processo', label: 'Processo' },
];

const FEITOS = [
  ['Requisitos e regras', 'Levantei os requisitos e escrevi as regras de negócio.'],
  ['Design das telas', 'Desenhei as telas do app.'],
  ['App em React Native', 'Desenvolvi o mobile (branches mobile e rafaella).'],
  ['Testes e deploy', 'Testei com usuários, ajudei no back-end final e subi a hospedagem.'],
];

const TELAS = [
  ['login', 'Login', 'Usuário e senha só no primeiro acesso; depois, Face ID'],
  ['inicio', 'Início', 'O mês em blocos: dá para entender em 2 segundos'],
  ['mais', 'Botão +', 'Abre Entrada e Saída de qualquer tela'],
  ['entrada', 'Nova entrada', 'O valor em destaque e o teclado no alcance do polegar'],
  ['saida', 'Nova saída', 'Mesma estrutura, em vermelho'],
  ['sucesso', 'Sucesso', 'Confirma o que foi salvo e quanto o cliente ainda deve'],
  ['clientes', 'Clientes', 'Quem deve e quem está em dia, por cor e por texto'],
  ['detalhe', 'Detalhe do cliente', 'Barra do que já foi pago e atalho para registrar'],
  ['relatorios', 'Relatórios', 'Responde primeiro "quanto sobrou"'],
  ['historico', 'Histórico', 'Agrupado por dia, com quem fez cada alteração'],
];

const ETAPAS = ['Requisitos', 'Regras', 'Telas', 'Testes', 'Deploy'];

// 14 fitas senoidais de luz atrás dos celulares (off-white da paleta, em baixa opacidade).
function drawRibbons(x, W, H, t) {
  const g = x.createRadialGradient(W * .72, H * .7, 0, W * .72, H * .7, W * .55);
  g.addColorStop(0, 'rgba(230,225,216,.07)');
  g.addColorStop(1, 'rgba(230,225,216,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  const my = (pointer.y / window.innerHeight - .5) * 60;
  for (let k = 0; k < 14; k++) {
    x.beginPath();
    for (let i = 0; i <= 60; i++) {
      const px = i / 60 * W;
      const py = H * .62 + Math.sin(i * .12 + t * .0006 + k * .35) * (40 + k * 5) + Math.cos(i * .05 - t * .0004) * 30 + my * (k / 14) - k * 9;
      i ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    x.strokeStyle = `rgba(230,225,216,${.03 + k * .008})`;
    x.lineWidth = 1.2;
    x.stroke();
  }
}

function Capa() {
  const canvas = useRef(null);
  const stage = useRef(null);
  useCanvasLoop(canvas, drawRibbons);
  useEffect(() => {
    const st = stage.current;
    const phones = [...st.children];
    const S = { rx: 18, ry: -10 };
    if (matches(REDUCED)) {
      st.style.transform = 'rotateX(18deg) rotateY(-10deg) rotateZ(-14deg)';
      phones.forEach((p) => { p.style.transform = `translateZ(${p.dataset.z}px)`; });
      return;
    }
    return onFrame((t) => {
      const sy = window.scrollY;
      if (sy > window.innerHeight * 1.2) return; // capa fora da tela: não calcula
      const tx = (pointer.y / window.innerHeight - .5) * -10 + 18 + Math.min(sy, 600) * .02;
      const ty = (pointer.x / window.innerWidth - .5) * 16 - 10;
      S.rx += (tx - S.rx) * .06;
      S.ry += (ty - S.ry) * .06;
      st.style.transform = `rotateX(${S.rx}deg) rotateY(${S.ry}deg) rotateZ(-14deg) translateY(${-sy * .15}px)`;
      phones.forEach((p, i) => { p.style.transform = `translateZ(${+p.dataset.z + Math.sin(t * .001 + i) * 8}px)`; });
    });
  }, []);

  return (
    <section className="t-rise t-capa relative mt-6 h-[min(680px,82svh)] overflow-hidden rounded-[30px] border border-line bg-card perspective-[1300px]">
      <canvas ref={canvas} className="absolute inset-0 size-full" aria-hidden="true" />
      <div ref={stage} className="t-stage">
        <img src={G + 'entrada.webp'} alt="" data-z="40" width="190" height="400" style={{ left: 0, top: 120 }} />
        <img src={G + 'inicio.webp'} alt="Tela inicial do GFinance" data-z="110" width="190" height="400" style={{ left: 210, top: 30 }} />
        <img src={G + 'relatorios.webp'} alt="" data-z="20" width="190" height="400" style={{ left: 420, top: 150 }} />
      </div>
      {/* coluna de texto: fica à esquerda dos celulares, com um véu do fundo para não disputar com as fitas */}
      <div className="t-capa-txt absolute inset-y-0 left-0 z-3 flex w-[46%] flex-col justify-between p-11 max-[899px]:w-full max-[899px]:justify-end max-[899px]:p-6">
        <Lab className="max-[899px]:absolute max-[899px]:top-6 max-[899px]:left-6">Estudo de caso · 01</Lab>
        <div>
          <SplitTitle
            text="GFinance"
            className="text-[clamp(64px,8.2vw,128px)] leading-[.9] tracking-[-.03em] max-[899px]:text-[17vw]"
          />
          <p className="mt-5 max-w-[400px] text-[17px] leading-[1.55] text-muted max-[899px]:mt-3 max-[899px]:text-[15px]">
            App mobile para registrar o que entra, o que sai e quem ainda deve, sem planilha.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-[13px] text-ink max-[899px]:mt-4" aria-label="Resumo do projeto">
            {['App mobile', 'React Native', '2026'].map((t) => (
              <li key={t} className="rounded-full border border-line bg-bg/60 px-3 py-1.5">{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Galeria() {
  const gal = useRef(null);
  const [i, setI] = useState(0);
  const idx = () => {
    const g = gal.current, f = g.children[0];
    return Math.min(TELAS.length - 1, Math.round(g.scrollLeft / (f.offsetWidth + 18)));
  };
  const goTo = (d) => {
    const n = Math.max(0, Math.min(TELAS.length - 1, idx() + d));
    const g = gal.current;
    g.scrollTo({ left: g.children[n].offsetLeft - g.children[0].offsetLeft, behavior: matches(REDUCED) ? 'auto' : 'smooth' });
  };
  return (
    <>
      <div
        ref={gal}
        tabIndex={0}
        role="region"
        aria-roledescription="galeria"
        aria-label="Galeria de telas do GFinance no iPhone. Use as setas do teclado para navegar."
        onScroll={() => setI(idx())}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); goTo(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(-1); }
        }}
        className="t-gal t-rise mt-6.5 flex snap-x snap-mandatory gap-4.5 overflow-x-auto pb-1.5"
      >
        {TELAS.map(([f, nome, txt], n) => (
          <figure key={f} className="min-w-0 flex-[0_0_250px] snap-start max-[899px]:basis-[62%]" aria-label={`${n + 1} de ${TELAS.length}: ${nome}`}>
            <img src={`${G}${f}.webp`} alt={`Tela ${nome} do GFinance`} loading="lazy" width="330" height="695" className="block h-auto w-full drop-shadow-[0_24px_30px_rgba(0,0,0,.5)]" />
            <figcaption className="mt-4 text-sm leading-[1.45] text-muted">
              <b className="mb-0.5 block text-base font-semibold text-ink">{nome}</b>
              {txt}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3.5 text-sm text-muted">
        <button type="button" onClick={() => goTo(-1)} aria-label="Tela anterior" className="size-11.5 rounded-full border border-line text-ink transition-colors hover:border-accent hover:bg-accent hover:text-on-accent">←</button>
        <span aria-live="polite">{i + 1} / {TELAS.length}</span>
        <button type="button" onClick={() => goTo(1)} aria-label="Próxima tela" className="size-11.5 rounded-full border border-line text-ink transition-colors hover:border-accent hover:bg-accent hover:text-on-accent">→</button>
      </div>
    </>
  );
}

const h2 = 't-rise mt-4 mb-4.5 max-w-210 text-[clamp(36px,4.4vw,62px)] leading-[1.06] tracking-[-.015em]';

export default function CasoView() {
  const root = useRef(null);
  const flow = useRef(null);
  const bar = useRef(null);
  const [ativa, setAtiva] = useState('visao');
  useReveal(root);

  // índice lateral + linha do processo, no mesmo loop
  useEffect(() => {
    let last = '';
    const reduce = matches(REDUCED);
    return onFrame(() => {
      let act = SECOES[0].id;
      for (const s of SECOES) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * .45) act = s.id;
      }
      if (act !== last) { last = act; setAtiva(act); }
      const fl = flow.current.getBoundingClientRect();
      const k = reduce ? 1 : Math.max(0, Math.min(1, (window.innerHeight * .85 - fl.top) / (window.innerHeight * .5)));
      bar.current.style.width = k * 100 + '%';
      [...flow.current.querySelectorAll('div')].forEach((d, i) => d.classList.toggle('on', k > 0 && k >= i / 4 - .001));
    });
  }, []);

  const pular = (e, id) => {
    e.preventDefault();
    document.getElementById(id).scrollIntoView({ behavior: matches(REDUCED) ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + id);
  };

  return (
    <div ref={root}>
      <Capa />
      <div className="mt-20 grid grid-cols-[220px_minmax(0,1fr)] gap-15 max-[899px]:grid-cols-1">
        <nav className="t-idx sticky top-27.5 grid gap-3 self-start text-[15px] max-[899px]:hidden" aria-label="Seções do estudo de caso">
          {SECOES.map((s) => (
            <a
              key={s.id}
              href={'#' + s.id}
              onClick={(e) => pular(e, s.id)}
              aria-current={ativa === s.id ? 'true' : undefined}
              className={`flex items-center gap-2.5 transition-colors ${ativa === s.id ? 'on text-ink' : 'text-muted hover:text-ink'}`}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <div className="min-w-0">
          <section id="visao" className="mb-22.5 scroll-mt-27.5">
            <h2 className="sr-only">Visão geral</h2>
            <dl className="t-rise grid grid-cols-4 border-y border-line max-[899px]:grid-cols-2">
              {[['Papel', 'Mobile, requisitos e UI'], ['Stack', 'React Native'], ['Ano', '2026']].map(([k, v]) => (
                <div key={k} className="border-line py-5.5 not-first:border-l not-first:pl-5.5 max-[899px]:nth-3:border-l-0 max-[899px]:nth-3:pl-0">
                  <dt className="mb-1.5 text-[13px] text-muted">{k}</dt>
                  <dd className="text-[17px] font-semibold">{v}</dd>
                </div>
              ))}
              <div className="border-l border-line py-5.5 pl-5.5">
                <dt className="mb-1.5 text-[13px] text-muted">Código</dt>
                <dd className="text-[17px] font-semibold">
                  <a href="https://github.com/rafaellavitt" target="_blank" rel="noreferrer" className="underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent">GitHub ↗</a>
                </dd>
              </div>
            </dl>
          </section>

          <section id="desafio" className="mb-22.5 scroll-mt-27.5">
            <Lab>O desafio</Lab>
            <h2 className={h2}>Saber o que <em className="text-accent">entrou</em>, o que saiu e quem ainda deve, sem planilha.</h2>
            <p className="t-rise max-w-180 text-[19px] text-muted">
              O GFinance registra o que os clientes pagam e o que vai para fornecedores, mostra quem está devendo e o resultado de cada mês. No celular, tem teclado numérico grande e um botão + que abre entrada e saída de qualquer tela.
            </p>
          </section>

          <section id="fiz" className="mb-22.5 scroll-mt-27.5">
            <Lab>O que eu fiz</Lab>
            <h2 className="sr-only">O que eu fiz</h2>
            <div className="t-did t-rise mt-6.5 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-line bg-line max-[899px]:grid-cols-1">
              {FEITOS.map(([t, d], n) => (
                <div key={t} className="bg-bg p-7 transition-colors duration-400">
                  <span className="font-display text-[44px] leading-none text-dim" aria-hidden="true">0{n + 1}</span>
                  <h3 className="mt-2 mb-1 font-body text-lg font-semibold">{t}</h3>
                  <p className="text-[15px] text-muted">{d}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="telas" className="mb-22.5 scroll-mt-27.5">
            <Lab>Telas do app</Lab>
            <h2 className={h2}>O app no <em className="text-accent">celular</em>, tela por tela.</h2>
            <Galeria />
          </section>

          <section id="processo" className="mb-22.5 scroll-mt-27.5">
            <Lab>Processo</Lab>
            <h2 className="sr-only">Processo</h2>
            <ol ref={flow} className="t-flow relative mt-7.5 grid grid-cols-5">
              <span className="absolute top-1.75 right-[10%] left-[10%] h-0.5 bg-line" aria-hidden="true">
                <i ref={bar} className="block h-full w-0 bg-accent" />
              </span>
              {ETAPAS.map((e) => (
                <li key={e} className="list-none">
                  <div className="relative text-center font-semibold text-muted transition-colors duration-400 max-[520px]:text-[13px]">{e}</div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      <section className="flex items-center justify-between gap-5 border-t border-line pt-15 pb-2.5 max-[600px]:flex-col max-[600px]:items-start">
        <div>
          <Lab>Próximo projeto</Lab>
          <p className="mt-2 font-display text-[clamp(64px,9vw,130px)] leading-[.95] italic">Fornexia</p>
        </div>
        <TLink
          href="/projetos"
          {...magnet}
          data-cursor="Próximo"
          aria-label="Próximo projeto: Fornexia (estudo em breve). Voltar para a lista de projetos"
          className="t-mag grid size-37.5 flex-none place-items-center rounded-full bg-accent text-[42px] text-on-accent"
        >
          ↗
        </TLink>
      </section>
    </div>
  );
}
