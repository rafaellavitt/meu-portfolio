'use client';
// Um único requestAnimationFrame para todas as animações das telas internas.
// Cada efeito se inscreve com onFrame(fn) e cancela quando não precisa mais;
// o loop para sozinho quando não sobra ninguém inscrito.
import { useEffect, useRef, useState } from 'react';

const subs = new Set();
let raf = 0;

export const pointer = { x: 0, y: 0, vx: 0 };
if (typeof window !== 'undefined') {
  pointer.x = window.innerWidth / 2;
  pointer.y = window.innerHeight / 2;
  window.addEventListener('pointermove', (e) => {
    pointer.vx = e.clientX - pointer.x;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });
}

function loop(t) {
  raf = 0;
  for (const fn of subs) fn(t);
  pointer.vx *= 0.85;
  if (subs.size) raf = requestAnimationFrame(loop);
}

export function onFrame(fn) {
  subs.add(fn);
  if (!raf) raf = requestAnimationFrame(loop);
  return () => subs.delete(fn);
}

export const REDUCED = '(prefers-reduced-motion: reduce)';
export const FINE = '(hover: hover) and (pointer: fine) and (min-width: 900px)';
export const matches = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches;

export function useMedia(query) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const up = () => setOk(m.matches);
    up();
    m.addEventListener('change', up);
    return () => m.removeEventListener('change', up);
  }, [query]);
  return ok;
}

// Canvas que só anima quando está visível (IntersectionObserver) e sem movimento reduzido.
export function useCanvasLoop(ref, draw) {
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    const c = ref.current;
    if (!c || matches(REDUCED)) return;
    const ctx = c.getContext('2d');
    let W = 0, H = 0, d = 1, off = null;
    const size = () => {
      d = Math.min(window.devicePixelRatio || 1, 2);
      W = c.clientWidth; H = c.clientHeight;
      c.width = Math.round(W * d); c.height = Math.round(H * d);
    };
    const ro = new ResizeObserver(size);
    ro.observe(c);
    size();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !off) {
        off = onFrame((t) => {
          if (!W) return;
          ctx.setTransform(d, 0, 0, d, 0, 0);
          ctx.clearRect(0, 0, W, H);
          drawRef.current(ctx, W, H, t, c);
        });
      } else if (!e.isIntersecting && off) { off(); off = null; }
    });
    io.observe(c);
    return () => { ro.disconnect(); io.disconnect(); if (off) off(); };
  }, [ref]);
}

function countUp(el, reduce) {
  const end = +el.dataset.count, suf = el.dataset.suf || '';
  if (reduce) { el.textContent = end + suf; return; }
  let t0 = 0;
  const off = onFrame((t) => {
    if (!t0) t0 = t;
    const k = Math.min(1, (t - t0) / 1200);
    el.textContent = Math.round(end * (1 - (1 - k) ** 3)) + suf;
    if (k >= 1) off();
  });
}

// Marca .t-rise / .t-split / .t-tl / [data-reveal] com "in" quando entram na tela.
// Também dispara a contagem dos [data-count] e um evento "reveal" no elemento.
export function useReveal(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = matches(REDUCED);
    // também revela o que já ficou acima da tela (ex.: rolagem rápida antes de hidratar)
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return;
      const el = e.target;
      el.classList.add('in');
      io.unobserve(el);
      el.querySelectorAll('[data-count]').forEach((n) => countUp(n, reduce));
      el.dispatchEvent(new CustomEvent('reveal'));
    }), { threshold: 0.15 });
    root.querySelectorAll('.t-rise,.t-split,.t-tl,[data-reveal]').forEach((el, i) => {
      if (el.classList.contains('t-rise')) el.style.transitionDelay = (i % 4) * 80 + 'ms';
      io.observe(el);
    });
    return () => io.disconnect();
  }, [ref]);
}

// Botão magnético e cartão 3D: handlers de ponteiro reaproveitáveis.
export const magnet = {
  onPointerMove(e) {
    if (e.pointerType !== 'mouse' || matches(REDUCED)) return;
    const m = e.currentTarget, r = m.getBoundingClientRect();
    m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.35}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
  },
  onPointerLeave(e) { e.currentTarget.style.transform = ''; },
};

export const tilt = {
  onPointerMove(e) {
    if (e.pointerType !== 'mouse') return;
    const c = e.currentTarget, r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty('--x', x * 100 + '%');
    c.style.setProperty('--y', y * 100 + '%');
    if (!matches(REDUCED)) c.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 12}deg)`;
  },
  onPointerLeave(e) { e.currentTarget.style.transform = ''; },
};
