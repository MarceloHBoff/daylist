'use client'

import { signIn } from 'next-auth/react'

import { CalendarIcon } from '@/components/Icons'
import { useCalendarStatus } from '@/hooks/calendar'

export default function CalendarConnect() {
  const { data } = useCalendarStatus()

  if (!data || data.connected) {
    return null
  }

  return (
    <button
      type="button"
      title="Sync your events to Google Calendar"
      onClick={() => signIn('google', { callbackUrl: window.location.href })}
      className="flex h-10 items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/10 px-3 text-xs font-medium text-violet-200 shadow-sm transition-colors hover:border-violet-400/70 hover:bg-violet-500/20"
    >
      <CalendarIcon />
      Connect Calendar
    </button>
  )
}
