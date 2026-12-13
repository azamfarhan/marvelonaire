import { tiers } from '../data/tiers'
import type { Answer, Question, Tier } from '../types'
import { matchAnswer, normalizeAnswer } from './matcher'

export type ScoreResult =
  | { status: 'correct'; points: number; answer: Answer }
  | { status: 'repeat'; points: 0; answer: Answer }
  | { status: 'wrong'; points: 0; answer: null }

export function scoreAnswer(
  input: string,
  question: Question,
  usedAnswers: Iterable<string> = [],
): ScoreResult {
  const match = matchAnswer(input, question)

  if (!match.answer) {
    return { status: 'wrong', points: 0, answer: null }
  }

  const usedTerms = new Set(Array.from(usedAnswers, normalizeAnswer))
  const answerTerms = [match.answer.name, ...match.answer.aliases].map(normalizeAnswer)

  if (answerTerms.some((term) => usedTerms.has(term))) {
    return { status: 'repeat', points: 0, answer: match.answer }
  }

  return { status: 'correct', points: match.answer.points, answer: match.answer }
}

export function getTier(altitude: number, availableTiers: readonly Tier[] = tiers): Tier {
  return availableTiers.reduce<Tier>(
    (current, tier) => (altitude >= tier.altitude ? tier : current),
    availableTiers[0] ?? { altitude: 0, name: 'Street Level' },
  )
}

export function pickQuestions(
  questions: readonly Question[],
  count = 20,
  random: () => number = Math.random,
): Question[] {
  if (count > questions.length) {
    throw new RangeError(`Cannot pick ${count} questions from ${questions.length} available questions.`)
  }

  const pool = [...questions]

  for (let index = pool.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[pool[index], pool[swapIndex]] = [pool[swapIndex], pool[index]]
  }

  return pool.slice(0, count)
}
