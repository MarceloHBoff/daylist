'use client'

import { useState } from 'react'

import { ChevronDownIcon, PlusIcon } from '@/components/Icons'
import { PageAction } from '@/components/PageHeader'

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
      <PageAction
        className="relative z-50"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <PlusIcon />
        New tickets
        <ChevronDownIcon className="opacity-80" />
      </PageAction>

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
