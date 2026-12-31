'use client'

import { apiGet, apiPost } from '@/lib/api'
import { Goal, GoalWithTickets } from '@/models/goal'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

const TICKETS_PREFIX = ['tickets']

export const GOALS_KEY = [...TICKETS_PREFIX, 'goals']

export function useGoals() {
  return useQuery({
    queryKey: GOALS_KEY,
    queryFn: () => apiGet<GoalWithTickets[]>('/goals', { cache: 'no-cache' }),
    staleTime: 0
  })
}

function useGoalMutation<T>(mutationFn: (data: T) => Promise<unknown>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSettled: () => queryClient.invalidateQueries({ queryKey: TICKETS_PREFIX })
  })
}

export function useInsertGoal() {
  return useGoalMutation((data: Pick<Goal, 'description' | 'isAchievement'>) =>
    apiPost('/goals/insert', data)
  )
}

export function useInsertNextWeekGoal() {
  return useGoalMutation(() => apiPost('/goals/next-week', {}))
}

export function useUpdateGoal() {
  return useGoalMutation((data: Pick<Goal, 'id' | 'description'>) =>
    apiPost('/goals/update', data)
  )
}

export function useDeleteGoal() {
  return useGoalMutation((id: string) => apiPost(`/goals/delete?id=${id}`, {}))
}

export function setGoalTicketDone(
  goals: GoalWithTickets[] | undefined,
  id: string,
  done: boolean
) {
  return goals?.map(goal => {
    if (!goal.tickets.some(ticket => ticket.id === id)) return goal
    const tickets = goal.tickets.map(ticket =>
      ticket.id === id ? { ...ticket, done } : ticket
    )
    const doneCount = tickets.filter(ticket => ticket.done).length
    return {
      ...goal,
      tickets,
      doneCount,
      done: tickets.length > 0 && doneCount === tickets.length
    }
  })
}
