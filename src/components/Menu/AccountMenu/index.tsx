'use client'

import { signOut, useSession } from 'next-auth/react'
import Image from 'next/image'

import { useEffect, useState } from 'react'

import { SignOutIcon } from '@/components/Icons'

function initials(name?: string | null) {
  if (!name) return '?'
  const parts = name.trim().split(/\s+/)
  return (
    parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')
  ).toUpperCase()
}

export default function AccountMenu() {
  const { data } = useSession()
  const [open, setOpen] = useState(false)
  const user = data?.user

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Account menu"
        aria-expanded={open}
        title={user?.name ?? undefined}
        className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-neutral-700 bg-sky-500/15 text-xs font-bold text-sky-200 transition-colors hover:border-neutral-500"
      >
        {user?.image ? (
          <Image
            src={user.image}
            alt=""
            width={40}
            height={40}
            className="h-full w-full object-cover"
          />
        ) : (
          initials(user?.name)
        )}
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-[60]"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-12 z-[61] flex w-64 flex-col rounded-2xl border border-neutral-700 bg-neutral-950 p-1.5 shadow-2xl shadow-black/70">
            {user && (
              <div className="mb-1 flex flex-col gap-0.5 border-b border-neutral-800 px-3 py-2.5">
                <strong className="truncate text-sm text-neutral-100">
                  {user.name}
                </strong>
                <span className="truncate text-xs text-neutral-400">
                  {user.email}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="flex h-10 items-center gap-2.5 rounded-xl px-3 text-left text-[13px] text-red-300 transition-colors hover:bg-red-500/10"
            >
              <SignOutIcon />
              Sign out
            </button>
          </div>
        </>
      )}
    </div>
  )
}
