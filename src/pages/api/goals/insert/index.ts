import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import auth from '@/utils/auth'
import { createGoal } from '@/utils/query'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const { description } = JSON.parse(req.body) as { description?: string }
    if (!description?.trim()) {
      throw new RequestError('Description is required', 400)
    }

    const goal = await createGoal(userId, description.trim())

    return res.status(201).json(goal)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
