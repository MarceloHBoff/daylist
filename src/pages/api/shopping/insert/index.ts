import type { NextApiRequest, NextApiResponse } from 'next'

import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { ShoppingItem } from '@/models/shopping'
import auth from '@/utils/auth'
import { parseImageUrl, parseLinks, parseTargetPrice } from '@/utils/shopping'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userId = await auth(req, res)

    const data = JSON.parse(req.body) as Partial<ShoppingItem>
    if (!data.description?.trim()) {
      throw new RequestError('Description is required', 400)
    }

    const { count, error } = await supabase
      .from('shopping_items')
      .select('*', { count: 'exact', head: true })
      .eq('userId', userId)
    unwrap({ data: null, error })

    const item = unwrap(
      await supabase
        .from('shopping_items')
        .insert({
          description: data.description.trim(),
          imageUrl: parseImageUrl(data.imageUrl),
          links: parseLinks(data.links),
          targetPrice: parseTargetPrice(data.targetPrice),
          userId,
          order: (count ?? 0) + 1
        })
        .select()
        .single()
    )

    return res.status(201).json(item)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
