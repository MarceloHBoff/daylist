import type { NextApiRequest, NextApiResponse } from 'next'

import { createMcpServer } from '@/utils/mcp'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'
import { createHash, timingSafeEqual } from 'node:crypto'

function digest(value: string) {
  return createHash('sha256').update(value).digest()
}

function authorize(req: NextApiRequest) {
  const key = process.env.MCP_API_KEY
  const userId = process.env.MCP_USER_ID
  if (!key || !userId) return null

  const header = req.headers.authorization ?? ''
  const token = header.startsWith('Bearer ')
    ? header.slice(7)
    : String(req.query.key ?? '')
  return timingSafeEqual(digest(token), digest(key)) ? userId : null
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const userId = authorize(req)
  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const server = createMcpServer(userId)
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true
  })
  res.on('close', () => {
    transport.close()
    server.close()
  })

  await server.connect(transport)
  await transport.handleRequest(req, res, req.body)
}
