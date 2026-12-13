import { describe, expect, it } from 'vitest'
import { gameReducer, initialGameState } from './useGame'
import type { Question } from '../types'

const runQuestions: Question[] = Array.from({ length: 20 }, (_, index) => ({
  id: `q-${index}`,
  prompt: `Question ${index}`,
  category: 'comics',
  answers: [{ name: `Answer ${index}`, aliases: [], points: 100 }],
}))

describe('gameReducer', () => {
  it('completes a full 20-question run', () => {
    let state = gameReducer(initialGameState, {
      type: 'start',
      questions: runQuestions,
      random: () => 0,
    })

    for (let index = 0; index < 20; index += 1) {
      const answer = state.questions[state.questionIndex].answers[0].name
      state = gameReducer(state, { type: 'submit', input: answer })

      if (state.phase === 'tierUp') {
        state = gameReducer(state, { type: 'dismissTierUp' })
      }

      if (index < 19) {
        state = gameReducer(state, { type: 'next' })
      }
    }

    expect(state).toMatchObject({
      phase: 'gameOver',
      altitude: 2000,
      lives: 3,
      questionIndex: 19,
      timeLeft: 20,
      rarestAnswer: { name: expect.any(String), points: 100 },
    })
    expect(state.usedAnswers).toHaveLength(20)
    expect(state.log).toHaveLength(20)
  })
})
