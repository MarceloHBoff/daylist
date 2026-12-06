import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { Ticket } from '@/models/ticket'
import auth from '@/utils/auth'
import { getCalendarToken, syncTicketToCalendar } from '@/utils/googleCalendar'
import {
  countTicketsOnDay,
  normalizeGoalId,
  normalizeTicketType
} from '@/utils/query'
import { parseTicketDate, zonedDayRange } from '@/utils/timezone'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const { body } = req

    const data = normalizeTicketType(JSON.parse(body)) as Ticket
    await normalizeGoalId(userId, data)

    const ticketDb = unwrap<Ticket>(
      await supabase
        .from('tickets')
        .select('*')
        .eq('id', data.id)
        .eq('userId', userId)
        .single()
    )

    if (
      data.date &&
      (!ticketDb.date ||
        zonedDayRange(new Date(ticketDb.date)).gte ===
          zonedDayRange(parseTicketDate(data.date)).gte)
    ) {
      data.order =
        1 + (await countTicketsOnDay(userId, parseTicketDate(data.date)))
    }

    const ticket = unwrap<Ticket>(
      await supabase
        .from('tickets')
        .update({
          description: data.description,
          date: data.date ? parseTicketDate(data.date) : null,
          tagId: data.tagId,
          goalId: data.goalId,
          type: data.type,
          durationMinutes: data.durationMinutes,
          order: data.order ?? 1
        })
        .eq('id', data.id)
        .eq('userId', userId)
        .select()
        .single()
    )

    await syncTicketToCalendar(await getCalendarToken(req), ticket)

    return res.status(200).send(ticket)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
