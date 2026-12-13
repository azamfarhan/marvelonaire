import DarkVeil from './DarkVeil'
import Galaxy from './Galaxy'
import GridScan from './GridScan'
import LightRays from './LightRays'
import Particles from './Particles'
import PrismaticBurst from './PrismaticBurst'
import { tiers } from '../data/tiers'
import { getTier } from '../game/engine'

type AltitudeSceneProps = { altitude: number }

function Silhouette({ tierIndex }: { tierIndex: number }) {
  const common = { fill: 'currentColor', opacity: 0.38 }
  return <svg aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[44vh] w-full text-black/80" preserveAspectRatio="xMidYMax meet" viewBox="0 0 1000 400">
    {tierIndex === 0 && <><path {...common} d="M350 400V250h90v-90h120v90h90v150H350Zm135-240v-80h30v80h-30Zm-95 90h210l-35-56-35 32-30-66-30 66-35-32-35 56Z" /><path {...common} d="M0 400V340h200v60H0Zm760 0V300h240v100H760Z" /></>}
    {tierIndex === 1 && <><path {...common} d="M90 270h820l-55 44H145l-55-44Zm150-15 70-82h380l70 82H240Zm215-82V74h90v99h-90Zm-310 155h710l-100 72H245l-100-72Z" /><path fill="currentColor" opacity="0.2" d="M425 95h150l35 72H390l35-72Z" /></>}
    {tierIndex === 2 && <><circle {...common} cx="500" cy="205" r="100" /><path fill="#0B0B0D" d="M500 130a75 75 0 1 0 0 150 75 75 0 0 0 0-150Z" /><path {...common} d="M85 188h830v35H85zM465 42h70v326h-70z" /><path fill="currentColor" opacity="0.22" d="M120 210h760v80H120z" /></>}
    {tierIndex === 3 && <><path {...common} d="M120 400 230 190l42 98 70-180 58 158 100-252 100 252 58-158 70 180 42-98 110 210H120Z" /><path fill="currentColor" opacity="0.25" d="M395 400 500 88l105 312H395Z" /></>}
    {tierIndex === 4 && <><path {...common} d="M160 400 345 220l155 100 155-100 185 180H160Z" /><circle fill="none" stroke="currentColor" strokeWidth="22" opacity="0.3" cx="500" cy="155" r="112" /><circle fill="none" stroke="currentColor" strokeWidth="10" opacity="0.23" cx="500" cy="155" r="152" /></>}
    {tierIndex === 5 && <><circle {...common} cx="500" cy="210" r="165" /><circle fill="#0B0B0D" cx="500" cy="210" r="108" /><path fill="currentColor" opacity="0.26" d="M70 360Q500 230 930 360v40H70z" /></>}
  </svg>
}

function ActiveBackground({ tierIndex }: { tierIndex: number }) {
  const className = 'absolute inset-0 h-full w-full'
  switch (tierIndex) {
    case 0: return <DarkVeil className={className} color="#6a1118" mouseInteraction={false} speed={0.25} />
    case 1: return <LightRays className={className} raysColor="#38bdf8" raysOrigin="bottom-center" raysSpeed={0.25} intensity={0.65} followMouse={false} />
    case 2: return <Particles className={className} particleColors={['#22d3ee', '#f2f0ea']} particleCount={90} speed={0.12} moveParticlesOnHover={false} />
    case 3: return <PrismaticBurst className={className} colors={['#c62828', '#eab308', '#f2f0ea']} intensity={0.32} mouseInteraction={false} speed={0.12} />
    case 4: return <GridScan className={className} linesColor="#22d3ee" scanColor="#c62828" autoScan interactive={false} />
    default: return <Galaxy className={className} backgroundColor="#0B0B0D" disableAnimation={false} mouseInteraction={false} opacity={0.72} starColors={['#22d3ee', '#f2f0ea', '#c62828']} />
  }
}

export function AltitudeScene({ altitude }: AltitudeSceneProps) {
  const activeTier = getTier(altitude)
  const tierIndex = tiers.findIndex((tier) => tier.altitude === activeTier.altitude)
  const progress = Math.min(100, Math.max(0, (altitude / tiers.at(-1)!.altitude) * 100))

  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void"><div className="absolute inset-0 animate-[scene-fade_700ms_ease-out] opacity-70" key={activeTier.name}><ActiveBackground tierIndex={tierIndex} /></div><Silhouette tierIndex={tierIndex} /><div className="absolute bottom-44 right-1 top-24 hidden w-10 sm:bottom-9 sm:right-3 sm:w-14 md:block"><div className="absolute bottom-0 right-4 sm:right-6 top-0 w-px bg-white/35" />{tiers.map((tier) => { const marker = (tier.altitude / tiers.at(-1)!.altitude) * 100; return <div className="absolute right-0 flex w-10 items-center justify-end gap-1 sm:w-14" key={tier.name} style={{ bottom: `${marker}%` }}><span className="hidden text-[8px] font-bold uppercase tracking-tighter text-white/45 sm:inline">{tier.name.split(' ')[0]}</span><span className="h-px w-2 bg-white/55 sm:w-3" /></div> })}<span className="absolute right-3 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-void bg-[#ff4f87] shadow-[0_0_16px_#ff4f87] sm:right-[18px] sm:h-4 sm:w-4" style={{ bottom: `${progress}%` }} /></div></div>
}
