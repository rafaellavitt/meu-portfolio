'use client';
import { useEffect, useRef } from 'react';
import { REDUCED, matches, onFrame, pointer, useCanvasLoop, useReveal } from '@/lib/motion';
import { Lab, Marquee } from './Kit';

const FRASE = 'Sou Rafaella. Comecei organizando processos na *logística e hoje transformo isso em apps, telas e APIs pensadas para quem vai usar.';

const LINHA = [
  { quando: '2026 — agora', titulo: 'ADS · IFPE', onde: 'Campus Garanhuns', ok: true },
  { quando: '2026', titulo: 'Hack Garanhuns Tech', onde: 'Fornexia · pesquisa e comercial', ok: true },
  { quando: '2026', titulo: 'GFinance', onde: 'Mobile, requisitos e telas', ok: true },
  { quando: '2022 — 2024', titulo: 'Técnico em Logística', onde: 'ETE Ariano Vilar Suassuna', ok: false },
];

const HABILIDADES = [
  ['Mobile e web', ['React Native', 'React', 'Node.js']],
  ['Back-end', ['Spring Boot', 'APIs REST']],
  ['Produto', ['UI design', 'Requisitos', 'Testes com usuários']],
  ['Ferramentas', ['Claude Code', 'Git e GitHub', 'Pacote Office']],
];

// Campo de pontos que foge do cursor e fica verde perto dele.
function drawDots(x, W, H, t, c) {
  const r = c.getBoundingClientRect(), mx = pointer.x - r.left, my = pointer.y - r.top;
  for (let gx = 12; gx < W; gx += 26) for (let gy = 12; gy < H; gy += 26) {
    const dx = gx - mx, dy = gy - my, dist = Math.hypot(dx, dy), f = Math.max(0, 1 - dist / 180);
    const ox = dx / (dist || 1) * f * 18, oy = dy / (dist || 1) * f * 18;
    x.fillStyle = f > 0 ? `rgba(140,194,31,${.25 + f * .7})` : 'rgba(230,225,216,.07)';
    x.beginPath();
    x.arc(gx + ox, gy + oy, 1.3 + f * 1.8, 0, 6.283);
    x.fill();
  }
}

function Frase() {
  const canvas = useRef(null);
  const p = useRef(null);
  useCanvasLoop(canvas, drawDots);
  useEffect(() => {
    const el = p.current;
    const ws = [...el.querySelectorAll('.w')];
    if (matches(REDUCED)) { ws.forEach((w) => w.classList.add('lit')); return; }
    let off = null;
    const start = () => {
      let t0 = 0;
      off = onFrame((t) => {
        if (!t0) t0 = t;
        const n = Math.floor((t - t0) / 110); // acende uma palavra a cada 110ms
        ws.forEach((w, i) => w.classList.toggle('lit', i < n));
        if (n >= ws.length) { off(); off = null; }
      });
    };
    el.addEventListener('reveal', start, { once: true });
    return () => { el.removeEventListener('reveal', start); if (off) off(); };
  }, []);

  return (
    <section className="relative isolate py-22.5 pb-17.5" aria-labelledby="sobre-titulo">
      <canvas ref={canvas} className="absolute inset-y-0 -left-[clamp(16px,3vw,40px)] -z-1 h-full w-[calc(100%+2*clamp(16px,3vw,40px))]" aria-hidden="true" />
      <Lab className="mb-6.5">Sobre mim</Lab>
      <h1 id="sobre-titulo" className="sr-only">Sobre Rafaella Godoi</h1>
      <p ref={p} data-reveal className="t-stm max-w-300 font-display text-[clamp(34px,5.2vw,78px)] leading-[1.1] tracking-[-.015em]">
        {FRASE.split(' ').map((w, i) => (
          <span key={i}>
            <span className={`w ${w.startsWith('*') ? 'acc' : ''}`}>{w.replace('*', '')}</span>{' '}
          </span>
        ))}
      </p>
    </section>
  );
}

