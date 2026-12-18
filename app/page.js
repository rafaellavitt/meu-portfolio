'use client';
import { AnimatedTabsHover } from "./components/AnimatedTabsHover";
import MagneticButton from "./components/MagneticButton";
import { TextScramble } from "./components/TextScramble";
import { OrbitingCircles } from "./components/OrbitingCircles";
import { FaReact, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiJavascript, SiRclone } from "react-icons/si";
import HeroTitle from './components/HeroTitle';
import HeroPortrait from './components/HeroPortrait';

function App() {
  return (
    <div className="relative"> {/* tag pai */}
            <div className='relativez-10'>
                <header id="inicio" className="px-[4%] flex box-border justify-center h-14">
                    <div className="my-8 py-2 px-10 z-50 font-medium border-line bg-card/80 border rounded-3xl backdrop-blur-md fixed max-w-7xl flex items-center justify-between gap-15 my-5">
                    {/* menu desktop */}
                        <nav className="">
                            <AnimatedTabsHover></AnimatedTabsHover>
                        </nav>
                    </div>
                </header>
            </div>
            <main>
                {/* topo do site */}
                <section className="topo-do-site text-ink pt-16 pb-30 px-4">
                        <div className="mx-auto mt-8 grid max-w-[1360px] grid-cols-1 gap-4 min-[1000px]:grid-cols-12">
                            <div className="flex flex-col justify-center py-7 min-[1000px]:col-span-7">
                                <HeroTitle />
                                <div className="flex flex-wrap gap-4 mt-7">
                                    <MagneticButton href="/contato">Entre em contato</MagneticButton>
                                    <MagneticButton href="#">Download currículo</MagneticButton>
                                </div>
                            </div>
                            <HeroPortrait className="min-[1000px]:col-span-5" />
                        </div>
                </section> {/* fechando topo do site */}
                {/* especialidades */}
                <section id="especialidades" className="bg-radial from-card to-bg py-10">
                    <TextScramble className="text-ink font-display font-normal text-5xl text-center pt-25 pb-5">MINHAS ESPECIALIDADES</TextScramble>
                    <div className="relative h-125 w-full overflow-hidden flex items-center justify-center">
                    <OrbitingCircles>
                        <FaReact className="text-[#61dafb] size-15"></FaReact>
                        <SiNextdotjs className="text-ink size-15"></SiNextdotjs>
                        <SiJavascript className="text-[#f7df1e] size-14"></SiJavascript>
                        <SiTailwindcss className="text-[#38bdf8] size-17"></SiTailwindcss>
                    </OrbitingCircles>
                    <OrbitingCircles radius={100} reverse>
                        <FaGitAlt className="text-[#f05033] size-17.5"></FaGitAlt>
                        <FaGithub className="text-ink size-15"></FaGithub>
                    </OrbitingCircles>
                    </div>
                </section>
            </main>
        {/* </MouseGlow> */}
    </div>
    )
}
export default App