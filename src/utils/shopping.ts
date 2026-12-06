import RequestError from '@/error/requestError'
import { ShoppingLink } from '@/models/shopping'

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function parseImageUrl(value: unknown) {
  if (value === undefined || value === null || value === '') return null
  if (!isHttpUrl(value)) throw new RequestError('Invalid image URL', 400)
  return value
}

function parsePrice(value: unknown, message: string) {
  if (value === null || value === undefined || value === '') return null
  const price = Number(value)
  if (!Number.isFinite(price) || price < 0) {
    throw new RequestError(message, 400)
  }
  return price
}

export function parseTargetPrice(value: unknown) {
  return parsePrice(value, 'Invalid target price')
}

export function parseLinks(value: unknown): ShoppingLink[] {
  if (value === undefined || value === null) return []
  if (!Array.isArray(value)) throw new RequestError('Invalid links', 400)

  return value.map(link => {
    if (!link || !isHttpUrl(link.url)) {
      throw new RequestError('Invalid link URL', 400)
    }
    return {
      url: link.url,
      price: parsePrice(link.price, 'Invalid link price')
    }
  })
}
