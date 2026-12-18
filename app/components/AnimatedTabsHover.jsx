import { AnimatedBackground } from '@/components/motion-primitives/animated-background';

export function AnimatedTabsHover() {
  const TABS = [
    {label: 'Início', href: '#inicio'},
    {label: 'Sobre', href: '#sobre'},
    {label: 'Especialidades', href: '#especialidades'},
    {label: 'Projetos', href: '#projetos'},
    {label: 'Contato', href: '#contato'},
  ];

  return (
    <div className='flex flex-row'>
      <AnimatedBackground
        defaultValue={TABS[0].label}
        className='rounded-lg bg-card-2'
        transition={{
          type: 'spring',
          bounce: 0.2,
          duration: 0.3,
        }}
        enableHover
      >
        {TABS.map((tab) => (
          <a
            key={tab.label}
            data-id={tab.label}
            href={tab.href}
            className='select-none px-8 py-0.5 text-muted transition-colors duration-300 hover:text-ink'
          >
            {tab.label}
          </a>
        ))}
      </AnimatedBackground>
    </div>
  );
}
