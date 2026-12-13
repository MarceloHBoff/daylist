import RequestError from '@/error/requestError'
import { supabase, unwrap } from '@/lib/supabase'
import { Tag, Ticket } from '@/models/ticket'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

import { createGoal, createTicket, getOrCreateWeekGoal } from './query'

const DEFAULT_TAG = 'OTHER'

async function listTags(userId: string) {
  return unwrap<Tag[]>(
    await supabase.from('tags').select('*').eq('userId', userId).order('order')
  )
}

function findTag(tags: Tag[], name: string) {
  const wanted = name.trim().toLowerCase()
  return tags.find(tag => tag.description.trim().toLowerCase() === wanted)
}

async function resolveTag(userId: string, name?: string) {
  const tags = await listTags(userId)
  return (name && findTag(tags, name)) || findTag(tags, DEFAULT_TAG) || null
}

function result(data: unknown) {
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }]
  }
}

function failure(error: unknown) {
  const message =
    error instanceof RequestError || error instanceof Error
      ? error.message
      : String(error)
  return {
    isError: true,
    content: [{ type: 'text' as const, text: message }]
  }
}

export function createMcpServer(userId: string) {
  const server = new McpServer({ name: 'daylist', version: '1.0.0' })

  server.registerTool(
    'list_tags',
    {
      description: 'List the tags available to classify tickets.',
      inputSchema: {}
    },
    async () => {
      try {
        const tags = await listTags(userId)
        return result(tags.map(tag => tag.description))
      } catch (error) {
        return failure(error)
      }
    }
  )

  server.registerTool(
    'create_ticket',
    {
      description:
        'Create a ticket. With a date it goes to that day (São Paulo time). Without a date it goes to the goal of the current week (Mon-Fri; on weekends, the upcoming week), which is created if missing. Without a matching tag it uses OTHER.',
      inputSchema: {
        description: z.string().min(1).describe('What has to be done'),
        date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .optional()
          .describe('Day of the ticket, YYYY-MM-DD'),
        time: z
          .string()
          .regex(/^\d{2}:\d{2}$/)
          .optional()
          .describe('Time of the ticket, HH:mm, 24h. Requires date'),
        tag: z
          .string()
          .optional()
          .describe('Tag name, see list_tags. Defaults to OTHER'),
        type: z
          .enum(['task', 'event'])
          .optional()
          .describe(
            'task (default) or event. Events need date and time and are blocks of time'
          ),
        durationMinutes: z
          .number()
          .int()
          .positive()
          .optional()
          .describe('Event duration in minutes. Defaults to 60')
      }
    },
    async ({ description, date, time, tag, type, durationMinutes }) => {
      try {
        if (time && !date) {
          throw new RequestError('time requires date', 400)
        }
        if (type === 'event' && !time) {
          throw new RequestError('Events need a date and a time', 400)
        }

        const resolvedTag = await resolveTag(userId, tag)
        const goal = date ? null : await getOrCreateWeekGoal(userId)

        const ticket = await createTicket({
          description: description.trim(),
          userId,
          type: type ?? 'task',
          durationMinutes: type === 'event' ? (durationMinutes ?? 60) : null,
          date: date ? `${date}T${time ?? '00:00'}` : null,
          tagId: resolvedTag?.id ?? null,
          goalId: goal?.id ?? null
        } as unknown as Ticket)

        return result({
          ...ticket,
          tag: resolvedTag?.description ?? null,
          goal: goal?.description ?? null
        })
      } catch (error) {
        return failure(error)
      }
    }
  )

  server.registerTool(
    'create_goal',
    {
      description:
        'Create a goal, a group of tickets that is done when all of its tickets are.',
      inputSchema: {
        description: z.string().min(1).describe('Name of the goal')
      }
    },
    async ({ description }) => {
      try {
        return result(await createGoal(userId, description.trim()))
      } catch (error) {
        return failure(error)
      }
    }
  )

  return server
}
