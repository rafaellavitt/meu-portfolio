'use client';
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FINE, REDUCED, matches, onFrame, pointer, useMedia } from '@/lib/motion';

const NavCtx = createContext(null);

// Link que passa pela cortina verde antes de trocar de página.
export function TLink({ href, onClick, ...props }) {
  const go = useContext(NavCtx);
  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || props.target) return;
        e.preventDefault();
        go(href);
      }}
    />
  );
}

// Mesma ordem da página inicial: Início, Sobre, Projetos, Contato.
const TABS = [
  { id: 'inicio', href: '/', label: 'Início' },
  { id: 'sobre', href: '/sobre', label: 'Sobre' },
  { id: 'projetos', href: '/projetos', label: 'Projetos' },
  { id: 'contato', href: '/contato', label: 'Contato' },
];

// Fora da inicial, a aba ativa vem da rota (o estudo de caso conta como Projetos).
const tabDaRota = (pathname) => TABS.slice(1).find((t) => pathname === t.href || pathname.startsWith(t.href + '/'))?.id ?? null;

function Nav({ pathname }) {
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const naInicial = pathname === '/';
  const [ativa, setAtiva] = useState(naInicial ? 'inicio' : tabDaRota(pathname));
  const place = useCallback((a) => {
    const p = pillRef.current;
    if (!p) return;
    if (!a) { p.style.opacity = 0; return; }
    p.style.opacity = 1;
    p.style.left = a.offsetLeft + 'px';
    p.style.width = a.offsetWidth + 'px';
  }, []);
  const active = () => navRef.current?.querySelector('[aria-current]');
  useLayoutEffect(() => { place(active()); }, [ativa, place]);
  useEffect(() => {
    const re = () => place(active());
    window.addEventListener('resize', re);
    return () => window.removeEventListener('resize', re);
  }, [place]);

  // Na inicial, a aba ativa acompanha a seção que está na tela.
  useEffect(() => {
    if (!naInicial) { setAtiva(tabDaRota(pathname)); return; }
    let last = '';
    return onFrame(() => {
      let act = 'inicio';
      for (const t of TABS) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) act = t.id;
      }
      if (act !== last) { last = act; setAtiva(act); }
    });
  }, [naInicial, pathname]);

  const rolar = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    const behavior = matches(REDUCED) ? 'auto' : 'smooth';
    if (id === 'inicio') window.scrollTo({ top: 0, behavior });
    else el?.scrollIntoView({ behavior });
    history.replaceState(null, '', id === 'inicio' ? '/' : '#' + id);
  };

  const cls = 'relative z-1 rounded-full px-4 py-2 text-sm whitespace-nowrap text-muted transition-colors hover:text-ink aria-[current]:text-ink max-[760px]:px-2.5 max-[760px]:text-[13px]';

  return (
    <header className="sticky top-3.5 z-40 mt-3.5 flex items-center justify-between gap-3 rounded-full border border-line bg-card/80 py-2 pr-2 pl-4 backdrop-blur-md">
      <TLink href="/" className="group flex items-center gap-2.5 font-semibold" aria-label="Rafaella Godoi, ir para o início">
        <span className="grid size-7 place-items-center rounded-lg bg-ink transition-[transform,border-radius] duration-500 group-hover:-rotate-10 group-hover:rounded-full" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#111110" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
        </span>
        <span className="max-[760px]:hidden">Rafaella Godoi</span>
      </TLink>
      <nav ref={navRef} aria-label="Principal" className="relative flex gap-1" onPointerLeave={() => place(active())}>
        <span ref={pillRef} className="absolute top-0 h-full rounded-full bg-card-2 transition-[left,width] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" aria-hidden="true" />
        {TABS.map((t) => {
          const props = {
            key: t.id,
            'aria-current': ativa === t.id ? (naInicial ? 'location' : 'page') : undefined,
            onPointerEnter: (e) => place(e.currentTarget),
            className: cls,
          };
          return naInicial
            ? <a {...props} href={t.id === 'inicio' ? '/' : '#' + t.id} onClick={(e) => rolar(e, t.id)}>{t.label}</a>
            : <TLink {...props} href={t.href}>{t.label}</TLink>;
        })}
      </nav>
      {naInicial ? (
        <a href="#contato" onClick={(e) => rolar(e, 'contato')} className="rounded-full bg-accent px-4.5 py-2.5 text-sm font-[650] text-on-accent transition-colors hover:bg-accent-hover max-[760px]:hidden">Diga oi ↗</a>
      ) : (
        <TLink href="/contato" className="rounded-full bg-accent px-4.5 py-2.5 text-sm font-[650] text-on-accent transition-colors hover:bg-accent-hover max-[760px]:hidden">Diga oi ↗</TLink>
      )}
    </header>
  );
}

