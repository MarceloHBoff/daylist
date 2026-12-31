import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { Goal } from '@/models/goal'
import { Ticket, TicketType } from '@/models/ticket'

import { parseTicketDate, zonedDayRange } from './timezone'
import { weekGoalName } from './weekGoal'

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

const TICKET_TYPES: TicketType[] = ['task', 'event']

export function normalizeTicketType(data: Partial<Ticket>) {
  const type = data.type ?? 'task'
  if (!TICKET_TYPES.includes(type)) {
    throw new RequestError('Invalid ticket type', 400)
  }
  data.type = type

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

export async function normalizeGoalId(userId: string, data: Partial<Ticket>) {
  if (!data.goalId) {
    data.goalId = null
    return data
  }

  const { count, error } = await supabase
    .from('goals')
    .select('*', { count: 'exact', head: true })
    .eq('id', data.goalId)
    .eq('userId', userId)
  unwrap({ data: null, error })
  if (!count) {
    throw new RequestError('Goal not found', 404)
  }
  return data
}

export async function createTicket(data: Ticket) {
  data.done = false
  normalizeTicketType(data)
  await normalizeGoalId(data.userId, data)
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

export async function createGoal(
  userId: string,
  description: string,
  isAchievement = false
) {
  const { count, error } = await supabase
    .from('goals')
    .select('*', { count: 'exact', head: true })
    .eq('userId', userId)
  unwrap({ data: null, error })

  return unwrap<Goal>(
    await supabase
      .from('goals')
      .insert({
        description,
        isAchievement,
        userId,
        order: (count ?? 0) + 1
      })
      .select()
      .single()
  )
}

export async function getOrCreateWeekGoal(
  userId: string,
  description = weekGoalName()
) {
  const existing = unwrap<Goal[]>(
    await supabase
      .from('goals')
      .select('*')
      .eq('userId', userId)
      .ilike('description', description)
      .order('createdAt')
      .limit(1)
  )
  if (existing.length) return existing[0]

  return createGoal(userId, description)
}
