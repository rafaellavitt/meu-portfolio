'use client';
import { useEffect, useState } from "react";

const WORDS = ["Código", "e", "design", "para", "pessoas", "de", "verdade."];
const ACCENT_WORD = "pessoas";

export default function HeroTitle({ className = "" }) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setEntered(true), 120);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className={`flex flex-col justify-center text-left ${className}`}>
      <div className="mb-3.5 flex items-center gap-2 label-caps text-muted">
        <i className="relative size-[7px] rounded-full bg-accent" aria-hidden="true">
          <span className="absolute inset-0 rounded-full bg-accent animate-hero-ping motion-reduce:animate-none" />
        </i>
        Disponível para estágio
      </div>

      <h1
        aria-label={WORDS.join(" ")}
        className="text-ink min-[1000px]:text-[min(6.6vw,94px)]"
      >
        {WORDS.map((word, i) => (
          <span key={i} aria-hidden="true">
            {/* folga em volta da máscara (compensada com margem negativa) para não cortar descendentes, acentos e o itálico */}
            <span className="-mx-[.12em] -mt-[.12em] -mb-[.2em] inline-block overflow-hidden px-[.12em] pt-[.12em] pb-[.2em] align-bottom">
              <span
                style={{ transitionDelay: `${150 + i * 80}ms` }}
                className={`inline-block transition-transform duration-1000 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:translate-y-0 motion-reduce:transition-none ${
                  entered ? "translate-y-0" : "translate-y-[105%]"
                }`}
              >
                {word === ACCENT_WORD ? (
                  <em
                    className={`italic transition-colors delay-[1.1s] duration-[.6s] motion-reduce:text-accent motion-reduce:transition-none ${
                      entered ? "text-accent" : "text-ink"
                    }`}
                  >
                    {word}
                  </em>
                ) : (
                  word
                )}
              </span>
            </span>
            {i < WORDS.length - 1 && " "}
          </span>
        ))}
      </h1>

      <p className="mt-[22px] max-w-[500px] font-body text-[19px] font-normal leading-[1.55] text-muted">
        Sou Rafaella, estudante de Análise e Desenvolvimento de Sistemas no IFPE Garanhuns.
        Faço apps, telas e APIs, da regra de negócio ao pixel.
      </p>
    </div>
  );
}
