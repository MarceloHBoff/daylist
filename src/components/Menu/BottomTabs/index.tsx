'use client'

import Link from 'next/link'

import { menuItems, useActiveMenu } from '../items'

const EASE = 'ease-[cubic-bezier(0.2,0.8,0.2,1)]'

export default function BottomTabs() {
  const active = useActiveMenu()

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-neutral-800 bg-neutral-950/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      {menuItems.map(item => {
        const isActive = item === active
        return (
          <Link
            key={item.path}
            href={item.path}
            aria-current={isActive ? 'page' : undefined}
            className={`flex h-16 flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors duration-300 ${
              isActive
                ? 'text-sky-200'
                : 'text-neutral-400 hover:text-neutral-100'
            }`}
          >
            <span className="relative flex h-7 w-14 items-center justify-center">
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-full bg-sky-400/20 transition-all duration-300 motion-reduce:transition-none ${EASE} ${
                  isActive ? 'scale-x-100 opacity-100' : 'scale-x-50 opacity-0'
                }`}
              />
              <span className="relative">{item.icon(20)}</span>
            </span>
            {item.shortLabel}
          </Link>
        )
      })}
    </nav>
  )
}
