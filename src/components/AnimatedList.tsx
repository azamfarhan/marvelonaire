import type { ReactNode } from 'react'
export default function AnimatedList({ children, className = '' }: { children: ReactNode; className?: string }) { return <ol className={className}>{children}</ol> }
