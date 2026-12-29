'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { FiMail } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { useReveal } from '@/lib/motion';
import { enviarContato } from '@/lib/contato';

const EMAIL = 'rafaellagodoy100@gmail.com';
const ASSUNTOS = ['Vaga de estágio', 'Projeto', 'Dúvida', 'Só dizer oi'];
const MAX = 1000;
const VAZIO = { nome: '', email: '', assunto: ASSUNTOS[0], mensagem: '', _gotcha: '' };

// Mensagens que explicam como corrigir, não só o que está errado.
const REGRAS = {
  nome(v) {
    const t = v.trim();
    if (!t) return 'Diga como você se chama.';
    if (t.length < 2) return 'Escreva pelo menos 2 letras.';
    return '';
  },
  email(v) {
    const t = v.trim();
    if (!t) return 'Informe seu e-mail para eu poder responder.';
    if (/\s/.test(t)) return 'Tire os espaços do e-mail.';
    if (!t.includes('@')) return 'Falta o @. Ex.: ana@empresa.com';
    const [antes, depois] = t.split('@');
    if (!antes) return 'Falta o nome antes do @. Ex.: ana@empresa.com';
    if (!depois) return 'Falta o domínio. Ex.: ana@empresa.com';
    if (!/^[^@.]+(\.[^@.]+)+$/.test(depois)) return 'Falta a terminação do domínio, como .com. Ex.: ana@empresa.com';
    return '';
  },
  mensagem(v) {
    const t = v.trim();
    if (!t) return 'Escreva sua mensagem.';
    if (t.length < 10) return 'Conte um pouco mais: pelo menos 10 caracteres.';
    return '';
  },
};

const card = 't-rise t-rise-24 relative h-full rounded-[28px] border border-line bg-card p-10 max-[600px]:p-6';
const field = 'block w-full rounded-[14px] border border-field-border bg-field px-4 py-[15px] text-base text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#85827b] focus:border-accent focus:ring-4 focus:ring-[rgba(140,194,31,.15)] aria-invalid:border-error aria-invalid:focus:ring-[rgba(240,138,116,.15)]';

function IconeErro() {
  return (
    <svg className="mt-0.5 size-4 flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5h.01" />
    </svg>
  );
}

function Erro({ id, msg }) {
  // o espaço fica sempre reservado para o formulário não pular quando o erro aparece ou some
  return (
    <div className="mt-2 min-h-5">
      {msg && <p id={id} className="flex gap-1.5 text-sm leading-5 text-error"><IconeErro />{msg}</p>}
    </div>
  );
}

// Ação à direita de cada canal: vira pílula verde quando a linha recebe hover ou foco.
const acao = 't-lift inline-flex min-h-11 flex-none items-center rounded-full border border-line px-4 text-sm font-semibold text-ink group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent group-focus-within:border-accent group-focus-within:bg-accent group-focus-within:text-on-accent';

function Canal({ icone, nome, detalhe, children, detalheRef }) {
  return (
    <li className="group flex items-center gap-4 border-b border-line py-4.5 first:border-t last:border-b-0">
      <span className="grid size-11 flex-none place-items-center rounded-xl bg-card-2 text-lg text-ink" aria-hidden="true">{icone}</span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{nome}</p>
        <p ref={detalheRef} className="truncate text-sm text-muted">{detalhe}</p>
      </div>
      {children}
    </li>
  );
}

