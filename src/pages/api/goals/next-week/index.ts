import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import auth from '@/utils/auth'
import { getOrCreateWeekGoal } from '@/utils/query'
import { nextWeekGoalName } from '@/utils/weekGoal'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const goal = await getOrCreateWeekGoal(userId, nextWeekGoalName())

    return res.status(200).json(goal)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
