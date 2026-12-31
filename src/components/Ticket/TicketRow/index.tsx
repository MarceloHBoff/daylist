import { GoalIcon } from '@/components/Icons'
import { TicketWithTag } from '@/models/ticket'
import { getDaySuffix } from '@/utils/date'
import { format } from 'date-fns'

import TicketCheck from '../TicketCard/TicketCheck'
import TicketContextMenu from '../TicketCard/TicketContextMenu'
import TicketForm from '../TicketForm'

type TicketRowProps = {
  ticket: TicketWithTag
  showDate?: boolean
}

export default function TicketRow({
  ticket,
  showDate = false
}: TicketRowProps) {
  const time = ticket.date ? format(new Date(ticket.date), 'HH:mm') : null
  const hint = [
    showDate && ticket.date ? getDaySuffix(ticket.date) : null,
    time,
    ticket.tag?.description,
    ticket.goal?.description,
    ticket.description
  ]
    .filter(Boolean)
    .join(' · ')

  const label = (
    <p
      title={hint}
      className={`truncate text-[13px] leading-5 ${
        ticket.done
          ? 'text-neutral-500 line-through decoration-neutral-600'
          : 'cursor-pointer text-neutral-200'
      }`}
    >
      {ticket.description}
    </p>
  )

  return (
    <article
      className={`ticket-container group flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-1 transition-colors hover:bg-neutral-900 ${
        ticket.done ? 'opacity-55' : ''
      }`}
    >
      <TicketCheck id={ticket.id} done={ticket.done} />

      {time && (
        <span className="flex-shrink-0 font-mono text-[11px] tabular-nums text-red-400/90">
          {time}
        </span>
      )}

      {ticket.tag && (
        <span
          className="h-2 w-2 flex-shrink-0 rounded-full"
          style={{ backgroundColor: ticket.tag.color }}
        />
      )}

      {ticket.goal && (
        <span
          title={ticket.goal.description}
          className={`flex-shrink-0 ${ticket.goal.isAchievement ? 'text-amber-300/80' : 'text-purple-300/80'}`}
        >
          <GoalIcon size={12} />
        </span>
      )}

      <div className="min-w-0 flex-1">
        {ticket.done ? (
          label
        ) : (
          <TicketForm defaultValues={{ ...ticket }} opener={label} />
        )}
      </div>

      {showDate && ticket.date && (
        <span className="flex-shrink-0 text-[11px] text-neutral-500">
          {getDaySuffix(ticket.date)}
        </span>
      )}

      {!ticket.done && (
        <div className="flex flex-shrink-0 items-center">
          <TicketContextMenu ticket={ticket} />
        </div>
      )}
    </article>
  )
}
