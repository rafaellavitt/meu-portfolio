'use client';
import { useEffect, useRef, useState } from 'react';
import { FINE, onFrame, pointer, tilt, useMedia, useReveal } from '@/lib/motion';
import { TLink } from './TelasShell';
import { Marquee, SplitTitle } from './Kit';

const G = '/portfolio/gfinance/';

const PROJETOS = [
  { n: '01', nome: 'GFinance', tipo: 'App mobile · React Native', ano: '2026', tag: 'mobile', href: '/projetos/gfinance', cursor: 'Ver projeto' },
  { n: '02', nome: 'Fornexia', tipo: 'Hackathon · pesquisa e pitch', ano: '2026', tag: 'hack', href: null, cursor: 'Em breve' },
  { n: '03', nome: 'Este portfólio', tipo: 'Web · canvas e motion', ano: '2026', tag: 'web', href: '/', cursor: 'Ver site' },
];

const FILTROS = [
  { id: 'all', label: 'Todos' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'web', label: 'Web' },
  { id: 'hack', label: 'Hackathon' },
];

function Seta() {
  return <span className="t-ar grid size-13 place-items-center rounded-full border border-line text-ink" aria-hidden="true">↗</span>;
}

function Linha({ p, ativa, onHover }) {
  const corpo = (
    <>
      <span>{p.n}</span>
      <h2 className="text-[clamp(44px,6vw,80px)] leading-[1.05] tracking-[-.02em] text-ink">{p.nome}</h2>
      <span className="max-[899px]:hidden">{p.tipo}</span>
      <span className="max-[899px]:hidden">{p.ano}</span>
      <Seta />
    </>
  );
  const cls = `t-row grid grid-cols-[60px_minmax(0,1fr)_250px_70px_56px] items-center gap-5 border-b border-line py-8.5 text-muted max-[899px]:grid-cols-[40px_minmax(0,1fr)_56px] ${ativa ? 'on' : ''}`;
  const ev = { onPointerEnter: onHover, onFocus: onHover };
  if (!p.href) {
    return (
      <div className={cls} {...ev} data-cursor={p.cursor} aria-label={`${p.nome}, ${p.tipo}, ${p.ano}. Estudo de caso em breve.`}>
        {corpo}
      </div>
    );
  }
  return (
    <TLink href={p.href} className={cls} {...ev} data-cursor={p.cursor} aria-label={`${p.nome}, ${p.tipo}, ${p.ano}`}>
      {corpo}
    </TLink>
  );
}

// Prévia que segue o cursor com atraso e inclina com a velocidade do mouse.
function Previa({ ativa }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const S = { x: pointer.x, y: pointer.y, r: 0 };
    return onFrame(() => {
      S.x += (pointer.x - S.x) * 0.12;
      S.y += (pointer.y - S.y) * 0.12;
      S.r += (Math.max(-12, Math.min(12, pointer.vx * 0.6)) - S.r) * 0.1;
      el.style.transform = `translate(${S.x + 40}px,${S.y}px) rotate(${S.r}deg)`;
    });
  }, []);
  return (
    <div ref={ref} className={`t-prev ${ativa !== null ? 'on' : ''}`} aria-hidden="true">
      <div className={`t-pv ${ativa === 0 ? 'on' : ''}`} style={{ background: 'radial-gradient(70% 80% at 50% 100%,#2b3a17,#141413)' }}>
        <img src={G + 'inicio.webp'} alt="" className="absolute top-16 left-8.5 w-29.5 -rotate-8" />
        <img src={G + 'entrada.webp'} alt="" className="absolute top-7 left-32.75 w-29.5" />
        <img src={G + 'clientes.webp'} alt="" className="absolute top-16 left-57 w-29.5 rotate-8" />
      </div>
      <div className={`t-pv grid place-items-center bg-[#151514] ${ativa === 1 ? 'on' : ''}`}>
        <span className="font-display text-[78px] text-accent italic">fornexia</span>
      </div>
      <div className={`t-pv bg-[#111110] ${ativa === 2 ? 'on' : ''}`}>
        <img src="/portfolio/desenho.webp" alt="" className="absolute -top-5 left-1/2 h-130 max-w-none -translate-x-1/2" />
      </div>
    </div>
  );
}

