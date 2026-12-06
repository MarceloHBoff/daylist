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
    const changes: Partial<ShoppingItem> = {}

    if (data.description !== undefined) {
      if (!data.description.trim()) {
        throw new RequestError('Description is required', 400)
      }
      changes.description = data.description.trim()
    }
    if (data.imageUrl !== undefined)
      changes.imageUrl = parseImageUrl(data.imageUrl)
    if (data.links !== undefined) changes.links = parseLinks(data.links)
    if (data.targetPrice !== undefined)
      changes.targetPrice = parseTargetPrice(data.targetPrice)
    if (data.purchased !== undefined)
      changes.purchased = Boolean(data.purchased)

    const item = unwrap(
      await supabase
        .from('shopping_items')
        .update(changes)
        .eq('id', data.id)
        .eq('userId', userId)
        .select()
        .single()
    )

    return res.status(200).json(item)
  } catch (e) {
    const { message, code } = e as RequestError
    return res.status(code ?? 500).json({ message })
  }
}
