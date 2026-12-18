'use client';
import { useEffect, useRef, useState } from 'react';
import { FINE, REDUCED, magnet, matches, onFrame, pointer, useCanvasLoop, useReveal } from '@/lib/motion';
import { enviarContato } from '@/lib/contato';
import { Lab } from './Kit';

const EMAIL = 'rafaellagodoy100@gmail.com';
const ASSUNTOS = ['Vaga de estágio', 'Projeto', 'Só dizer oi'];

// Linhas de onda que sobem perto do cursor.
function drawWaves(x, W, H, t, c) {
  const r = c.getBoundingClientRect(), mx = (pointer.x - r.left) / W;
  for (let k = 0; k < 6; k++) {
    x.beginPath();
    for (let i = 0; i <= 80; i++) {
      const u = i / 80, bump = Math.exp(-((u - mx) ** 2) / .02) * 50;
      const py = H * (.25 + k * .1) + Math.sin(u * 8 + t * .001 + k) * 14 - bump;
      i ? x.lineTo(u * W, py) : x.moveTo(u * W, py);
    }
    x.strokeStyle = `rgba(140,194,31,${.08 + k * .03})`;
    x.lineWidth = 1;
    x.stroke();
  }
}

function Letras({ txt }) {
  return [...txt].map((c, i) => <span key={i} className="t-wv">{c}</span>);
}

function Titulo({ as: Tag = 'h1' }) {
  const ref = useRef(null);
  useEffect(() => {
    if (matches(REDUCED) || !matches(FINE)) return;
    const ls = [...ref.current.querySelectorAll('.t-wv')];
    return onFrame(() => {
      const top = ref.current.getBoundingClientRect();
      if (top.bottom < 0 || top.top > window.innerHeight) return;
      ls.forEach((w) => {
        const r = w.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const f = Math.max(0, 1 - Math.hypot(pointer.x - cx, pointer.y - cy) / 260);
        w.style.transform = f ? `translateY(${-f * 28}px) rotate(${(pointer.x - cx) * f * .04}deg)` : '';
      });
    });
  }, []);
  return (
    <Tag ref={ref} aria-label="Bora conversar?" className="text-[clamp(56px,15vw,240px)] leading-[.86] tracking-[-.035em]">
      <span aria-hidden="true">
        <Letras txt="Bora" /><br />
        <em className="italic"><span className="text-accent"><Letras txt="conversar?" /></span></em>
      </span>
    </Tag>
  );
}

function Email() {
  const [msg, setMsg] = useState('clique para copiar');
  const [ok, setOk] = useState(false);
  const timer = useRef(0);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setMsg('copiado ✓'); }
    catch { setMsg('selecione e copie'); }
    setOk(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setMsg('clique para copiar'); setOk(false); }, 2000);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className="mt-17.5 flex flex-wrap items-center justify-between gap-5 border-y border-line py-7.5">
      <button type="button" onClick={copiar} data-cursor="Copiar" aria-label={`Copiar o e-mail ${EMAIL}`} className="t-mail pb-1.5 text-left font-display text-[clamp(22px,4vw,56px)] tracking-[-.01em] break-all">
        {EMAIL}
      </button>
      <small role="status" className={`text-sm transition-colors ${ok ? 'text-accent' : 'text-muted'}`}>{msg}</small>
    </div>
  );
}

function validar(v) {
  const e = {};
  if (v.nome.trim().length < 2) e.nome = 'Diga como você se chama.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Confira o e-mail, ele parece incompleto.';
  if (v.mensagem.trim().length < 10) e.mensagem = 'Escreva pelo menos uma frase (10 caracteres).';
  return e;
}

function Campo({ id, label, erro, children }) {
  return (
    <div>
      <div className={`t-fld flex items-baseline gap-5 border-b border-line pt-5.5 pb-3 transition-colors ${erro ? 'err' : ''}`}>
        <label htmlFor={id} className="w-22.5 flex-none text-[13px] text-muted">{label}</label>
        {children}
      </div>
      {erro && <p id={id + '-erro'} className="mt-2 text-sm text-[#e8836f]">{erro}</p>}
    </div>
  );
}

const inputCls = 'min-w-0 flex-1 resize-none bg-transparent text-[22px] text-ink outline-none placeholder:text-[#85827b] max-[520px]:text-lg';

