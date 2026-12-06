'use client'

import { useState } from 'react'
import { Controller, useFormContext, useWatch } from 'react-hook-form'

import * as Form from '@/components/Form'
import TagSelect from '@/components/TagSelect'
import { TicketType } from '@/models/ticket'

const TYPES: { value: TicketType; label: string; active: string }[] = [
  { value: 'task', label: 'Task', active: 'bg-sky-400/15 text-sky-200' },
  {
    value: 'event',
    label: 'Event',
    active: 'bg-violet-500/20 text-violet-200'
  },
  { value: 'goal', label: 'Goal', active: 'bg-amber-400/15 text-amber-200' }
]

const DURATIONS = [15, 30, 60, 90, 120]

export function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (!h) return `${m}m`
  return m ? `${h}h ${m}m` : `${h}h`
}

export function TicketTypeTabs() {
  const { control, setValue, getValues } = useFormContext()

  return (
    <Controller
      name="type"
      control={control}
      render={({ field }) => (
        <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl border border-neutral-700 bg-neutral-900 p-1">
          {TYPES.map(type => (
            <button
              key={type.value}
              type="button"
              onClick={() => {
                field.onChange(type.value)
                if (type.value === 'event' && !getValues('durationMinutes')) {
                  setValue('durationMinutes', 60)
                }
              }}
              className={`h-9 rounded-lg text-sm font-semibold transition-colors ${
                field.value === type.value
                  ? type.active
                  : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      )}
    />
  )
}

function DurationPicker() {
  const { control } = useFormContext()
  const [custom, setCustom] = useState(false)

  return (
    <Controller
      name="durationMinutes"
      control={control}
      render={({ field }) => {
        const value = Number(field.value) || 0
        const isCustom = custom || (value > 0 && !DURATIONS.includes(value))
        const chip = (active: boolean) =>
          `h-9 rounded-lg border px-3 text-sm transition-colors ${
            active
              ? 'border-violet-400/60 bg-violet-500/20 text-violet-100'
              : 'border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-neutral-500'
          }`

        return (
          <div className="mt-2 flex flex-col gap-2">
            <span className="text-xs text-neutral-400">Duration</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {DURATIONS.map(minutes => (
                <button
                  key={minutes}
                  type="button"
                  className={chip(!isCustom && value === minutes)}
                  onClick={() => {
                    setCustom(false)
                    field.onChange(minutes)
                  }}
                >
                  {formatDuration(minutes)}
                </button>
              ))}
              <button
                type="button"
                className={chip(isCustom)}
                onClick={() => setCustom(true)}
              >
                Custom
              </button>
              {isCustom && (
                <label className="flex items-center gap-2 text-sm text-neutral-400">
                  <input
                    type="number"
                    min={1}
                    required
                    value={value || ''}
                    onChange={event =>
                      field.onChange(Number(event.target.value))
                    }
                    className="h-9 w-24 rounded-lg border border-neutral-700 bg-black px-3 text-neutral-50 outline-none focus:border-violet-400/60"
                  />
                  min
                </label>
              )}
            </div>
          </div>
        )
      }}
    />
  )
}

export default function TicketTypeFields() {
  const type = useWatch({ name: 'type' }) as TicketType

  if (type === 'goal') {
    return (
      <div className="mt-2 flex flex-col gap-2">
        <TagSelect />
        <span className="rounded-lg border border-dashed border-amber-800 bg-amber-400/5 px-3 py-2 text-xs text-amber-200">
          No date — stays open until done. Shown in Goals.
        </span>
      </div>
    )
  }

  return (
    <>
      <div className="mt-2 xl:flex">
        <div className="mb-2 xl:mr-2">
          <Form.Input
            name="date"
            type="datetime-local"
            required={type === 'event'}
          />
        </div>

        <TagSelect />
      </div>

      {type === 'event' && <DurationPicker />}
    </>
  )
}
