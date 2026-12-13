import Fuse from 'fuse.js'
import type { Answer, Question } from '../types'

export type MatchMethod = 'exact' | 'fuzzy' | 'none'

export type AnswerMatch = {
  answer: Answer | null
  matchedTerm: string | null
  method: MatchMethod
}

export const normalizeAnswer = (value: string): string =>
  value.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ')

export function matchAnswer(input: string, question: Question): AnswerMatch {
  const normalizedInput = normalizeAnswer(input)

  if (!normalizedInput) {
    return { answer: null, matchedTerm: null, method: 'none' }
  }

  const terms = question.answers.flatMap((answer) =>
    [answer.name, ...answer.aliases].map((term) => ({ answer, value: normalizeAnswer(term) })),
  )
  const exactTerm = terms.find(({ value }) => value === normalizedInput)

  if (exactTerm) {
    return { answer: exactTerm.answer, matchedTerm: exactTerm.value, method: 'exact' }
  }

  const fuse = new Fuse(terms, {
    includeScore: true,
    keys: ['value'],
    threshold: 0.3,
  })
  const fuzzyTerm = fuse.search(normalizedInput)[0]?.item

  return fuzzyTerm
    ? { answer: fuzzyTerm.answer, matchedTerm: fuzzyTerm.value, method: 'fuzzy' }
    : { answer: null, matchedTerm: null, method: 'none' }
}
