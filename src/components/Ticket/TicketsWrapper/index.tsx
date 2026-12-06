import { ReactNode } from 'react'

import { SortIcon } from '@/components/Icons'
import { ComponentProps } from '@/types'

import TicketForm from '../TicketForm'

type TicketsWrapperProps = ComponentProps & {
  title: string
  defaultValues?: any
  outdated?: boolean
  emphasis?: 'today' | 'muted'
  isLoading?: boolean
  onReorder?: () => void
  compact?: boolean
  className?: string
  count?: number
  headerExtra?: ReactNode
}

const DEFAULT_SIZE =
  'h-ticket-list mx-2 w-full min-w-96 max-w-[400px] xl:overflow-y-hidden xl:hover:overflow-y-auto'

export default function TicketsWrapper({
  title,
  defaultValues,
  outdated = false,
  emphasis,
  isLoading = false,
  onReorder,
  compact = false,
  className = DEFAULT_SIZE,
  count,
  headerExtra,
  children
}: TicketsWrapperProps) {
  // @ts-ignore
  const length = count ?? children.length ?? children.props?.tickets?.length
  const isToday = emphasis === 'today'
  const isMuted = outdated || emphasis === 'muted'

  return (
    <section
      className={`scrollbar-stable overflow-x-hidden rounded-2xl border p-2 transition-all duration-200 ${className} ${
        isToday
          ? 'border-sky-400/35 bg-sky-400/[0.07] shadow-[0_0_0_1px_rgba(56,189,248,0.08),0_18px_48px_-30px_rgba(56,189,248,0.65)]'
          : 'border-transparent'
      } ${
        isMuted
          ? 'opacity-55 focus-within:opacity-100 hover:opacity-85'
          : 'opacity-100'
      }`}
    >
      <div className="flex items-center">
        <strong
          className={`ml-3 truncate text-sm font-semibold uppercase tracking-wider ${
            isToday ? 'text-sky-300' : 'text-neutral-100'
          }`}
        >
          {title}
        </strong>

        {!isLoading && (
          <>
            <span
              className={`ml-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-md px-1.5 text-[11px] font-medium ${
                isToday
                  ? 'bg-sky-400/15 text-sky-200'
                  : 'bg-neutral-900 text-neutral-500'
              }`}
            >
              {length}
            </span>

            {onReorder && (
              <button
                className="ml-3 text-neutral-100 opacity-60 transition-opacity hover:opacity-100"
                type="button"
                aria-label="Sort by time"
                title="Sort by time"
                onClick={onReorder}
              >
                <SortIcon size={14} />
              </button>
            )}
          </>
        )}

        {headerExtra}
      </div>

      {children}

      {!outdated && !isLoading && (
        <TicketForm
          defaultValues={defaultValues}
          opener={
            compact ? (
              <div className="mx-1 mt-1 flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-xs text-neutral-500 transition-colors hover:bg-sky-400/10 hover:text-sky-200">
                <span className="font-bold text-sky-400">+</span>
                Add ticket
              </div>
            ) : (
              <div className="group/add mx-2 mt-2 flex w-full cursor-pointer items-center gap-2 rounded-lg border border-dashed border-neutral-700 bg-neutral-900/40 px-3 py-2 text-neutral-300 transition-all hover:border-sky-400/60 hover:bg-sky-400/10 hover:text-sky-200 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.15)]">
                <span className="text-lg font-bold text-sky-400 transition-transform group-hover/add:scale-110">
                  +
                </span>
                <span className="text-sm font-medium">Add ticket</span>
              </div>
            )
          }
        />
      )}
    </section>
  )
}
