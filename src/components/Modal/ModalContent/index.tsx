'use client'

import { ReactNode, useEffect } from 'react'
import { createPortal } from 'react-dom'

import { CloseIcon } from '@/components/Icons'

type ModalContentProps = {
  title: string
  onClose: () => void
  children: ReactNode
  size?: 'md' | 'sm'
}

export default function ModalContent({
  title,
  children,
  onClose,
  size = 'md'
}: ModalContentProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={event => {
        event.stopPropagation()

        if (event.target === event.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className={`m-2 max-h-[calc(100dvh-1rem)] w-full overflow-y-auto rounded-xl border border-neutral-800 bg-neutral-950 p-6 text-neutral-50 shadow-2xl shadow-black/60 ${
          size === 'sm' ? 'md:max-w-md' : 'md:w-1/2'
        }`}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <h3 id="modal-title" className="text-xl font-semibold">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-900 hover:text-neutral-100"
          >
            <CloseIcon size={18} />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>,
    document.body
  )
}
