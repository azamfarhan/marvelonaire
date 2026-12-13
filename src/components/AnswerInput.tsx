import { useEffect, useMemo, useState } from 'react'

type AnswerInputProps = { disabled?: boolean; questionId: string; suggestions: string[]; onSubmit: (answer: string) => void }

export function AnswerInput({ disabled = false, questionId, suggestions, onSubmit }: AnswerInputProps) {
  const [value, setValue] = useState('')
  useEffect(() => setValue(''), [questionId])
  const matches = useMemo(() => { const query = value.trim().toLowerCase(); return query ? suggestions.filter((name) => name.toLowerCase().includes(query)).slice(0, 5) : [] }, [suggestions, value])
  const submit = (answer = value) => { const trimmed = answer.trim(); if (!trimmed || disabled) return; onSubmit(trimmed); setValue('') }
  return <form className="relative mt-5" onSubmit={(event) => { event.preventDefault(); submit() }}><label className="sr-only" htmlFor="answer">Your answer</label><div className="flex gap-2 border-2 border-cosmic-cyan bg-[#06101d]/95 p-1 shadow-[4px_4px_0_rgba(34,211,238,.18)] focus-within:border-white"><input id="answer" autoComplete="off" className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm uppercase tracking-wider text-ivory outline-none placeholder:text-white/30 disabled:cursor-not-allowed" disabled={disabled} onChange={(event) => setValue(event.target.value)} placeholder="Enter your answer" value={value} /><button className="bg-marvel-red px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white disabled:cursor-not-allowed disabled:opacity-40" disabled={disabled || !value.trim()} type="submit">Ascend ▲</button></div>{matches.length > 0 && !disabled && <ul className="absolute z-10 mt-2 w-full overflow-hidden border border-white/10 bg-[#071221] py-1 shadow-xl">{matches.map((name) => <li key={name}><button className="w-full px-4 py-2 text-left text-sm text-white/80 hover:bg-white/10" onClick={() => submit(name)} type="button">{name}</button></li>)}</ul>}</form>
}
