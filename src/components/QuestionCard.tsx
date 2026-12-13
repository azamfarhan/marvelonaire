import type { Question } from '../types'
import ElectricBorder from './ElectricBorder'

type QuestionCardProps = { question: Question; current: number; total: number }

export function QuestionCard({ question, current, total }: QuestionCardProps) {
  return <ElectricBorder className="rounded-none"><section className="rounded-none bg-[#071221]/95 p-6 shadow-2xl shadow-black/30 sm:p-8"><div className="mb-7 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.3em] text-cosmic-cyan"><span>Prompt {current} of {total}</span><span>{question.category}</span></div><h1 className="text-balance text-2xl font-semibold leading-[1.35] text-ivory sm:text-3xl">{question.prompt}</h1><p className="mt-5 text-[10px] uppercase tracking-[0.22em] text-white/50">▼ rarer answers climb higher ▼</p></section></ElectricBorder>
}
