import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import auth from '@/utils/auth'
import { getCalendarToken, removeCalendarEvents } from '@/utils/googleCalendar'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const id = req.query.id as string

    const tickets = unwrap<{ googleEventId: string | null }[]>(
      await supabase
        .from('tickets')
        .select('googleEventId')
        .eq('goalId', id)
        .eq('userId', userId)
        .not('googleEventId', 'is', null)
    )

    unwrap(
      await supabase.from('goals').delete().eq('id', id).eq('userId', userId)
    )

    await removeCalendarEvents(
      await getCalendarToken(req),
      tickets.map(ticket => ticket.googleEventId)
    )

    return res.status(204).send('')
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
