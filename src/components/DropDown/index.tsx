'use client'

import { useState } from 'react'

import { ChevronDownIcon } from '@/components/Icons'

import DateForm from './DateForm'

const options = [
  'Every Day',
  'Every Business Day',
  'Day on Month',
  'Day on Week'
]

export default function DropDown() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        className="relative z-50 flex h-10 items-center gap-2 rounded-xl bg-sky-500 px-4 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(56,189,248,0.4),0_4px_16px_-4px_rgba(56,189,248,0.45)] transition-all hover:bg-sky-400 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.6),0_6px_20px_-4px_rgba(56,189,248,0.6)]"
        type="button"
        onClick={() => setIsOpen(true)}
      >
        + Create tickets
        <ChevronDownIcon className="opacity-80" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 h-screen w-screen"
            onClick={() => setIsOpen(false)}
          />

          <ul className="absolute z-50 mt-2 w-56 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 shadow-2xl shadow-black/60">
            {options.map((p, index) => (
              <DateForm
                key={p}
                type={index}
                opener={
                  <li className="cursor-pointer p-4 text-neutral-100 transition-colors hover:bg-neutral-900">
                    {p}
                  </li>
                }
              />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
