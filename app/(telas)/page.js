'use client';
import MagneticButton from "../components/MagneticButton";
import HeroTitle from '../components/HeroTitle';
import HeroPortrait from '../components/HeroPortrait';
import ProjetosView from '../components/telas/ProjetosView';
import SobreView from '../components/telas/SobreView';
import ContatoView from '../components/telas/ContatoView';

// Página inicial: hero e, ao rolar, as telas novas na ordem (Sobre, Projetos, Contato).
// O menu, o cursor, a cortina e o rodapé vêm do layout do grupo (telas).
function App() {
  return (
    <>
      {/* topo do site */}
      <section id="inicio" className="topo-do-site text-ink pt-6 pb-20">
        <div className="mx-auto mt-8 grid max-w-[1360px] grid-cols-1 gap-4 min-[1000px]:grid-cols-12">
          <div className="flex flex-col justify-center py-7 min-[1000px]:col-span-7 min-[1000px]:justify-start min-[1000px]:py-0">
            <HeroTitle />
            <div className="flex flex-wrap gap-4 mt-7">
              <MagneticButton href="#contato">Entre em contato</MagneticButton>
              <MagneticButton href="#">Download currículo</MagneticButton>
            </div>
          </div>
          <HeroPortrait className="min-[1000px]:col-span-5 min-[1000px]:self-start" />
        </div>
      </section>
      <section id="sobre" aria-label="Sobre" className="scroll-mt-24">
        <SobreView embed />
      </section>
      <section id="projetos" aria-label="Projetos" className="scroll-mt-24">
        <ProjetosView embed />
      </section>
      <section id="contato" aria-label="Contato" className="scroll-mt-24">
        <ContatoView embed />
      </section>
    </>
  );
}
export default App