function Canais({ Titulo }) {
  const [copiado, setCopiado] = useState(false);
  const emailRef = useRef(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiado(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopiado(false), 2000);
    } catch {
      // sem permissão: seleciona o texto para a pessoa copiar com Ctrl+C
      const r = document.createRange();
      r.selectNodeContents(emailRef.current);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(r);
    }
  };
  return (
    <div className={`${card} flex flex-col justify-between`}>
      <div>
      <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-2 text-sm text-ink">
        <span className="relative size-2 flex-none rounded-full bg-accent" aria-hidden="true">
          <span className="absolute inset-0 animate-hero-ping rounded-full bg-accent motion-reduce:animate-none" />
        </span>
        Disponível para estágio · início imediato
      </p>
      <Titulo className="mt-7 text-[clamp(48px,5.4vw,76px)] leading-[.98] tracking-[-.02em]">
        Vamos <em className="text-accent italic">conversar?</em>
      </Titulo>
      <p className="mt-5 max-w-[440px] text-[17px] leading-[1.6] text-muted">
        Procuro estágio em desenvolvimento: front-end, mobile, TI ou dados. Remoto ou presencial em Garanhuns, PE.
      </p>
      </div>
      <ul className="mt-9" aria-label="Canais diretos">
        <Canal icone={<FiMail />} nome="E-mail" detalhe={EMAIL} detalheRef={emailRef}>
          <button type="button" onClick={copiar} className={acao} aria-label={copiado ? 'E-mail copiado' : `Copiar o e-mail ${EMAIL}`}>
            {copiado ? 'Copiado ✓' : 'Copiar'}
          </button>
        </Canal>
        <Canal icone={<FaLinkedinIn />} nome="LinkedIn" detalhe="Rafaella Godoi">
          <a href="https://www.linkedin.com/in/rafaella-godoi-802173356" target="_blank" rel="noopener noreferrer" className={acao} aria-label="Abrir LinkedIn de Rafaella Godoi (abre em nova aba)">
            Abrir ↗
          </a>
        </Canal>
        <Canal icone={<FaGithub />} nome="GitHub" detalhe="rafaellavitt">
          <a href="https://github.com/rafaellavitt" target="_blank" rel="noopener noreferrer" className={acao} aria-label="Abrir GitHub rafaellavitt (abre em nova aba)">
            Abrir ↗
          </a>
        </Canal>
      </ul>
      <span className="sr-only" aria-live="polite">{copiado ? 'E-mail copiado' : ''}</span>
    </div>
  );
}

