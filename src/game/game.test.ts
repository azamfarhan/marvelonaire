import { describe, expect, it } from 'vitest'
import { getTier, pickQuestions, scoreAnswer } from './engine'
import { matchAnswer } from './matcher'
import type { Question } from '../types'

const question: Question = {
  id: 'test-question',
  prompt: 'Name a web-slinger.',
  category: 'comics',
  answers: [
    { name: 'Spider-Man', aliases: ['spidey', 'peter parker'], points: 150 },
    { name: 'Miles Morales', aliases: ['miles'], points: 250 },
  ],
}

describe('answer matching and scoring', () => {
  it('matches normalized exact answers', () => {
    expect(matchAnswer('  SPIDER-MAN! ', question)).toMatchObject({
      answer: question.answers[0],
      method: 'exact',
    })
  })

  it('matches aliases', () => {
    expect(matchAnswer('Peter Parker', question)).toMatchObject({
      answer: question.answers[0],
      method: 'exact',
    })
  })

  it('matches a close typo through Fuse', () => {
    expect(matchAnswer('spidermn', question)).toMatchObject({
      answer: question.answers[0],
      method: 'fuzzy',
    })
  })

  it('does not award points for an already-used answer', () => {
    expect(scoreAnswer('spidey', question, ['Spider-Man'])).toEqual({
      status: 'repeat',
      points: 0,
      answer: question.answers[0],
    })
  })

  it('marks unmatched answers as wrong', () => {
    expect(scoreAnswer('Wolverine', question)).toEqual({
      status: 'wrong',
      points: 0,
      answer: null,
    })
  })
})

describe('game helpers', () => {
  it('uses the tier at each altitude boundary', () => {
    expect(getTier(0).name).toBe('Street Level')
    expect(getTier(1499).name).toBe('Street Level')
    expect(getTier(1500).name).toBe('Sky')
    expect(getTier(3500).name).toBe('Orbit')
    expect(getTier(6000).name).toBe('Asgard')
    expect(getTier(9000).name).toBe('Beyond Time')
    expect(getTier(12000).name).toBe('Cosmic')
  })

  it('picks 20 unique questions', () => {
    const questions = Array.from({ length: 21 }, (_, index) => ({ ...question, id: String(index) }))
    const picked = pickQuestions(questions, 20, () => 0)

    expect(picked).toHaveLength(20)
    expect(new Set(picked.map(({ id }) => id)).size).toBe(20)
  })
})
