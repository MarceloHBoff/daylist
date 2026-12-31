import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { Goal } from '@/models/goal'
import auth from '@/utils/auth'
import { createGoal } from '@/utils/query'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const { description, isAchievement } = JSON.parse(req.body) as Partial<Goal>
    if (!description?.trim()) {
      throw new RequestError('Description is required', 400)
    }

    const goal = await createGoal(
      userId,
      description.trim(),
      isAchievement === true
    )

    return res.status(201).json(goal)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
