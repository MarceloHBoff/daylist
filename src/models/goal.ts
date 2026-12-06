import { TicketWithTag } from './ticket'

export type Goal = {
  id: string
  description: string
  order: number
  userId: string
  createdAt: Date
}

export type GoalWithTickets = Goal & {
  tickets: TicketWithTag[]
  total: number
  doneCount: number
  done: boolean
}
