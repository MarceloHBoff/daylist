export type Achievement = {
  id: string
  description: string
  done: boolean
  doneAt: Date | null
  order: number
  userId: string
  createdAt: Date
}
