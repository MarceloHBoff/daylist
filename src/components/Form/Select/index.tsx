import { CSSProperties, useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Controller, useFormContext } from 'react-hook-form'

import { TagIcon } from '@/components/Icons'

type SelectProps = {
  options: { id: string; description: string; color?: string }[]
  name: string
}

const LIST_MAX_HEIGHT = 208
const GAP = 8

function listPosition(anchor: DOMRect): CSSProperties {
  const viewport = window.visualViewport
  const visibleTop = viewport?.offsetTop ?? 0
  const visibleBottom = visibleTop + (viewport?.height ?? window.innerHeight)
  const spaceBelow = visibleBottom - anchor.bottom - GAP * 2
  const spaceAbove = anchor.top - visibleTop - GAP * 2
  const openUp = spaceBelow < LIST_MAX_HEIGHT && spaceAbove > spaceBelow
  const maxHeight = Math.max(
    0,
    Math.min(LIST_MAX_HEIGHT, openUp ? spaceAbove : spaceBelow)
  )
  return {
    left: anchor.left,
    width: anchor.width,
    maxHeight,
    ...(openUp
      ? { top: anchor.top - GAP, transform: 'translateY(-100%)' }
      : { top: anchor.bottom + GAP })
  }
}

export default function Select({ options, name }: SelectProps) {
  const { control } = useFormContext()

  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [anchor, setAnchor] = useState<DOMRect | null>(null)
  const [text, setText] = useState('')
  const isOpen = anchor !== null

  const updateAnchor = useCallback(() => {
    if (buttonRef.current) setAnchor(buttonRef.current.getBoundingClientRect())
  }, [])
  const close = useCallback(() => setAnchor(null), [])

  useEffect(() => {
    if (!isOpen) return
    const viewport = window.visualViewport
    const onScroll = (event: Event) => {
      if (!listRef.current?.contains(event.target as Node)) updateAnchor()
    }
    window.addEventListener('resize', updateAnchor)
    window.addEventListener('scroll', onScroll, true)
    viewport?.addEventListener('resize', updateAnchor)
    viewport?.addEventListener('scroll', updateAnchor)
    return () => {
      window.removeEventListener('resize', updateAnchor)
      window.removeEventListener('scroll', onScroll, true)
      viewport?.removeEventListener('resize', updateAnchor)
      viewport?.removeEventListener('scroll', updateAnchor)
    }
  }, [isOpen, updateAnchor])

  const filteredOptions = options.filter(
    p =>
      !text ||
      p.description.toLocaleLowerCase().includes(text.toLocaleLowerCase())
  )

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selected = options.find(p => p.id === field.value)

        return (
          <div className="relative w-full">
            <button
              ref={buttonRef}
              className="flex min-h-16 w-full items-center rounded-xl border border-neutral-800 bg-black p-4 text-left text-neutral-50 outline-none transition-colors focus:border-sky-400/40 focus:shadow-[0_0_0_3px_rgba(56,189,248,0.1)]"
              type="button"
              onClick={() => !isOpen && updateAnchor()}
            >
              {isOpen ? (
                <input
                  className="h-full w-full bg-transparent text-white outline-none"
                  autoFocus
                  autoComplete="off"
                  id={name}
                  name={name}
                  value={text}
                  onChange={p => setText(p.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && filteredOptions.length > 0) {
                      close()
                      setText('')
                      field.onChange(filteredOptions[0].id)
                    }
                  }}
                />
              ) : (
                <>
                  {selected?.color && (
                    <div className="mr-2" style={{ color: selected.color }}>
                      <TagIcon />
                    </div>
                  )}

                  {field.value ? selected?.description : ''}
                </>
              )}
            </button>

            {anchor &&
              createPortal(
                <>
                  <div className="fixed inset-0 z-[110]" onClick={close} />

                  <ul
                    ref={listRef}
                    className="fixed z-[111] overflow-y-auto overflow-x-hidden rounded-xl border border-neutral-800 bg-neutral-950 shadow-2xl shadow-black/60"
                    style={listPosition(anchor)}
                  >
                    {filteredOptions.map(p => (
                      <li
                        key={p.id}
                        value={p.id}
                        className="flex cursor-pointer items-center px-4 py-3 text-neutral-100 transition-colors hover:bg-neutral-900"
                        onClick={() => {
                          close()
                          setText('')
                          field.onChange(p.id)
                        }}
                      >
                        {p.color && (
                          <div className="mr-2" style={{ color: p.color }}>
                            <TagIcon />
                          </div>
                        )}

                        {p.description}
                      </li>
                    ))}
                  </ul>
                </>,
                document.body
              )}
          </div>
        )
      }}
    />
  )
}
