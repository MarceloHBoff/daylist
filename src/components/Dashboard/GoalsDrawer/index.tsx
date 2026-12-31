'use client'

import Link from 'next/link'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { GoalTabs } from '@/components/Goals'
import { CloseIcon, GoalIcon } from '@/components/Icons'
import { useGoals } from '@/hooks/goals'

export default function GoalsDrawer() {
  const [open, setOpen] = useState(false)
  const { data: goals = [] } = useGoals()
  const pending = goals.filter(goal => !goal.done).length

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-10 items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-3 text-xs font-medium text-neutral-300 shadow-sm transition-all hover:border-purple-400/50 hover:text-neutral-100"
      >
        <span className="text-purple-300">
          <GoalIcon />
        </span>
        Goals
        {pending > 0 && (
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-purple-400/15 px-1 text-[11px] text-purple-200">
            {pending}
          </span>
        )}
      </button>

      {open &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-[1px]"
              onClick={() => setOpen(false)}
            />
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Goals"
              className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col gap-4 overflow-y-auto border-l border-neutral-800 bg-black p-5 shadow-2xl shadow-black"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-neutral-100">Goals</h2>
                <div className="flex items-center gap-3">
                  <Link
                    href="/goals"
                    className="text-xs font-medium text-sky-300 hover:text-sky-200"
                  >
                    Open Goals page →
                  </Link>
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={() => setOpen(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-900 hover:text-neutral-100"
                  >
                    <CloseIcon size={18} />
                  </button>
                </div>
              </div>

              <GoalTabs showDone={false} density="compact" />
            </aside>
          </>,
          document.body
        )}
    </>
  )
}
