import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { Goal } from '@/models/goal'
import auth from '@/utils/auth'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const data = JSON.parse(req.body) as Partial<Goal>
    const changes: Partial<Goal> = {}

    if (data.description !== undefined) {
      if (!data.description.trim()) {
        throw new RequestError('Description is required', 400)
      }
      changes.description = data.description.trim()
    }
    if (data.isAchievement !== undefined) {
      changes.isAchievement = data.isAchievement
    }

    const goal = unwrap(
      await supabase
        .from('goals')
        .update(changes)
        .eq('id', data.id)
        .eq('userId', userId)
        .select()
        .single()
    )

    return res.status(200).json(goal)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