function Formulario() {
  const [v, setV] = useState({ nome: '', email: '', assunto: ASSUNTOS[0], mensagem: '' });
  const [erros, setErros] = useState({});
  const [status, setStatus] = useState('');
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const enviar = async (e) => {
    e.preventDefault();
    const er = validar(v);
    setErros(er);
    if (Object.keys(er).length) {
      setStatus('');
      document.getElementById('f-' + Object.keys(er)[0])?.focus();
      return;
    }
    setStatus('Enviando…');
    const r = await enviarContato(v);
    setStatus(r.ok ? 'Mensagem enviada. Respondo em breve!' : `O envio ainda não está ligado. Me mande um e-mail: ${EMAIL}`);
  };
  const aria = (k) => ({ 'aria-invalid': !!erros[k], 'aria-describedby': erros[k] ? `f-${k}-erro` : undefined });

  return (
    <form id="form-contato" noValidate onSubmit={enviar} className="t-rise" aria-labelledby="form-titulo">
      <h2 id="form-titulo" className="sr-only">Mandar uma mensagem</h2>
      <Lab>Ou mande uma mensagem</Lab>
      <Campo id="f-nome" label="Nome" erro={erros.nome}>
        <input id="f-nome" name="nome" autoComplete="name" placeholder="Como você se chama?" value={v.nome} onChange={set('nome')} className={inputCls} {...aria('nome')} />
      </Campo>
      <Campo id="f-email" label="E-mail" erro={erros.email}>
        <input id="f-email" name="email" type="email" autoComplete="email" placeholder="voce@empresa.com" value={v.email} onChange={set('email')} className={inputCls} {...aria('email')} />
      </Campo>
      <fieldset className="py-5">
        <legend className="sr-only">Assunto</legend>
        <div className="flex flex-wrap gap-2">
          {ASSUNTOS.map((a) => (
            <label key={a} className="t-pill cursor-pointer">
              <input type="radio" name="assunto" value={a} checked={v.assunto === a} onChange={set('assunto')} className="sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2.5 text-muted transition-all hover:text-ink">{a}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Campo id="f-mensagem" label="Mensagem" erro={erros.mensagem}>
        <textarea id="f-mensagem" name="mensagem" rows={3} placeholder="Conte sobre a vaga ou a ideia…" value={v.mensagem} onChange={set('mensagem')} className={inputCls} {...aria('mensagem')} />
      </Campo>
      <button type="submit" className="t-send mt-5.5 inline-flex items-center gap-2.5 rounded-full bg-ink px-6.5 py-4 font-[650] text-on-accent transition-[background,transform] duration-300">
        Enviar mensagem ↗
      </button>
      <p role="status" className="mt-3.5 min-h-5 text-sm text-muted">{status}</p>
    </form>
  );
}

export default function ContatoView({ embed = false }) {
  const root = useRef(null);
  const canvas = useRef(null);
  useReveal(root);
  useCanvasLoop(canvas, drawWaves);

  return (
    <div ref={root}>
      <section className="relative isolate min-h-140 pt-22.5 pb-10">
        <canvas ref={canvas} className="absolute inset-y-0 -left-[clamp(16px,3vw,40px)] -z-1 h-full w-[calc(100%+2*clamp(16px,3vw,40px))]" aria-hidden="true" />
        <Lab className="mb-6.5">Contato</Lab>
        <Titulo as={embed ? 'h2' : 'h1'} />
        <button
          type="button"
          {...magnet}
          onClick={() => document.getElementById('f-nome').focus()}
          data-cursor="Oi!"
          className="t-mag absolute top-30 right-[4%] grid size-52.5 place-items-center rounded-full bg-accent text-center text-lg font-[650] text-on-accent max-[899px]:relative max-[899px]:top-auto max-[899px]:right-auto max-[899px]:mt-7.5 max-[899px]:size-37.5"
        >
          Diga oi ↗
        </button>
        <Email />
      </section>

      <div className="mt-15 grid grid-cols-[7fr_5fr] gap-15 max-[899px]:grid-cols-1">
        <Formulario />
        <div className="t-links t-rise">
          <Lab className="mb-1.5">Redes</Lab>
          <h2 className="sr-only">Redes</h2>
          <a href="https://github.com/rafaellavitt" target="_blank" rel="noreferrer" className="flex items-center justify-between border-b border-line py-5.5 font-display text-[32px]">
            GitHub <span className="font-body text-sm font-medium text-muted">rafaellavitt ↗</span>
          </a>
          <a href="https://www.linkedin.com/in/rafaella-godoi-802173356" target="_blank" rel="noreferrer" className="flex items-center justify-between border-b border-line py-5.5 font-display text-[32px]">
            LinkedIn <span className="font-body text-sm font-medium text-muted">Rafaella Godoi ↗</span>
          </a>
          <p className="mt-7.5 flex items-center gap-2.5 text-muted">
            <i className="relative size-2.25 flex-none rounded-full bg-accent" aria-hidden="true">
              <span className="absolute inset-0 animate-hero-ping rounded-full bg-accent motion-reduce:animate-none" />
            </i>
            Disponível para estágio · Garanhuns, PE · remoto ou presencial
          </p>
        </div>
      </div>
    </div>
  );
}
