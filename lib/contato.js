// Envio do formulário de contato.
// O projeto ainda não tem um serviço de envio. Para ligar, troque o corpo desta função
// por um POST para o serviço escolhido (por exemplo uma rota app/api/contato/route.js
// com Resend, Formspree ou EmailJS) e devolva { ok: true } quando der certo.
export async function enviarContato(/* { nome, email, assunto, mensagem } */) {
  return { ok: false, motivo: 'nao-configurado' };
}