function Cursor({ pathname }) {
  const dot = useRef(null);
  const bub = useRef(null);
  useEffect(() => {
    const d = dot.current, b = bub.current;
    const B = { x: pointer.x, y: pointer.y };
    const over = (e) => {
      if (e.target.closest?.('[data-own-cursor]')) { d.style.opacity = 0; return; }
      const t = e.target.closest?.('[data-cursor]');
      if (t) { b.textContent = t.dataset.cursor; b.classList.add('on'); d.style.opacity = 0; }
    };
    const out = (e) => {
      if (e.target.closest?.('[data-own-cursor]') && !e.target.closest('[data-own-cursor]').contains(e.relatedTarget)) d.style.opacity = 1;
      const t = e.target.closest?.('[data-cursor]');
      if (t && !t.contains(e.relatedTarget)) { b.classList.remove('on'); d.style.opacity = 1; }
    };
    const leave = () => { d.style.opacity = 0; b.classList.remove('on'); };
    const enter = () => { d.style.opacity = 1; };
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', out);
    document.documentElement.addEventListener('pointerleave', leave);
    document.documentElement.addEventListener('pointerenter', enter);
    const off = onFrame(() => {
      d.style.transform = `translate(${pointer.x}px,${pointer.y}px)`;
      B.x += (pointer.x - B.x) * 0.2;
      B.y += (pointer.y - B.y) * 0.2;
      b.style.left = B.x + 'px';
      b.style.top = B.y + 'px';
    });
    return () => {
      off();
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerout', out);
      document.documentElement.removeEventListener('pointerleave', leave);
      document.documentElement.removeEventListener('pointerenter', enter);
    };
  }, []);
  // ao trocar de página o elemento sob o cursor some: volta para o ponto
  useEffect(() => {
    bub.current?.classList.remove('on');
    if (dot.current) dot.current.style.opacity = 1;
  }, [pathname]);
  return (
    <>
      <div ref={bub} className="t-bub" aria-hidden="true" />
      <div ref={dot} className="t-dot" aria-hidden="true" />
    </>
  );
}

function Progress() {
  const ref = useRef(null);
  useEffect(() => onFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  }), []);
  return <div ref={ref} className="fixed top-0 left-0 z-90 h-0.5 w-full origin-left scale-x-0 bg-accent" aria-hidden="true" />;
}

function Clock() {
  const [txt, setTxt] = useState('Garanhuns');
  useEffect(() => {
    const f = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Recife' });
    const tick = () => setTxt(f.format(new Date()) + ' em Garanhuns');
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <p>{txt}</p>;
}

export default function TelasShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const fine = useMedia(FINE);
  const curtain = useRef(null);
  const timer = useRef(0);

  const go = useCallback((href) => {
    if (href === pathname) return;
    if (matches(REDUCED)) { router.push(href); return; }
    const c = curtain.current;
    c.classList.remove('go');
    void c.offsetWidth; // reinicia a animação
    c.classList.add('go');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => router.push(href), 450); // troca quando a cortina cobre a tela
  }, [pathname, router]);

  return (
    <NavCtx.Provider value={go}>
      <div className={`telas relative min-h-screen w-full ${fine ? 't-nocursor' : ''}`}>
        <a href="#conteudo" className="sr-only z-100 rounded-full bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Pular para o conteúdo</a>
        <Progress />
        <div className="mx-auto max-w-[1360px] px-[clamp(16px,3vw,40px)]">
          <Nav pathname={pathname} />
          <main id="conteudo">{children}</main>
          <footer className="flex flex-wrap items-end justify-between gap-5 pt-15 pb-7.5 text-[13px] text-muted">
            <div>
              <p className="font-display text-[22px] text-ink">Rafaella Godoi</p>
              <p>Desenvolvedora e UI/UX · Garanhuns, PE</p>
            </div>
            <Clock />
            <button type="button" className="transition-colors hover:text-ink" onClick={() => window.scrollTo({ top: 0, behavior: matches(REDUCED) ? 'auto' : 'smooth' })}>
              Voltar ao topo ↑
            </button>
          </footer>
        </div>
        <div className="t-grain" aria-hidden="true" />
        <div ref={curtain} className="t-curtain" aria-hidden="true" />
        {fine && <Cursor pathname={pathname} />}
      </div>
    </NavCtx.Provider>
  );
}
