'use client'

import Link from 'next/link'

import { menuItems, useActiveMenu } from '../items'

const EASE = 'ease-[cubic-bezier(0.2,0.8,0.2,1)]'

export default function Dock() {
  const active = useActiveMenu()

  return (
    <nav
      aria-label="Main"
      className="flex h-12 items-center gap-1 rounded-full border border-neutral-800 bg-neutral-900/85 px-1.5 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur"
    >
      {menuItems.map(item => {
        const isActive = item === active
        return (
          <Link
            key={item.path}
            href={item.path}
            title={item.label}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            className={`group relative flex h-9 items-center whitespace-nowrap rounded-full px-[11px] text-[13px] font-semibold transition-colors duration-300 ${EASE} ${
              isActive
                ? 'text-neutral-950'
                : 'text-neutral-400 hover:text-neutral-100'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-0 rounded-full transition-all duration-300 motion-reduce:transition-none ${EASE} ${
                isActive
                  ? 'scale-100 bg-sky-400 opacity-100 shadow-[0_4px_16px_-4px_rgba(56,189,248,0.45)]'
                  : 'scale-75 bg-neutral-800 opacity-0 group-hover:scale-100 group-hover:opacity-100'
              }`}
            />
            <span className="relative">{item.icon(18)}</span>
            <span
              className={`relative grid transition-[grid-template-columns,opacity] duration-300 motion-reduce:transition-none ${EASE} ${
                isActive
                  ? 'grid-cols-[1fr] opacity-100'
                  : 'grid-cols-[0fr] opacity-0'
              }`}
            >
              <span className="min-w-0 overflow-hidden">
                <span className="block pl-2 pr-1">{item.label}</span>
              </span>
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
