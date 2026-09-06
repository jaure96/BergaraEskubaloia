export type TeamCategory = 'benjamines' | 'alevines' | 'infantiles' | 'cadetes' | 'juveniles' | 'senior'

export interface Team {
  id: string
  category: TeamCategory
  coachName: string
  playerCount: number
  trainingDays: string
  trainingTime: string
}
