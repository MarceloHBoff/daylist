'use client'

import { apiGet, apiPost } from '@/lib/api'
import { Achievement } from '@/models/achievement'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export const ACHIEVEMENTS_KEY = ['achievements']

export function useAchievements() {
  return useQuery({
    queryKey: ACHIEVEMENTS_KEY,
    queryFn: () =>
      apiGet<Achievement[]>('/achievements', { cache: 'no-cache' }),
    staleTime: 0
  })
}

function useAchievementMutation<T>(mutationFn: (data: T) => Promise<unknown>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ACHIEVEMENTS_KEY })
  })
}

export function useInsertAchievement() {
  return useAchievementMutation((description: string) =>
    apiPost('/achievements/insert', { description })
  )
}

export function useUpdateAchievement() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Achievement> & { id: string }) =>
      apiPost('/achievements/update', data),
    onMutate: async data => {
      await queryClient.cancelQueries({ queryKey: ACHIEVEMENTS_KEY })
      const previous = queryClient.getQueryData<Achievement[]>(ACHIEVEMENTS_KEY)
      queryClient.setQueryData<Achievement[]>(ACHIEVEMENTS_KEY, old =>
        old?.map(item => (item.id === data.id ? { ...item, ...data } : item))
      )
      return { previous }
    },
    onError: (_err, _data, context) => {
      queryClient.setQueryData(ACHIEVEMENTS_KEY, context?.previous)
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ACHIEVEMENTS_KEY })
  })
}

export function useDeleteAchievement() {
  return useAchievementMutation((id: string) =>
    apiPost(`/achievements/delete?id=${id}`, {})
  )
}
