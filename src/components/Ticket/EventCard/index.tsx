import { TicketWithTag } from '@/models/ticket'
import { addMinutes, format } from 'date-fns'

import TicketCheck from '../TicketCard/TicketCheck'
import TicketContextMenu from '../TicketCard/TicketContextMenu'
import TicketForm from '../TicketForm'
import { formatDuration } from '../TicketForm/TicketTypeFields'

type EventCardProps = {
  event: TicketWithTag
  compact?: boolean
}

export function eventRange(event: TicketWithTag) {
  const start = new Date(event.date!)
  const end = addMinutes(start, event.durationMinutes ?? 0)
  return `${format(start, 'HH:mm')} – ${format(end, 'HH:mm')}`
}

export default function EventCard({ event, compact = false }: EventCardProps) {
  const range = eventRange(event)
  const duration = formatDuration(event.durationMinutes ?? 0)

  return (
    <article
      title={`${range} · ${duration} · ${event.description}`}
      className={`group relative flex min-w-0 items-start gap-2 rounded-lg border border-violet-500/35 bg-violet-500/[0.14] px-2.5 py-2 transition-colors hover:border-violet-400/60 ${
        event.done ? 'opacity-55' : ''
      }`}
    >
      <div className="pt-0.5">
        <TicketCheck id={event.id} done={event.done} />
      </div>
      <div className="min-w-0 flex-1">
        <TicketForm
          defaultValues={{ ...event }}
          opener={
            <div className="flex cursor-pointer flex-col gap-0.5">
              <span className="font-mono text-[10px] text-violet-300">
                {range}
                {!compact && ` · ${duration}`}
              </span>
              <span className="flex min-w-0 items-center gap-1.5">
                {event.tag && (
                  <span
                    className="h-1.5 w-1.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: event.tag.color }}
                  />
                )}
                <span
                  className={`truncate text-xs font-semibold ${
                    event.done
                      ? 'text-neutral-400 line-through'
                      : 'text-neutral-100'
                  }`}
                >
                  {event.description}
                </span>
              </span>
            </div>
          }
        />
      </div>
      <div className="flex-shrink-0">
        <TicketContextMenu ticket={event} />
      </div>
    </article>
  )
}
