import type { Period } from '@/hooks/viewPreferences'
import {
  addDays,
  addMonths,
  addWeeks,
  eachDayOfInterval,
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  startOfDay,
  startOfMonth,
  startOfWeek
} from 'date-fns'

import { formatDay } from './date'

const WEEK = { weekStartsOn: 1 } as const

export type PeriodRange = {
  initialDate: Date
  finalDate: Date
  days: Date[]
  label: string
  month?: Date
}

export function getPeriodRange(
  period: Period,
  offset: number,
  today = new Date()
): PeriodRange {
  if (period === 'day') {
    const day = startOfDay(addDays(today, offset))
    return {
      initialDate: day,
      finalDate: endOfDay(day),
      days: [day],
      label: formatDay(day)
    }
  }

  if (period === 'month') {
    const month = startOfMonth(addMonths(today, offset))
    const initialDate = startOfWeek(month, WEEK)
    const finalDate = endOfWeek(endOfMonth(month), WEEK)
    return {
      initialDate,
      finalDate,
      days: eachDayOfInterval({ start: initialDate, end: finalDate }),
      label: format(month, 'MMMM yyyy'),
      month
    }
  }

  const initialDate = startOfWeek(addWeeks(today, offset), WEEK)
  const finalDate = endOfWeek(initialDate, WEEK)
  return {
    initialDate,
    finalDate,
    days: eachDayOfInterval({ start: initialDate, end: finalDate }),
    label: `${format(initialDate, 'dd MMM')} – ${format(finalDate, 'dd MMM')}`
  }
}
