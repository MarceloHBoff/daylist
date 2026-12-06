import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { Ticket, TicketType } from '@/models/ticket'

import { parseTicketDate, zonedDayRange } from './timezone'

export async function countTicketsOnDay(userId: string, date: Date) {
  const { gte, lt } = zonedDayRange(date)
  const { count, error } = await supabase
    .from('tickets')
    .select('*', { count: 'exact', head: true })
    .eq('userId', userId)
    .gte('date', gte)
    .lt('date', lt)
  unwrap({ data: null, error })
  return count ?? 0
}

const TICKET_TYPES: TicketType[] = ['task', 'event', 'goal']

export function normalizeTicketType(data: Partial<Ticket>) {
  const type = data.type ?? 'task'
  if (!TICKET_TYPES.includes(type)) {
    throw new RequestError('Invalid ticket type', 400)
  }
  data.type = type

  if (type === 'goal') {
    data.date = null
    data.durationMinutes = null
    return data
  }

  if (type === 'event') {
    const duration = Number(data.durationMinutes)
    if (!data.date || !Number.isInteger(duration) || duration <= 0) {
      throw new RequestError('Events need a date and a duration', 400)
    }
    data.durationMinutes = duration
    return data
  }

  data.durationMinutes = null
  return data
}

export async function createTicket(data: Ticket) {
  data.done = false
  normalizeTicketType(data)
  if (data.date) {
    data.date = parseTicketDate(data.date)
  }

  if (!data.tagId) {
    data.tagId = null
  }

  if (data.date) {
    data.order = 1 + (await countTicketsOnDay(data.userId, data.date))
  }

  return unwrap<Ticket>(
    await supabase.from('tickets').insert(data).select().single()
  )
}
