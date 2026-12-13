import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { AnswerInput } from './components/AnswerInput'
import { AnswerLog } from './components/AnswerLog'
import { AltitudeScene } from './components/AltitudeScene'
import ClickSpark from './components/ClickSpark'
import Counter from './components/Counter'
import DecryptedText from './components/DecryptedText'
import { SummitCard } from './components/SummitCard'
import { Lives } from './components/Lives'
import { QuestionCard } from './components/QuestionCard'
import { getTier } from './game/engine'
import { useGame } from './hooks/useGame'

function App() {
  const { dismissTierUp, muted, next, start, state, submit, toggleMute } = useGame()
  const reducedMotion = useReducedMotion()
  const question = state.questions[state.questionIndex]
  const tier = getTier(state.altitude)
  const latestLog = state.log.at(-1)
  const awaitingNext = state.log.length > state.questionIndex
  const timerWidth = `${(state.timeLeft / 20) * 100}%`
  const wrong = latestLog?.status === 'wrong' || latestLog?.status === 'timeout'
  const rare = latestLog?.status === 'correct' && latestLog.points >= 400
  useEffect(() => { if (state.phase !== 'tierUp') return; const timer = window.setTimeout(dismissTierUp, 2000); return () => window.clearTimeout(timer) }, [dismissTierUp, state.phase])

  if (state.phase === 'idle') return <main className="grid min-h-screen place-items-center bg-void px-6 text-ivory"><section className="max-w-xl text-center"><p className="text-sm font-bold uppercase tracking-[0.3em] text-cosmic-cyan">Marvel trivia ascent</p><h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">MARVELONAIRE</h1><p className="mx-auto mt-6 max-w-md text-white/60">Begin at Avengers Tower. Find rare answers, climb into the cosmos, and survive three mistakes.</p><button className="mt-9 rounded-xl bg-marvel-red px-6 py-3 font-bold text-white" onClick={start} type="button">Start run</button></section><Footer /></main>

  if (state.phase === 'gameOver') return <main className="grid min-h-screen place-items-center bg-void px-6 text-ivory"><SummitCard altitude={state.altitude} onPlayAgain={start} rarestAnswer={state.rarestAnswer} tier={tier} /><Footer /></main>

  if (!question) return null

  return <motion.div animate={reducedMotion ? {} : wrong ? { x: [0, -9, 9, -5, 0] } : { x: 0 }} className={`relative min-h-screen text-ivory ${wrong ? 'bg-marvel-red/20' : ''}`}><AltitudeScene altitude={state.altitude} /><div className="relative z-10 lg:grid lg:grid-cols-[minmax(0,1fr)_19rem]"><main className="min-w-0"><header className="flex items-center justify-between border-b border-white/10 bg-black/20 px-5 py-4 sm:px-8"><span className="text-lg font-black tracking-tight">MARVELONAIRE</span><div className="flex items-center gap-3 sm:gap-8"><button aria-label={muted ? 'Unmute sound' : 'Mute sound'} className="border border-white/20 px-2 py-1 text-xs text-cosmic-cyan" onClick={toggleMute} type="button">{muted ? '🔇' : '🔊'}</button><Lives lives={state.lives} /><div className="text-right"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Altitude</p><Counter className="font-bold text-cosmic-cyan" value={state.altitude} /></div></div></header><div className="mx-auto flex w-full max-w-2xl flex-col px-5 py-12 sm:px-8"><div className="mb-5 flex items-center justify-between text-sm text-white/55"><span>{tier.name}</span><span>{state.timeLeft}s</span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className={`h-full transition-all duration-500 ${state.timeLeft < 5 ? 'bg-marvel-red' : 'bg-cosmic-cyan'}`} style={{ width: timerWidth }} /></div><div className="mt-9"><QuestionCard current={state.questionIndex + 1} question={question} total={state.questions.length} /><ClickSpark className={rare ? 'rounded-xl shadow-[0_0_32px_#facc15]' : ''}><AnswerInput disabled={awaitingNext || state.phase === 'tierUp'} onSubmit={submit} questionId={question.id} suggestions={question.answers.map(({ name }) => name)} /></ClickSpark></div>{state.phase === 'tierUp' && <div className="mt-5 rounded-xl border border-cosmic-cyan/40 bg-black/60 p-4 text-center text-cosmic-cyan"><DecryptedText text={`Entering ${tier.name}`} /></div>}{latestLog && awaitingNext && <section className="mt-5 rounded-xl border border-white/10 bg-black/45 p-4"><p className="font-semibold text-ivory">{latestLog.status === 'correct' && `+${latestLog.points} altitude — ${latestLog.answer}`}{latestLog.status === 'repeat' && 'Already used'}{latestLog.status === 'wrong' && 'Wrong answer — one life lost'}{latestLog.status === 'timeout' && 'Time expired — one life lost'}</p>{state.phase === 'tierUp' ? <button className="mt-4 rounded-lg bg-cosmic-cyan px-4 py-2 text-sm font-bold text-black" onClick={dismissTierUp} type="button">Continue</button> : <button className="mt-4 rounded-lg border border-white/20 px-4 py-2 text-sm font-bold" onClick={next} type="button">Next question</button>}</section>}</div></main><AnswerLog entries={state.log} /></div></motion.div>
}

function Footer() { return <footer className="fixed inset-x-0 bottom-1 z-30 px-4 text-center text-[9px] uppercase tracking-[0.12em] text-white/35">Fan-made project. Not affiliated with or endorsed by Marvel or Disney.</footer> }

export default App
