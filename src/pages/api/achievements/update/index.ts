import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { Achievement } from '@/models/achievement'
import auth from '@/utils/auth'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const data = JSON.parse(req.body) as Partial<Achievement>
    const changes: Partial<Achievement> = {}

    if (data.description !== undefined) {
      if (!data.description.trim()) {
        throw new RequestError('Description is required', 400)
      }
      changes.description = data.description.trim()
    }
    if (data.done !== undefined) {
      changes.done = data.done
      changes.doneAt = data.done ? new Date() : null
    }

    const achievement = unwrap(
      await supabase
        .from('achievements')
        .update(changes)
        .eq('id', data.id)
        .eq('userId', userId)
        .select()
        .single()
    )

    return res.status(200).json(achievement)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
