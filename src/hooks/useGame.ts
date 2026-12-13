import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { questions as defaultQuestions } from '../data/questions'
import { getTier, pickQuestions, scoreAnswer } from '../game/engine'
import { playSound, resumeAudio, setAmbientTier, setMuted } from '../game/sound'
import { tiers } from '../data/tiers'
import type { Answer, Question, Tier } from '../types'

export type GamePhase = 'idle' | 'playing' | 'tierUp' | 'gameOver'

export type GameLogEntry = {
  answer: string
  points: number
  status: 'correct' | 'repeat' | 'wrong' | 'timeout'
}

export type GameState = {
  phase: GamePhase
  altitude: number
  lives: number
  questionIndex: number
  questions: Question[]
  usedAnswers: string[]
  timeLeft: number
  log: GameLogEntry[]
  rarestAnswer: Answer | null
}

export type GameAction =
  | { type: 'start'; questions: readonly Question[]; random?: () => number }
  | { type: 'submit'; input: string }
  | { type: 'timeout' }
  | { type: 'next' }
  | { type: 'dismissTierUp' }
  | { type: 'tick' }

export const initialGameState: GameState = {
  phase: 'idle',
  altitude: 0,
  lives: 3,
  questionIndex: 0,
  questions: [],
  usedAnswers: [],
  timeLeft: 20,
  log: [],
  rarestAnswer: null,
}

const currentQuestion = (state: GameState): Question | undefined => state.questions[state.questionIndex]

const finishOrContinue = (state: GameState, lives: number): GamePhase =>
  lives === 0 ? 'gameOver' : state.phase

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'start':
      return {
        ...initialGameState,
        phase: 'playing',
        questions: pickQuestions(action.questions, 20, action.random),
      }

    case 'submit': {
      if (state.phase !== 'playing') return state
      const question = currentQuestion(state)
      if (!question) return { ...state, phase: 'gameOver' }

      const result = scoreAnswer(action.input, question, state.usedAnswers)
      const answerName = result.answer?.name ?? action.input

      if (result.status === 'repeat') {
        return {
          ...state,
          log: [...state.log, { answer: answerName, points: 0, status: 'repeat' }],
        }
      }

      if (result.status === 'wrong') {
        const lives = state.lives - 1
        return {
          ...state,
          lives,
          log: [...state.log, { answer: action.input, points: 0, status: 'wrong' }],
          phase: finishOrContinue(state, lives),
        }
      }

      const altitude = state.altitude + result.points
      const isLastQuestion = state.questionIndex === state.questions.length - 1
      const crossedTier = getTier(altitude).altitude > getTier(state.altitude).altitude
      const rarestAnswer =
        !state.rarestAnswer || result.answer.points > state.rarestAnswer.points
          ? result.answer
          : state.rarestAnswer

      return {
        ...state,
        altitude,
        usedAnswers: [...state.usedAnswers, result.answer.name],
        log: [...state.log, { answer: result.answer.name, points: result.points, status: 'correct' }],
        rarestAnswer,
        phase: isLastQuestion ? 'gameOver' : crossedTier ? 'tierUp' : 'playing',
      }
    }

    case 'timeout': {
      if (state.phase !== 'playing') return state
      const lives = state.lives - 1
      return {
        ...state,
        lives,
        timeLeft: 0,
        log: [...state.log, { answer: '', points: 0, status: 'timeout' }],
        phase: finishOrContinue(state, lives),
      }
    }

    case 'next':
      if (state.phase !== 'playing' || state.questionIndex >= state.questions.length - 1) return state
      return { ...state, questionIndex: state.questionIndex + 1, timeLeft: 20 }

    case 'dismissTierUp':
      return state.phase === 'tierUp' ? { ...state, phase: 'playing' } : state

    case 'tick':
      if (state.phase !== 'playing') return state
      return state.timeLeft <= 1
        ? gameReducer(state, { type: 'timeout' })
        : { ...state, timeLeft: state.timeLeft - 1 }
  }
}

export function useGame(questionBank: readonly Question[] = defaultQuestions) {
  const [state, dispatch] = useReducer(gameReducer, initialGameState)
  const [muted, setMutedState] = useState(false)
  const logCount = useRef(0)
  const priorPhase = useRef<GamePhase>('idle')
  const priorTime = useRef(20)

  useEffect(() => {
    if (state.phase !== 'playing') return
    const timer = window.setInterval(() => dispatch({ type: 'tick' }), 1000)
    return () => window.clearInterval(timer)
  }, [state.phase])

  useEffect(() => {
    if (state.log.length > logCount.current) {
      const entry = state.log.at(-1)!
      if (entry.status === 'correct') playSound(entry.points >= 400 ? 'rare' : 'correct')
      if (entry.status === 'wrong') playSound('wrong')
      if (entry.status === 'timeout') playSound('timeout')
      logCount.current = state.log.length
    }
    if (state.phase === 'idle') logCount.current = 0
  }, [state.log, state.phase])

  useEffect(() => {
    if (state.phase === 'tierUp' && priorPhase.current !== 'tierUp') playSound('tierUp')
    if (state.phase === 'gameOver' && priorPhase.current !== 'gameOver') playSound(state.altitude >= tiers.at(-1)!.altitude ? 'victory' : 'gameOver')
    priorPhase.current = state.phase
  }, [state.altitude, state.phase])

  useEffect(() => {
    if (state.phase === 'playing' && state.timeLeft <= 5 && state.timeLeft < priorTime.current) playSound('tick')
    priorTime.current = state.timeLeft
  }, [state.phase, state.timeLeft])

  useEffect(() => {
    if (state.phase !== 'idle') setAmbientTier(tiers.findIndex((tier) => tier.altitude === getTier(state.altitude).altitude))
  }, [state.altitude, state.phase])

  const start = useCallback(() => { resumeAudio(); dispatch({ type: 'start', questions: questionBank }) }, [questionBank])
  const submit = useCallback((input: string) => { resumeAudio(); dispatch({ type: 'submit', input }) }, [])
  const timeout = useCallback(() => dispatch({ type: 'timeout' }), [])
  const next = useCallback(() => dispatch({ type: 'next' }), [])
  const dismissTierUp = useCallback(() => dispatch({ type: 'dismissTierUp' }), [])
  const toggleMute = useCallback(() => { resumeAudio(); setMutedState((value) => { setMuted(!value); return !value }) }, [])

  return { state, start, submit, timeout, next, dismissTierUp, muted, toggleMute }
}

export type { Tier }
