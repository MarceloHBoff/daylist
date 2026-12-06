import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import auth from '@/utils/auth'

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

    const { count, error } = await supabase
      .from('achievements')
      .select('*', { count: 'exact', head: true })
      .eq('userId', userId)
    unwrap({ data: null, error })

    const achievement = unwrap(
      await supabase
        .from('achievements')
        .insert({
          description: description.trim(),
          userId,
          order: (count ?? 0) + 1
        })
        .select()
        .single()
    )

    return res.status(201).json(achievement)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