function Retrato() {
  const mover = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty('--lx', e.clientX - r.left + 'px');
    el.style.setProperty('--ly', e.clientY - r.top + 'px');
  };
  return (
    <div
      className="t-port t-rise relative h-160 overflow-hidden rounded-[30px] border border-line bg-[radial-gradient(70%_60%_at_50%_62%,#222220,#161615)] max-[899px]:h-130"
      data-cursor="Desenho"
      onPointerMove={mover}
      onPointerEnter={(e) => { mover(e); e.currentTarget.classList.add('on'); }}
      onPointerLeave={(e) => e.currentTarget.classList.remove('on')}
    >
      <img src="/portfolio/foto.webp" alt="Foto de Rafaella Godoi" width="864" height="1152" className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2" />
      <div className="t-lens" aria-hidden="true">
        <img src="/portfolio/desenho.webp" alt="" width="864" height="1152" className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2" />
      </div>
      <span className="t-ring" aria-hidden="true" />
    </div>
  );
}

export default function SobreView() {
  const root = useRef(null);
  useReveal(root);
  return (
    <div ref={root}>
      <Frase />

      <section className="grid grid-cols-[5fr_7fr] items-center gap-15 max-[899px]:grid-cols-1" aria-label="Quem sou">
        <Retrato />
        <div className="t-rise">
          <p className="mb-4 max-w-140 text-[19px] text-muted">Estudo Análise e Desenvolvimento de Sistemas no IFPE Campus Garanhuns e sou técnica em Logística pela ETE Ariano Vilar Suassuna.</p>
          <p className="mb-4 max-w-140 text-[19px] text-muted">Faço apps em React Native, APIs com Spring Boot e design de telas testadas com usuários. Uso IA no meu fluxo com o Claude Code e estou aprendendo a criar agentes.</p>
          <dl className="mt-8.5 grid grid-cols-3 border-t border-line">
            <div className="flex flex-col-reverse pt-4.5">
              <dt className="text-sm text-muted">lugar · Hack Garanhuns Tech</dt>
              <dd className="stat-number" data-count="3" data-suf="º">3º</dd>
            </div>
            <div className="flex flex-col-reverse pt-4.5">
              <dt className="text-sm text-muted">conclusão do ADS</dt>
              <dd className="stat-number" data-count="2029">2029</dd>
            </div>
            <div className="flex flex-col-reverse pt-4.5">
              <dt className="text-sm text-muted">inglês intermediário</dt>
              <dd className="stat-number">EN</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="t-tl relative mt-25 grid grid-cols-4 max-[899px]:grid-cols-2 max-[899px]:gap-y-8" aria-label="Linha do tempo">
        <span className="t-bar absolute inset-x-0 top-0 h-px bg-line" aria-hidden="true"><i /></span>
        {LINHA.map((l) => (
          <div key={l.titulo} className={`t-step relative pt-6.5 pr-5.5 ${l.ok ? 'ok' : ''}`}>
            <p className="text-[13px] text-muted">{l.quando}</p>
            <h3 className="mt-2 mb-1.5 text-[28px] leading-[1.1]">{l.titulo}</h3>
            <p className="text-sm text-muted">{l.onde}</p>
          </div>
        ))}
      </section>

      <section className="mt-22.5 grid grid-cols-4 gap-7.5 max-[899px]:grid-cols-2 max-[899px]:gap-6" aria-label="Habilidades">
        {HABILIDADES.map(([t, itens]) => (
          <div key={t} className="t-rise">
            <h2 className="label-caps mb-3.5 text-[13px] text-muted">{t}</h2>
            <ul>
              {itens.map((i) => (
                <li key={i} className="t-skill w-max max-w-full font-display text-[26px] leading-[1.55] max-[520px]:w-auto max-[520px]:text-[20px] max-[520px]:leading-[1.35] max-[520px]:py-1">{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Marquee reverse className="mt-22.5" items={['React Native', 'Spring Boot', 'UI design', 'Claude Code']} />
    </div>
  );
}