function Formulario({ Titulo }) {
  const uid = useId();
  const id = (k) => `${uid}-${k}`;
  const [v, setV] = useState(VAZIO);
  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [toast, setToast] = useState(false);
  const [falha, setFalha] = useState(false);
  const toastTimer = useRef(0);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const checar = (k, valor) => setErros((e) => ({ ...e, [k]: REGRAS[k](valor) }));
  const mudar = (k) => (e) => {
    const valor = e.target.value;
    setV((s) => ({ ...s, [k]: valor }));
    // depois que o erro apareceu, ele some assim que o campo fica válido
    if (erros[k] && REGRAS[k]) checar(k, valor);
  };
  const aoSair = (k) => () => {
    if (v[k] || erros[k] !== undefined) checar(k, v[k]);
  };
  const aria = (k) => ({ 'aria-invalid': !!erros[k], 'aria-describedby': erros[k] ? id(k + '-erro') : undefined });

  const enviar = async (e) => {
    e.preventDefault();
    if (enviando) return;
    setFalha(false); // erro de envio só aparece se a requisição falhar de verdade
    const novos = Object.fromEntries(Object.keys(REGRAS).map((k) => [k, REGRAS[k](v[k])]));
    setErros(novos);
    const primeiro = Object.keys(novos).find((k) => novos[k]);
    if (primeiro) { document.getElementById(id(primeiro))?.focus(); return; }
    setToast(false);
    setEnviando(true);
    const r = await enviarContato(v);
    setEnviando(false);
    if (r.ok) {
      setV(VAZIO);
      setErros({});
      setToast(true);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(false), 5000);
    } else {
      setFalha(true);
    }
  };

  return (
    <div className={card}>
      <div className="pointer-events-none absolute inset-x-6 top-4 z-10 flex justify-center" aria-live="polite">
        {toast && (
          <p className="pointer-events-auto rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent shadow-[0_12px_30px_rgba(0,0,0,.4)]">
            ✓ Mensagem enviada!
          </p>
        )}
      </div>
      <p className="label-caps text-muted">Formulário</p>
      <Titulo id={id('titulo')} className="mt-3 text-[clamp(32px,3.2vw,44px)] leading-[1.05] tracking-[-.01em]">Mande uma mensagem</Titulo>
      <p className="mt-3 text-muted">Leva menos de 1 minuto. Campos com <span aria-hidden="true">*</span> são obrigatórios.</p>

      <form noValidate onSubmit={enviar} aria-labelledby={id('titulo')} className="mt-8 grid gap-2.5">
        <div className="grid grid-cols-2 gap-4 max-[600px]:grid-cols-1">
          <div>
            <label htmlFor={id('nome')} className="mb-2 block text-sm font-semibold">Nome <span className="text-muted" aria-hidden="true">*</span></label>
            <input id={id('nome')} name="nome" autoComplete="name" required placeholder="Como você se chama?" value={v.nome} onChange={mudar('nome')} onBlur={aoSair('nome')} className={field} {...aria('nome')} />
            <Erro id={id('nome-erro')} msg={erros.nome} />
          </div>
          <div>
            <label htmlFor={id('email')} className="mb-2 block text-sm font-semibold">E-mail <span className="text-muted" aria-hidden="true">*</span></label>
            <input id={id('email')} name="email" type="email" inputMode="email" autoComplete="email" required placeholder="voce@empresa.com" value={v.email} onChange={mudar('email')} onBlur={aoSair('email')} className={field} {...aria('email')} />
            <Erro id={id('email-erro')} msg={erros.email} />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Assunto</legend>
          <div className="flex flex-wrap gap-2">
            {ASSUNTOS.map((a) => (
              <label key={a} className="cursor-pointer">
                <input type="radio" name="assunto" value={a} checked={v.assunto === a} onChange={mudar('assunto')} className="peer sr-only" />
                <span className="t-lift inline-flex min-h-11 items-center rounded-full border border-field-border bg-field px-4.5 text-sm text-muted transition-[background,color,border-color,transform] duration-250 hover:text-ink peer-checked:border-accent peer-checked:bg-accent peer-checked:font-semibold peer-checked:text-on-accent peer-focus-visible:ring-4 peer-focus-visible:ring-[rgba(140,194,31,.35)]">
                  {a}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor={id('mensagem')} className="text-sm font-semibold">
              Mensagem <span className="text-muted" aria-hidden="true">*</span>{' '}
              <span className="font-normal text-muted">(conte sobre a vaga ou a ideia)</span>
            </label>
            <span id={id('contador')} className="text-sm text-muted tabular-nums">{v.mensagem.length} / {MAX}</span>
          </div>
          <textarea
            id={id('mensagem')} name="mensagem" rows={5} maxLength={MAX} required
            value={v.mensagem} onChange={mudar('mensagem')} onBlur={aoSair('mensagem')}
            className={`${field} resize-y`}
            aria-invalid={!!erros.mensagem}
            aria-describedby={[erros.mensagem && id('mensagem-erro'), id('contador')].filter(Boolean).join(' ')}
          />
          <Erro id={id('mensagem-erro')} msg={erros.mensagem} />
        </div>

        {/* honeypot: invisível para pessoas, robôs preenchem */}
        <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
          <label htmlFor={id('site')}>Não preencha este campo</label>
          <input id={id('site')} name="_gotcha" tabIndex={-1} autoComplete="off" value={v._gotcha} onChange={mudar('_gotcha')} />
        </div>

        <div className="relative mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5.5">
          <p className="text-sm text-muted">Seus dados são usados só para eu te responder.</p>
          <button
            type="submit"
            disabled={enviando}
            aria-busy={enviando}
            className="t-lift inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-6 font-semibold text-on-accent hover:bg-accent-hover disabled:cursor-wait disabled:opacity-80 max-[600px]:w-full max-[600px]:justify-center"
          >
            {enviando ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-on-accent/30 border-t-on-accent" aria-hidden="true" />
                Enviando…
              </>
            ) : 'Enviar mensagem ↗'}
          </button>
          {/* fica na folga do padding para o rodapé alinhar com a lista de canais */}
          <p className="absolute top-full right-0 mt-2 text-right text-sm text-error max-[600px]:static max-[600px]:mt-0 max-[600px]:min-h-5 max-[600px]:w-full max-[600px]:text-left" aria-live="polite">
            {falha ? 'Não consegui enviar agora. Tente de novo ou use o e-mail ao lado.' : ''}
          </p>
        </div>
      </form>
    </div>
  );
}

export default function ContatoView({ embed = false }) {
  const root = useRef(null);
  useReveal(root);
  const H1 = embed ? 'h2' : 'h1';
  const H2 = embed ? 'h3' : 'h2';
  return (
    <div ref={root} className="grid grid-cols-12 gap-4 pt-12 pb-6 max-[899px]:grid-cols-1">
      <div className="col-span-5 max-[899px]:col-span-1"><Canais Titulo={H1} /></div>
      <div className="col-span-7 max-[899px]:col-span-1"><Formulario Titulo={H2} /></div>
    </div>
  );
}
