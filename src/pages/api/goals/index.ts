import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { Goal, GoalWithTickets } from '@/models/goal'
import { TicketWithTag } from '@/models/ticket'
import auth from '@/utils/auth'

type GoalRow = Goal & { tickets: TicketWithTag[] }

function sortTickets(a: TicketWithTag, b: TicketWithTag) {
  if (a.done !== b.done) return Number(a.done) - Number(b.done)
  if (a.date && b.date) {
    return new Date(a.date).getTime() - new Date(b.date).getTime()
  }
  if (a.date || b.date) return a.date ? -1 : 1
  return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const rows = unwrap<GoalRow[]>(
      await supabase
        .from('goals')
        .select('*, tickets(*, tag:tags(*))')
        .eq('userId', userId)
        .order('order')
        .order('createdAt')
    )

    const goals: GoalWithTickets[] = rows
      .map(row => {
        const tickets = [...row.tickets].sort(sortTickets)
        const doneCount = tickets.filter(ticket => ticket.done).length
        return {
          ...row,
          tickets,
          total: tickets.length,
          doneCount,
          done: tickets.length > 0 && doneCount === tickets.length
        }
      })
      .sort((a, b) => Number(a.done) - Number(b.done))

    return res.status(200).json(goals)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
