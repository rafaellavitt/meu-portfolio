import { AnimatedBackground } from '@/components/motion-primitives/animated-background';

export function AnimatedTabsHover() {
  const TABS = ['Início', 'Sobre', 'Especialidades', 'Projetos',];

  return (
    <div className='flex flex-row'>
      <AnimatedBackground
        defaultValue={TABS[0]}
        className='rounded-lg bg-offwhite dark:bg-primary/50'
        transition={{
          type: 'spring',
          bounce: 0.2,
          duration: 0.3,
        }}
        enableHover
      >
        {TABS.map((tab, index) => (
          <button
            key={index}
            data-id={tab}
            type='button'
            className='px-8 py-0.5 text-zinc-600 transition-colors duration-300 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
          >
            {tab}
          </button>
        ))}
      </AnimatedBackground>
    </div>
  );
}
