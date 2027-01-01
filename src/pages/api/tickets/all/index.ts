import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrapAll } from '@/lib/supabase'
import { TicketWithTag } from '@/models/ticket'
import { groupBy } from '@/utils/array'
import auth from '@/utils/auth'

const UNTAGGED = 'No tag'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const tickets = await unwrapAll<TicketWithTag>((from, to) =>
      supabase
        .from('tickets')
        .select('*, tag:tags(*), goal:goals(id, description, isAchievement)')
        .eq('userId', userId)
        .eq('done', false)
        .neq('type', 'event')
        .order('id')
        .range(from, to)
    )

    const ticketByTags = groupBy(
      tickets,
      p => p.tag?.description ?? UNTAGGED
    ).sort((a, b) => {
      const first = a.data[0].tag
      const second = b.data[0].tag
      if (!first) return 1
      if (!second) return -1
      return first.order - second.order
    })

    return res.status(200).json(ticketByTags)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
