export type Answer = {
  name: string
  aliases: string[]
  points: number
}

export type Question = {
  id: string
  prompt: string
  category: string
  answers: Answer[]
}

export type Tier = {
  name: string
  altitude: number
}
