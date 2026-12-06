'use client'

import { apiGet, apiPost } from '@/lib/api'
import { ShoppingItem } from '@/models/shopping'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export const SHOPPING_KEY = ['shopping']

export type ShoppingInput = Pick<
  ShoppingItem,
  'description' | 'imageUrl' | 'links' | 'targetPrice'
>

export function useShoppingItems() {
  return useQuery({
    queryKey: SHOPPING_KEY,
    queryFn: () => apiGet<ShoppingItem[]>('/shopping', { cache: 'no-cache' }),
    staleTime: 0
  })
}

export function useInsertShoppingItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: ShoppingInput) => apiPost('/shopping/insert', data),
    onSettled: () => queryClient.invalidateQueries({ queryKey: SHOPPING_KEY })
  })
}

export function useUpdateShoppingItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<ShoppingItem> & { id: string }) =>
      apiPost('/shopping/update', data),
    onMutate: async data => {
      await queryClient.cancelQueries({ queryKey: SHOPPING_KEY })
      const previous = queryClient.getQueryData<ShoppingItem[]>(SHOPPING_KEY)
      queryClient.setQueryData<ShoppingItem[]>(SHOPPING_KEY, old =>
        old?.map(item => (item.id === data.id ? { ...item, ...data } : item))
      )
      return { previous }
    },
    onError: (_err, _data, context) => {
      queryClient.setQueryData(SHOPPING_KEY, context?.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: SHOPPING_KEY })
  })
}

export function useDeleteShoppingItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiPost(`/shopping/delete?id=${id}`, {}),
    onSettled: () => queryClient.invalidateQueries({ queryKey: SHOPPING_KEY })
  })
}
