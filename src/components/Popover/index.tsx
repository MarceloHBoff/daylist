'use client'

import { ReactNode, useEffect } from 'react'
import { createPortal } from 'react-dom'

type PopoverProps = {
  anchor: DOMRect | null
  onClose: () => void
  children: ReactNode
  width?: number
  className?: string
}

const MARGIN = 8

export default function Popover({
  anchor,
  onClose,
  children,
  width: preferredWidth = 340,
  className = 'border-neutral-700 bg-neutral-950'
}: PopoverProps) {
  useEffect(() => {
    if (!anchor) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [anchor, onClose])

  if (!anchor) return null

  const width = Math.min(
    Math.max(anchor.width, preferredWidth),
    window.innerWidth - MARGIN * 2
  )
  const left = Math.max(
    MARGIN,
    Math.min(anchor.left, window.innerWidth - width - MARGIN)
  )
  const top = Math.min(anchor.top, window.innerHeight * 0.3)

  return createPortal(
    <>
      <div className="fixed inset-0 z-[60]" onClick={onClose} />
      <div
        className={`fixed z-[61] flex max-h-[70vh] flex-col overflow-hidden rounded-2xl border p-2 shadow-2xl shadow-black/70 ${className}`}
        style={{ left, top, width }}
      >
        {children}
      </div>
    </>,
    document.body
  )
}
