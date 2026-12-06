'use client'

import { apiGet } from '@/lib/api'
import { useQuery } from '@tanstack/react-query'

export function useCalendarStatus() {
  return useQuery({
    queryKey: ['calendar', 'status'],
    queryFn: () =>
      apiGet<{ connected: boolean }>('/calendar/status', { cache: 'no-cache' })
  })
}
