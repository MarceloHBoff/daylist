import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { Ticket } from '@/models/ticket'
import auth from '@/utils/auth'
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

    for (let offset = 1; offset <= 7; offset++) {
      await createTicket({
        description: ticket.description,
        tagId: ticket.tagId,
        userId,
        date: zonedDate(y, m, d + offset, h, min)
      } as Ticket)
    }

    return res.status(204).send('')
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
