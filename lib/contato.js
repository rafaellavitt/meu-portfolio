// Envio do formulário de contato.
// Usa o Formspree (https://formspree.io): crie um formulário lá e coloque o id dele
// em NEXT_PUBLIC_FORMSPREE_ID no arquivo .env.local (ex.: NEXT_PUBLIC_FORMSPREE_ID=xabcdwxy).
// Para trocar de serviço (EmailJS, uma rota própria em app/api etc.), mude só esta função:
// ela recebe os campos e devolve { ok: true } ou { ok: false }.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export async function enviarContato({ nome, email, assunto, mensagem, _gotcha }) {
  // honeypot preenchido = robô: finge que deu certo e não envia nada
  if (_gotcha) return { ok: true };
  if (!FORMSPREE_ID) return { ok: false, motivo: 'nao-configurado' };
  try {
    const r = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ nome, email, assunto, mensagem, _replyto: email, _subject: `[Portfólio] ${assunto} · ${nome}` }),
    });
    return { ok: r.ok };
  } catch {
    return { ok: false, motivo: 'rede' };
  }
}
