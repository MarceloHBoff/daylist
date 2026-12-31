import { CalendarIcon, GoalIcon } from '@/components/Icons'
import TagBadge from '@/components/TagBadge'
import { TicketWithTag } from '@/models/ticket'
import { getDaySuffix } from '@/utils/date'
import { format } from 'date-fns'

import TicketForm from '../TicketForm'

import TicketCheck from './TicketCheck'
import TicketContextMenu from './TicketContextMenu'

type TicketProps = {
  ticket: TicketWithTag
  showDate?: boolean
}

export default function Ticket({ ticket, showDate = false }: TicketProps) {
  const ticketContent = (
    <div className={ticket.done ? '' : 'cursor-pointer'}>
      {(ticket.date || ticket.tag || ticket.goal) && (
        <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
          {ticket.date && (
            <span className="inline-flex h-5 items-center rounded-md border border-red-500/25 bg-red-500/15 px-1.5 font-mono text-[11px] font-semibold tabular-nums tracking-tight text-red-400">
              {format(new Date(ticket.date), 'HH:mm')}
            </span>
          )}

          {ticket.tag && (
            <TagBadge
              color={ticket.tag.color}
              description={ticket.tag.description}
            />
          )}

          {ticket.goal && (
            <span
              title={ticket.goal.description}
              className={`inline-flex h-5 max-w-40 items-center gap-1 rounded-md border px-1.5 text-[11px] font-medium ${ticket.goal.isAchievement ? 'border-amber-400/25 bg-amber-400/10 text-amber-200' : 'border-purple-400/25 bg-purple-400/10 text-purple-200'}`}
            >
              <GoalIcon size={11} />
              <span className="truncate">{ticket.goal.description}</span>
            </span>
          )}

          {showDate && ticket.date && (
            <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-neutral-500">
              <CalendarIcon size={12} />
              {getDaySuffix(ticket.date)}
            </span>
          )}
        </div>
      )}

      <span
        className={`block text-sm font-medium leading-snug ${
          ticket.done
            ? 'text-neutral-400 line-through decoration-neutral-600'
            : 'text-neutral-100'
        }`}
      >
        {ticket.description}
      </span>
    </div>
  )

  return (
    <>
      <div className="mr-3 flex items-start pt-0.5">
        <TicketCheck id={ticket.id} done={ticket.done} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {ticket.done ? (
          ticketContent
        ) : (
          <TicketForm defaultValues={{ ...ticket }} opener={ticketContent} />
        )}
      </div>

      {!ticket.done && (
        <div className="ml-1 flex items-start">
          <TicketContextMenu ticket={ticket} />
        </div>
      )}
    </>
  )
}
