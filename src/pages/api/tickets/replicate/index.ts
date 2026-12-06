import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { Ticket } from '@/models/ticket'
import auth from '@/utils/auth'
import { getCalendarToken, syncTicketToCalendar } from '@/utils/googleCalendar'
import { createTicket } from '@/utils/query'
import { zonedDate, zonedParts } from '@/utils/timezone'

const MONDAY = 1

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const id = req.query.id as string
    const scope = req.query.scope as string

    if (scope !== 'business' && scope !== 'all') {
      throw new RequestError('Invalid replicate scope', 400)
    }

    const ticket = unwrap<Ticket>(
      await supabase
        .from('tickets')
        .select('*')
        .eq('id', id)
        .eq('userId', userId)
        .single()
    )

    if (!ticket.date) {
      throw new RequestError('Ticket has no date', 400)
    }

    const { y, m, d, h, min } = zonedParts(new Date(ticket.date))
    if (new Date(Date.UTC(y, m - 1, d)).getUTCDay() !== MONDAY) {
      throw new RequestError('Only Monday tickets can be replicated', 400)
    }

    const offsets =
      scope === 'business' ? [1, 2, 3, 4, 7] : [1, 2, 3, 4, 5, 6, 7]

    const calendarToken = await getCalendarToken(req)

    for (const offset of offsets) {
      const created = await createTicket({
        description: ticket.description,
        tagId: ticket.tagId,
        goalId: ticket.goalId,
        type: ticket.type,
        durationMinutes: ticket.durationMinutes,
        userId,
        date: zonedDate(y, m, d + offset, h, min)
      } as Ticket)
      await syncTicketToCalendar(calendarToken, created)
    }

    return res.status(204).send('')
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
