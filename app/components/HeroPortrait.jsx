'use client';
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const SRC = { front: "/portfolio/foto.webp", back: "/portfolio/desenho.webp", screen: "/hero/tela.png" };
const LIFE = 1100;       // vida de cada carimbo do pincel (ms)
const MAX_SPARKS = 80;
const BIN_INTERVAL = 90; // atualização da grade binária (ms)
const SKETCH_CUT = 1118 / 1152; // abaixo disso o desenho só tem a linha verde da base

export default function HeroPortrait({ className = "" }) {
  const cardRef = useRef(null);
  const figRef = useRef(null);
  const canvasRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [coarse, setCoarse] = useState(false);
  const [used, setUsed] = useState(false);
  const [cursorOn, setCursorOn] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCoarse(matchMedia("(hover: none), (pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    const card = cardRef.current, fig = figRef.current, cv = canvasRef.current;
    if (!card || !fig || !cv) return;
    const ctx = cv.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = matchMedia("(hover: none), (pointer: coarse)").matches;
    const css = getComputedStyle(document.documentElement);
    const ACCENT = css.getPropertyValue("--color-accent").trim() || "#8cc21f";
    const INK = css.getPropertyValue("--color-ink").trim() || "#e6e1d8";

    const load = (src) => { const img = new Image(); img.src = src; return img; };
    const front = load(SRC.front), back = load(SRC.back), screen = load(SRC.screen);

    const make = () => { const c = document.createElement("canvas"); return [c, c.getContext("2d")]; };
    const [mask, mctx] = make();   // forma do pincel
    const [buf, bctx] = make();    // camada revelada recortada pelo pincel
    const [txt, tctx] = make();    // grade binária
    const [sk, sctx] = make();     // desenho + binário

    let W = 0, H = 0, dpr = 1;
    let bits = null, cols = 0, rows = 0, cell = 8, rain = [], binT = 0;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = fig.offsetWidth; H = fig.offsetHeight;
      for (const c of [cv, mask, buf, txt, sk]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
      bits = null;
    };
    const ro = new ResizeObserver(size);
    ro.observe(fig);
    size();

    const cover = (c, img) => { if (img.complete && img.naturalWidth) c.drawImage(img, 0, 0, cv.width, cv.height); };

    /* ---------- pincel ---------- */
    const stamps = [], sparks = [];
    let last = null, lastMove = 0, interacted = false;
    const baseR = () => Math.max(W, 260) * (isCoarse ? 0.15 : 0.12);

    const addStamp = (x, y, t) => {
      const base = baseR(), lobes = [], n = 3 + ((Math.random() * 3) | 0);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, d = Math.random() * base * 0.45;
        lobes.push({ dx: Math.cos(a) * d, dy: Math.sin(a) * d, r: base * (0.45 + Math.random() * 0.55) });
      }
      stamps.push({ x, y, t, lobes });
    };

    const brushTo = (cx, cy, t) => {
      const r = fig.getBoundingClientRect(), x = cx - r.left, y = cy - r.top;
      if (last) {
        const dist = Math.hypot(x - last.x, y - last.y);
        const n = Math.min(40, Math.floor(dist / (Math.max(W, 260) * 0.04)));
        for (let i = 1; i <= n; i++) addStamp(last.x + ((x - last.x) * i) / n, last.y + ((y - last.y) * i) / n, t);
        if (dist > 4 && !reduce && sparks.length < MAX_SPARKS) {
          const a = Math.random() * Math.PI * 2, v = 0.4 + Math.random() * 1.4;
          sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.5, life: 1, r: 1.5 + Math.random() * 2 });
        }
      }
      addStamp(x, y, t);
      last = { x, y }; lastMove = t;
      if (!interacted) { interacted = true; setUsed(true); }
    };

    /* ---------- cursor ---------- */
    const P = { x: 0, y: 0 }, R = { x: 0, y: 0 };
    const onMove = (e) => {
      brushTo(e.clientX, e.clientY, performance.now());
      P.x = e.clientX; P.y = e.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate(${P.x}px,${P.y}px)`;
      if (e.pointerType === "mouse") setCursorOn(true);
    };
    const onEnter = (e) => { R.x = P.x = e.clientX; R.y = P.y = e.clientY; };
    const onLeave = () => { last = null; setCursorOn(false); };
    const onDown = (e) => brushTo(e.clientX, e.clientY, performance.now());
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerleave", onLeave);
    card.addEventListener("pointerdown", onDown);

    /* ---------- código binário na tela do notebook ---------- */
    const renderSketch = (t) => {
      if (bits && t - binT < BIN_INTERVAL) return;
      binT = t;
      cell = Math.max(6, Math.round(W / 80)) * dpr;
      const nc = Math.ceil(sk.width / cell) + 1, nr = Math.ceil(sk.height / cell) + 1;
      if (!bits || nc !== cols || nr !== rows) {
        cols = nc; rows = nr;
        bits = Uint8Array.from({ length: cols * rows }, () => (Math.random() < 0.5 ? 1 : 0));
        rain = Array.from({ length: cols }, () => Math.random() * rows * 2 - rows);
      }
      if (!reduce) {
        for (let i = 0, n = bits.length * 0.06; i < n; i++) bits[(Math.random() * bits.length) | 0] ^= 1;
        for (let c = 0; c < cols; c++) {
          rain[c] += 0.6 + (c % 4) * 0.25;
          if (rain[c] > rows + 14) rain[c] = -Math.random() * rows;
        }
      }
      tctx.globalCompositeOperation = "source-over";
      tctx.clearRect(0, 0, txt.width, txt.height);
      tctx.font = `700 ${cell * 0.95}px ui-monospace, Menlo, Consolas, monospace`;
      tctx.textAlign = "center"; tctx.textBaseline = "middle";
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const d = rain[c] - r;
          tctx.fillStyle = reduce
            ? "rgba(140,194,31,.28)"
            : d >= 0 && d < 1 ? "#f4f1ea" : d >= 0 && d < 10 ? "rgba(140,194,31,.95)" : "rgba(140,194,31,.28)";
          tctx.fillText(bits[c * rows + r] ? "1" : "0", c * cell + cell / 2, r * cell + cell / 2);
        }
      }
      tctx.globalCompositeOperation = "destination-in";
      cover(tctx, screen);
      sctx.clearRect(0, 0, sk.width, sk.height);
      cover(sctx, back);
      sctx.drawImage(txt, 0, 0);
      // remove a faixa verde da borda inferior do desenho (linhas 1118–1152 da arte de 1152px)
      const cut = Math.floor(sk.height * SKETCH_CUT);
      sctx.clearRect(0, cut, sk.width, sk.height - cut);
    };

    /* ---------- toque: pincel passeia sozinho ---------- */
    const autoWander = (t) => {
      if (t - lastMove < 2500) return;
      const k = t / 1000;
      const x = W * (0.5 + Math.sin(k * 1.3) * 0.28), y = H * (0.32 + Math.sin(k * 0.9 + 1) * 0.22);
      if (!last || Math.hypot(x - last.x, y - last.y) > W * 0.02) { addStamp(x, y, t); last = { x, y }; }
    };

    /* ---------- loop único ---------- */
    let raf = 0, running = false;
    const frame = (t) => {
      if (W && H) {
        if (isCoarse) autoWander(t);
        while (stamps.length && t - stamps[0].t > LIFE) stamps.shift();

        R.x += (P.x - R.x) * 0.16; R.y += (P.y - R.y) * 0.16;
        if (ringRef.current) ringRef.current.style.transform = `translate(${R.x}px,${R.y}px)`;

        mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        mctx.clearRect(0, 0, W, H);
        mctx.fillStyle = "#000";
        for (const s of stamps) {
          const k = 1 - (t - s.t) / LIFE, sc = k < 0.75 ? k / 0.75 : 1;
          if (sc <= 0) continue;
          for (const l of s.lobes) {
            mctx.beginPath();
            mctx.arc(s.x + l.dx * sc, s.y + l.dy * sc, l.r * sc ** 0.8, 0, Math.PI * 2);
            mctx.fill();
          }
        }

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, cv.width, cv.height);
        cover(ctx, front);
        if (stamps.length) {
          ctx.globalCompositeOperation = "destination-out";
          ctx.drawImage(mask, 0, 0);
          ctx.globalCompositeOperation = "source-over";
          renderSketch(t);
          bctx.globalCompositeOperation = "source-over";
          bctx.clearRect(0, 0, buf.width, buf.height);
          bctx.drawImage(mask, 0, 0);
          bctx.globalCompositeOperation = "source-in";
          bctx.drawImage(sk, 0, 0);
          ctx.drawImage(buf, 0, 0);
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.life -= 0.02;
          if (p.life <= 0) { sparks.splice(i, 1); continue; }
          ctx.globalAlpha = p.life;
          ctx.fillStyle = i % 2 ? ACCENT : INK;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(card);

    return () => {
      stop(); io.disconnect(); ro.disconnect();
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("pointerdown", onDown);
    };
  }, []);

  const cursorBase = "pointer-events-none fixed left-0 top-0 z-[60] rounded-full transition-opacity duration-250 [@media(hover:none)]:hidden";

  return (
    <section
      data-own-cursor
      ref={cardRef}
      aria-label="Foto de Rafaella; passe o mouse para revelar o desenho dela"
      className={`relative aspect-square w-full self-center touch-pan-y overflow-hidden ph-card rounded-[28px] border border-line cursor-none [@media(hover:none)]:cursor-auto ${className}`}
    >
      {/* imagem maior e mais larga que o cartão: as bordas laterais da arte ficam para fora */}
      <div ref={figRef} className="pointer-events-none absolute left-1/2 aspect-[3/4] -translate-x-1/2" style={{ height: "140%", bottom: "-27%" }}>
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      </div>
      <div className="ph-grain" aria-hidden="true" />

      <span
        className={`absolute bottom-[18px] left-[18px] z-[3] flex items-center gap-2 rounded-full border border-line bg-[rgba(17,17,16,.82)] px-3.5 py-[9px] font-body text-[13px] text-ink transition-[opacity,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          used ? "translate-y-2 opacity-0 delay-[600ms]" : ""
        }`}
      >
        <i className="size-[7px] rounded-full bg-accent" aria-hidden="true" />
        {coarse ? "Arraste para ver o desenho" : "Passe o mouse para ver o desenho"}
      </span>

      {mounted &&
        createPortal(
          <>
            <div
              ref={ringRef}
              className={`${cursorBase} -ml-[21px] -mt-[21px] size-[42px] border-[1.5px] border-accent ${cursorOn ? "opacity-100" : "opacity-0"}`}
            />
            <div
              ref={dotRef}
              className={`${cursorBase} -ml-1.5 -mt-1.5 size-3 bg-accent ${cursorOn ? "opacity-100" : "opacity-0"}`}
            />
          </>,
          document.body
        )}
    </section>
  );
}
