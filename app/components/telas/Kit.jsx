'use client';
// Peças pequenas compartilhadas pelas telas internas.

// Título que sobe letra por letra. Leitores de tela leem o texto inteiro pelo aria-label.
export function SplitTitle({ as: Tag = 'h1', text, className = '', children }) {
  let i = 0;
  return (
    <Tag className={`t-split ${className}`} aria-label={text}>
      <span aria-hidden="true">
        {text.split(' ').map((w, wi, arr) => (
          <span key={wi}>
            <span className="t-wd">
              {[...w].map((c) => (
                <span key={i} className="t-ch" style={{ transitionDelay: `${i++ * 35}ms` }}>{c}</span>
              ))}
            </span>
            {wi < arr.length - 1 && ' '}
          </span>
        ))}
      </span>
      {children}
    </Tag>
  );
}

// Rótulo pequeno com ponto verde.
export function Lab({ children, className = '' }) {
  return (
    <p className={`label-caps flex items-center gap-2 text-muted ${className}`}>
      <i className="size-1.75 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </p>
  );
}

// Faixa de texto passando em loop (os itens são repetidos para o laço não ter emenda).
export function Marquee({ items, reverse = false, className = '' }) {
  const all = [...items, ...items];
  return (
    <div className={`t-mq ${className}`} aria-hidden="true">
      <div className={`t-mq-track ${reverse ? 'rev' : ''}`}>
        {all.map((t, i) => <span key={i}>{t} <em>✦</em></span>)}
      </div>
    </div>
  );
}
