import type { NextApiRequest } from 'next'
import { getToken } from 'next-auth/jwt'

import { supabase, unwrap } from '@/lib/supabase'
import { Ticket } from '@/models/ticket'

import { TIME_ZONE } from './timezone'

export const CALENDAR_SCOPE = 'https://www.googleapis.com/auth/calendar.events'

const EVENTS_URL =
  'https://www.googleapis.com/calendar/v3/calendars/primary/events'

export async function getCalendarToken(req: NextApiRequest) {
  const token = await getToken({ req, secret: process.env.AUTH_SECRET })
  if (!token?.refreshToken || !token.scope?.includes(CALENDAR_SCOPE)) {
    return null
  }

  if (
    token.accessToken &&
    token.expiresAt &&
    token.expiresAt * 1000 > Date.now() + 60_000
  ) {
    return token.accessToken
  }

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID ?? '',
      client_secret: process.env.GOOGLE_CLIENT_SECRET ?? '',
      grant_type: 'refresh_token',
      refresh_token: token.refreshToken
    })
  })
  if (!response.ok) return null

  const data = (await response.json()) as { access_token?: string }
  return data.access_token ?? null
}

function eventBody(ticket: Ticket) {
  const start = new Date(ticket.date!)
  const end = new Date(
    start.getTime() + (ticket.durationMinutes ?? 60) * 60_000
  )
  return {
    summary: ticket.description,
    start: { dateTime: start.toISOString(), timeZone: TIME_ZONE },
    end: { dateTime: end.toISOString(), timeZone: TIME_ZONE },
    extendedProperties: { private: { daylistId: ticket.id } }
  }
}

async function calendarRequest(
  accessToken: string,
  path: string,
  method: string,
  body?: unknown
) {
  return fetch(`${EVENTS_URL}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined
  })
}

async function upsertEvent(accessToken: string, ticket: Ticket) {
  if (ticket.googleEventId) {
    const response = await calendarRequest(
      accessToken,
      `/${ticket.googleEventId}`,
      'PATCH',
      eventBody(ticket)
    )
    if (response.ok) return ticket.googleEventId
    if (response.status !== 404 && response.status !== 410) {
      throw new Error(`Google Calendar ${response.status}`)
    }
  }

  const response = await calendarRequest(
    accessToken,
    '',
    'POST',
    eventBody(ticket)
  )
  if (!response.ok) throw new Error(`Google Calendar ${response.status}`)
  const event = (await response.json()) as { id: string }
  return event.id
}

async function deleteEvent(accessToken: string, eventId: string) {
  const response = await calendarRequest(accessToken, `/${eventId}`, 'DELETE')
  if (!response.ok && response.status !== 404 && response.status !== 410) {
    throw new Error(`Google Calendar ${response.status}`)
  }
}

async function saveEventId(ticket: Ticket, googleEventId: string | null) {
  if (ticket.googleEventId === googleEventId) return
  unwrap(
    await supabase
      .from('tickets')
      .update({ googleEventId })
      .eq('id', ticket.id)
      .eq('userId', ticket.userId)
  )
  ticket.googleEventId = googleEventId
}

export async function syncTicketToCalendar(
  accessToken: string | null,
  ticket: Ticket
) {
  if (!accessToken) return ticket
  try {
    if (ticket.type === 'event' && ticket.date) {
      await saveEventId(ticket, await upsertEvent(accessToken, ticket))
    } else if (ticket.googleEventId) {
      await deleteEvent(accessToken, ticket.googleEventId)
      await saveEventId(ticket, null)
    }
  } catch (error) {
    console.error('Google Calendar sync failed', error)
  }
  return ticket
}

export async function removeCalendarEvents(
  accessToken: string | null,
  eventIds: (string | null)[]
) {
  if (!accessToken) return
  for (const eventId of eventIds) {
    if (!eventId) continue
    try {
      await deleteEvent(accessToken, eventId)
    } catch (error) {
      console.error('Google Calendar delete failed', error)
    }
  }
}
