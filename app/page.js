'use client';
import { useState } from 'react'
import { AnimatedTabsHover } from "./components/AnimatedTabsHover";
import MagneticButton from "./components/MagneticButton";
import MagneticCard from "./components/MagneticCard";
import { TextScramble } from "./components/TextScramble";
import { OrbitingCircles } from "./components/OrbitingCircles";
import { FaReact, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiJavascript, SiRclone } from "react-icons/si";
import PageBackground from './components/PageBackground';

function App() {
  const [count, setCount] = useState(0)
  return (
    <div className="relative"> {/* tag pai */}
        <PageBackground />
            <div className='relativez-10'>
                <header id="inicio" className="px-[4%] flex box-border justify-center h-14">
                    <div className="my-8 py-2 px-10 z-50 font-medium border-primary border rounded-3xl backdrop-blur-md fixed max-w-7xl flex items-center justify-between gap-15 my-5">
                    {/* menu desktop */}
                        <nav className="">
                            <AnimatedTabsHover></AnimatedTabsHover>
                        </nav>
                    </div>
                </header>
            </div>
            <main>
                {/* topo do site */}
                <section className="topo-do-site text-primary pt-16 pb-30 px-4">
                        <div className="flex flex-col items-center justify-center text-center">
                            <h3 className="font-poppins items-center justfy-center text-offwhite mb-8 mt-8 text-2xl">OLÁ SOU</h3>
                            <h1 className="p-10 text-8xl leading-10 font-archivoblack text-transparent bg-clip-text bg-linear-to-r from-primary via-offwhite to-primary m-4">
                            RAFAELLA VITORIA
                            </h1>
                            <div className="h2 my-6">
                                <h2 className="typewriter overflow-hidden whitespace-nowrap border-r-2 text-offwhite my-6 text-3xl tracking-wide">
                                Estudante de Análise de Desenvolvimento de Sistemas
                                </h2>
                            </div>
                            <div className="flex gap-10 justify-center mt-6 mb-12">
                                <MagneticButton href="#">Entre em contato</MagneticButton>  
                                <MagneticButton href="#">Download currículo</MagneticButton> 
                            </div> 
                        </div>
                </section> {/* fechando topo do site */}
                {/* sobre */}
                <section id="sobre" className="bg-dark w-full py-20 px-[4%]">
                        <h2 className="titulo text-offwhite text-3xl font-medium pl-10 pb-5 pt-5">Sobre mim:</h2>
                        <div className='flex md:flex-row pl-10'>
                            <p className="text-offwhite pr-60 mt-10 mb-20 text-2xl text-left">
                            I'm a software engineer with experience building enterprise 
                            workflow solutions at Deloitte and developing full-stack products, real-time multiplayer systems, and scalable web applications.
                            At Deloitte, I designed automated invoice approval 
                            logic for Vendor Invoice Management across 25+ geographies, supporting 90% automated processing, and built a custom SAP Fiori launchpad tile used by 10,000+ users. deployed on AWS. My stack: React, Node.js, Supabase, and cloud deployment platforms.
                            </p>
                            <MagneticCard className="shrink-0 flex items-center mr-30 mt-10">
                                <div className="w-125 h-100 rounded-2xl flex items-center justify-center">
                                    <svg
                                        width="96" 
                                        height="96"
                                        viewBox="0 0 96 96"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                    >
                                        <polyline
                                        points="28,26 8,48 28,70"
                                        stroke="#010101"
                                        strokeWidth="8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        fill="none"
                                        />
                                        <polyline
                                        points="68,26 88,48 68,70"
                                        stroke="#010101"
                                        strokeWidth="8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        fill="none"
                                        />
                                        <line
                                        x1="56"
                                        y1="22"
                                        x2="40"
                                        y2="74"
                                        stroke="#010101"
                                        strokeWidth="6"
                                        strokeLinecap="round"
                                        />
                                    </svg>
                                </div>
                            </MagneticCard>
                        </div>
                </section>
                {/* especialidades */}
                <section id="especialidades" className="bg-radial from-dark to-black py-10">
                    <TextScramble className="text-offwhite font-archivoblack text-5xl font-medium text-center pt-25 pb-5">MINHAS ESPECIALIDADES</TextScramble>
                    <div className="relative h-125 w-full overflow-hidden flex items-center justify-center">
                    <OrbitingCircles>
                        <FaReact className="text-[#61dafb] size-15"></FaReact>
                        <SiNextdotjs className="text-white size-15"></SiNextdotjs>
                        <SiJavascript className="text-[#f7df1e] size-14"></SiJavascript>
                        <SiTailwindcss className="text-[#38bdf8] size-17"></SiTailwindcss>
                    </OrbitingCircles>
                    <OrbitingCircles radius={100} reverse>
                        <FaGitAlt className="text-[#f05033] size-17.5"></FaGitAlt>
                        <FaGithub className="text-white size-15"></FaGithub>
                    </OrbitingCircles>
                    </div>
                </section>
                {/* contato */}
                <section id="projetos" className="bg-black h-screen">
                    <div className="bg-dark border border-primary border-rounded rounded-4xl text-offwhite mx-35 mt-60">
                        <img src="imagens/imagemtemporaria.png" className="h-80 px-80 mt-2">
                        </img>
                        <div className="pl-12">
                            <h3 className="text-4xl pt-10">Site Portfolio</h3>
                            <p className="">
                            11111111111111111111111111111111111111111111111111111111111111
                            </p>
                            <div className="flex gap-4 py-6  text-primary">
                                <span className="border border-primary border-rounded rounded-2xl bg-dark py-1 px-4">React</span>
                                <span className="border border-primary border-rounded rounded-2xl bg-dark py-1 px-4">Next.js</span>
                                <span className="border border-primary border-rounded rounded-2xl bg-dark py-1 px-4">Vite</span>
                                <span className="border border-primary border-rounded rounded-2xl bg-dark py-1 px-4">Tailwind CSS</span>
                            </div>
                            <a href="#" className="border-rounded rounded-2xl bg-primary py-1 px-5 text-dark">GitHub</a>
                            <div className="">
                                <h5><i className=""></i> 1</h5>
                                <p>111111111111111111111111111111111111111111111111111111111111111111111111111111111111</p>
                                <h5><i className=""></i> Architecture</h5>
                                <ul>
                                    <li>1111111111111111111111111111111111</li>
                                    <li>1111111111111111111111</li>
                                </ul>
                                <h5><i className=""></i> 1</h5>
                                <p>111111111111111111111111111111111111111111111111111111111111111111111111111111111111</p>
                                <h5><i className=""></i> Architecture</h5>
                                <ul>
                                    <li>1111111111111111111111111111111111</li>
                                    <li>1111111111111111111111</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
                <section id="contato" className='h-125'>

                </section>
            </main>
        {/* </MouseGlow> */}
    </div>
    )
}
export default App