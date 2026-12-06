'use client'

import { CSSProperties, useCallback } from 'react'

import Skeleton from '@/components/Skeleton'
import * as Ticket from '@/components/Ticket'
import { useSortByTime, useTickets } from '@/hooks/tickets'
import type { Density, Period } from '@/hooks/viewPreferences'
import { TicketWithTag } from '@/models/ticket'
import { formatDay } from '@/utils/date'
import { PeriodRange } from '@/utils/period'
import {
  format,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  startOfToday
} from 'date-fns'

import EventsPill from '../EventsPill'
import EventsStrip from '../EventsStrip'
import MonthOverflow from '../MonthOverflow'

type DashboardTicketsProps = {
  period: Period
  range: PeriodRange
  density: Density
  showCompleted: boolean
}

const MONTH_LIMIT: Record<Density, number> = { compact: 3, comfortable: 1 }
const MONTH_CELL_HEIGHT: Record<Density, string> = {
  compact: 'h-48',
  comfortable: 'h-56'
}

export default function DashboardTickets({
  period,
  range,
  density,
  showCompleted
}: DashboardTicketsProps) {
  const { data: tickets = [], isLoading } = useTickets(
    range.initialDate,
    range.finalDate
  )
  const sortByTime = useSortByTime()
  const onReorder = useCallback(
    (date: Date) => sortByTime.mutate(date),
    [sortByTime]
  )

  const today = startOfToday()
  const compact = density === 'compact'
  const isHidden = (day: Date) => !showCompleted && isBefore(day, today)

  const onDay = (ticket: TicketWithTag, day: Date) =>
    isSameDay(new Date(ticket.date ?? ''), day)

  const ticketsOn = (day: Date) =>
    tickets
      .filter(
        ticket =>
          ticket.type !== 'event' &&
          onDay(ticket, day) &&
          (showCompleted || !ticket.done)
      )
      .sort((a, b) => a.order - b.order)

  const eventsOn = (day: Date) =>
    tickets
      .filter(
        ticket =>
          ticket.type === 'event' &&
          onDay(ticket, day) &&
          (showCompleted || !ticket.done)
      )
      .sort((a, b) => (a.date! > b.date! ? 1 : -1))

  const skeleton = (count: number) => (
    <Skeleton type={compact ? 'row' : 'ticket'} count={count} />
  )

  if (period === 'month') {
    const days = range.days.filter(
      (_, index) =>
        !range.days
          .slice(index - (index % 7), index - (index % 7) + 7)
          .every(isHidden)
    )
    const limit = MONTH_LIMIT[density]

    return (
      <div className="h-ticket-list grid w-full auto-rows-min grid-cols-1 gap-1.5 overflow-y-auto md:grid-cols-3 xl:grid-cols-7">
        {days.map(day => {
          if (isHidden(day)) {
            return <div key={day.toISOString()} className="hidden xl:block" />
          }

          const inMonth = range.month && isSameMonth(day, range.month)
          const dayTickets = ticketsOn(day)
          const visible = dayTickets.slice(0, limit)
          const hidden = dayTickets.length - visible.length

          const tone = isToday(day)
            ? ''
            : inMonth
              ? `!border-neutral-800 bg-neutral-900/70 ${isBefore(day, today) ? '!opacity-60' : ''}`
              : '!opacity-35 saturate-0'

          return (
            <Ticket.TicketsWrapper
              key={day.toISOString()}
              title={format(
                day,
                isSameDay(day, range.month!) ? 'EEE dd MMM' : 'EEE dd'
              )}
              defaultValues={{ date: day }}
              emphasis={isToday(day) ? 'today' : undefined}
              isLoading={isLoading}
              onReorder={() => onReorder(day)}
              compact
              count={dayTickets.length}
              headerExtra={<EventsPill day={day} events={eventsOn(day)} />}
              className={`${MONTH_CELL_HEIGHT[density]} min-w-0 !overflow-hidden !p-1.5 ${tone}`}
            >
              {isLoading ? (
                skeleton(1)
              ) : (
                <>
                  <Ticket.TicketList tickets={visible} density={density} />
                  {hidden > 0 && (
                    <MonthOverflow
                      day={day}
                      tickets={dayTickets}
                      hidden={hidden}
                      density={density}
                    />
                  )}
                </>
              )}
            </Ticket.TicketsWrapper>
          )
        })}
      </div>
    )
  }

  const days = range.days.filter(day => !isHidden(day))
  const isDay = period === 'day'

  const columns = isDay
    ? 'mx-auto grid w-full max-w-3xl'
    : 'grid w-full grid-cols-1 gap-2 md:grid-cols-2 xl:[grid-template-columns:repeat(var(--days),minmax(0,1fr))]'
  const column = isDay
    ? 'h-full w-full overflow-y-auto'
    : 'max-h-[60vh] min-w-0 overflow-y-auto xl:h-full xl:max-h-none'

  return (
    <div
      className={`flex flex-col gap-2 ${
        isDay ? 'h-ticket-list' : 'xl:h-[calc(100vh-243px)]'
      }`}
    >
      <EventsStrip
        days={days}
        eventsOn={eventsOn}
        gridClassName={columns}
        labeled={!isDay}
      />

      <div
        className={`${columns} min-h-0 flex-1 ${
          isDay ? '' : 'overflow-y-auto xl:overflow-hidden'
        }`}
        style={{ '--days': days.length } as CSSProperties}
      >
        {days.map(day => (
          <Ticket.TicketsWrapper
            key={day.toISOString()}
            title={formatDay(day)}
            defaultValues={{ date: day }}
            emphasis={isToday(day) ? 'today' : 'muted'}
            isLoading={isLoading}
            onReorder={() => onReorder(day)}
            compact={compact}
            className={column}
          >
            {isLoading ? (
              skeleton(4)
            ) : (
              <Ticket.TicketList tickets={ticketsOn(day)} density={density} />
            )}
          </Ticket.TicketsWrapper>
        ))}
      </div>
    </div>
  )
}