function Cartao({ nome, tipo, children, cursor, href }) {
  const Tag = href ? TLink : 'div';
  return (
    <Tag
      href={href}
      aria-label={href ? `${nome}, ver estudo de caso` : undefined}
      className="t-tilt t-rise relative block h-105 rounded-[26px] border border-line bg-card"
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      data-cursor={cursor}
    >
      <div className="absolute inset-0 grid place-items-center overflow-hidden rounded-[26px]">{children}</div>
      <div className="t-glare" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between rounded-b-[26px] bg-linear-to-t from-card from-40% to-transparent px-5.5 pt-14 pb-5">
        <p className="font-display text-[34px] leading-none">{nome}</p>
        <span className="text-[13px] text-muted">{tipo}</span>
      </div>
    </Tag>
  );
}

export default function ProjetosView({ embed = false }) {
  const root = useRef(null);
  useReveal(root);
  const fine = useMedia(FINE);
  const [filtro, setFiltro] = useState('all');
  const [hov, setHov] = useState(null);
  const visiveis = PROJETOS.filter((p) => filtro === 'all' || p.tag === filtro);

  return (
    <div ref={root}>
      <section className="flex flex-wrap items-end justify-between gap-7.5 pt-20 pb-10">
        <SplitTitle
          as={embed ? 'h2' : 'h1'}
          text="Projetos"
          className="text-[clamp(56px,12vw,180px)] leading-[.92] tracking-[-.03em]"
        >
          <sup className="ml-3 align-top font-body text-[22px] font-medium tracking-normal text-muted">
            ({String(visiveis.length).padStart(2, '0')})
          </sup>
        </SplitTitle>
        <p className="t-rise max-w-95 text-lg text-muted">
          Apps, telas e ideias que já construí e testei com pessoas reais. Passe o mouse para espiar cada projeto.
        </p>
      </section>

      <div className="t-rise flex flex-wrap gap-5.5 pb-4.5 text-[15px]" role="group" aria-label="Filtrar projetos">
        {FILTROS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filtro === f.id}
            onClick={() => setFiltro(f.id)}
            className="border-b-[1.5px] border-transparent pb-1 text-muted transition-colors hover:text-ink aria-pressed:border-accent aria-pressed:text-ink"
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="t-rise">
      <div
        className={`t-list relative border-t border-line ${hov !== null ? 'hov' : ''}`}
        onPointerLeave={() => setHov(null)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHov(null); }}
      >
        {visiveis.map((p) => (
          <Linha key={p.n} p={p} ativa={hov === PROJETOS.indexOf(p)} onHover={() => setHov(PROJETOS.indexOf(p))} />
        ))}
      </div>
      </div>
      {fine && <Previa ativa={hov} />}

      <section className="mt-20 grid grid-cols-3 gap-4 max-[899px]:grid-cols-1" aria-label="Destaques">
        <Cartao nome="GFinance" tipo="Mobile" cursor="Ver projeto" href="/projetos/gfinance">
          <img src={G + 'inicio.webp'} alt="Tela inicial do GFinance no celular" loading="lazy" width="170" height="358" className="mt-10 w-42.5 drop-shadow-[0_30px_40px_rgba(0,0,0,.5)]" />
        </Cartao>
        <Cartao nome="Fornexia" tipo="Hackathon">
          <span className="font-display text-[96px] italic">fornexia</span>
        </Cartao>
        <Cartao nome="Este portfólio" tipo="Web">
          <img src="/portfolio/desenho.webp" alt="Desenho à mão de Rafaella" loading="lazy" width="390" height="520" className="mt-17.5 h-130 max-w-none" />
        </Cartao>
      </section>

      <Marquee className="mt-22.5" items={['Disponível para estágio', 'Front-end', 'Mobile', 'UI/UX']} />
    </div>
  );
}
