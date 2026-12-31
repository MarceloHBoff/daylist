'use client'

import { useCallback, useSyncExternalStore } from 'react'

export type Density = 'comfortable' | 'compact'
export type Period = 'day' | 'week' | 'month'
export type ShoppingView = 'grid' | 'list'
export type GoalsTab = 'goals' | 'achievements'

const DENSITY_KEY = 'daylist:density'
const PERIOD_KEY = 'daylist:period'
const CHANGE_EVENT = 'daylist:view-preferences'

const DENSITIES: Density[] = ['comfortable', 'compact']
const PERIODS: Period[] = ['day', 'week', 'month']

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

export function usePreference<T extends string>(
  key: string,
  allowed: T[],
  fallback: T
) {
  const value = useSyncExternalStore(
    subscribe,
    () => {
      const stored = window.localStorage.getItem(key) as T | null
      return stored && allowed.includes(stored) ? stored : fallback
    },
    () => null
  )

  const setValue = useCallback(
    (next: T) => {
      window.localStorage.setItem(key, next)
      window.dispatchEvent(new Event(CHANGE_EVENT))
    },
    [key]
  )

  return [value, setValue] as const
}

export function useStoredFlag(key: string, fallback: boolean) {
  const stored = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(key),
    () => null
  )

  const value = stored === null ? fallback : stored === 'true'

  const setValue = useCallback(
    (next: boolean) => {
      if (next === fallback) window.localStorage.removeItem(key)
      else window.localStorage.setItem(key, String(next))
      window.dispatchEvent(new Event(CHANGE_EVENT))
    },
    [key, fallback]
  )

  return [value, setValue] as const
}

export function useViewPreferences() {
  const [density, setDensity] = usePreference(
    DENSITY_KEY,
    DENSITIES,
    'comfortable'
  )
  const [period, setPeriod] = usePreference(PERIOD_KEY, PERIODS, 'week')

  return {
    density: density ?? 'comfortable',
    period: period ?? 'week',
    ready: period !== null,
    setDensity,
    setPeriod
  }
}

const SHOPPING_VIEWS: ShoppingView[] = ['grid', 'list']

export function useShoppingView() {
  const [view, setView] = usePreference(
    'daylist:shopping-view',
    SHOPPING_VIEWS,
    'grid'
  )
  return [view ?? 'grid', setView] as const
}

const GOALS_TABS: GoalsTab[] = ['goals', 'achievements']

export function useGoalsTab() {
  const [tab, setTab] = usePreference('daylist:goals-tab', GOALS_TABS, 'goals')
  return [tab ?? 'goals', setTab] as const
}
