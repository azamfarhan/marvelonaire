import type { ReactNode } from 'react'
export default function ElectricBorder({ children, className = '' }: { children: ReactNode; className?: string }) { return <div className={`rounded-2xl bg-gradient-to-br from-cosmic-cyan/70 via-white/10 to-marvel-red/70 p-px ${className}`}><div className="rounded-2xl bg-[#0B0B0D]/90">{children}</div></div> }
