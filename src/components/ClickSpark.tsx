import type { ReactNode } from 'react'
export default function ClickSpark({ children, className = '' }: { children: ReactNode; className?: string }) { return <div className={className}>{children}</div> }
