'use client'

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import ConfirmDialog from '@/components/ConfirmDialog'
import { EditIcon, MoreIcon, TrashIcon } from '@/components/Icons'

export type Action = {
  label: string
  icon: ReactNode
  onClick: () => void
}

type ActionsMenuProps = {
  itemName: string
  onEdit?: () => void
  onDelete?: () => void
  deleteMessage?: string
  actions?: Action[]
  className?: string
}

const MENU_WIDTH = 216
const ITEM_HEIGHT = 36
const MENU_CHROME = 10
const SEPARATOR_HEIGHT = 9
const MARGIN = 8

function menuPosition(
  anchor: DOMRect,
  itemCount: number,
  hasSeparator: boolean
) {
  const height =
    itemCount * ITEM_HEIGHT +
    MENU_CHROME +
    (hasSeparator ? SEPARATOR_HEIGHT : 0)
  const left = Math.max(
    MARGIN,
    Math.min(anchor.right - MENU_WIDTH, window.innerWidth - MENU_WIDTH - MARGIN)
  )
  const below = anchor.bottom + 4
  const top =
    below + height > window.innerHeight - MARGIN
      ? Math.max(MARGIN, anchor.top - 4 - height)
      : below
  return { left, top, width: MENU_WIDTH }
}

export default function ActionsMenu({
  itemName,
  onEdit,
  onDelete,
  deleteMessage,
  actions = [],
  className = ''
}: ActionsMenuProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [anchor, setAnchor] = useState<DOMRect | null>(null)
  const [confirming, setConfirming] = useState(false)
  const close = useCallback(() => setAnchor(null), [])

  useEffect(() => {
    if (!anchor) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', close)
    window.addEventListener('scroll', close, true)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', close)
      window.removeEventListener('scroll', close, true)
    }
  }, [anchor, close])

  const items: Action[] = [
    ...(onEdit ? [{ label: 'Edit', icon: <EditIcon />, onClick: onEdit }] : []),
    ...actions
  ]

  const run = (action: () => void) => () => {
    close()
    action()
  }

  const itemClass =
    'flex h-9 w-full items-center gap-3 rounded-lg px-3 text-left text-[13px] transition-colors'

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${itemName} actions`}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        title="Actions"
        onClick={event => {
          event.stopPropagation()
          if (buttonRef.current) {
            setAnchor(buttonRef.current.getBoundingClientRect())
          }
        }}
        className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg transition-all hover:bg-neutral-800 hover:text-neutral-100 focus-visible:opacity-100 ${
          anchor
            ? 'bg-neutral-800 text-neutral-100'
            : 'text-neutral-400 md:opacity-0 md:group-hover:opacity-100'
        } ${className}`}
      >
        <MoreIcon size={18} />
      </button>

      {anchor &&
        createPortal(
          <div onClick={event => event.stopPropagation()}>
            <div className="fixed inset-0 z-[70]" onClick={close} />
            <ul
              role="menu"
              className="fixed z-[71] rounded-xl border border-neutral-800 bg-neutral-950 p-1 shadow-2xl shadow-black/60"
              style={menuPosition(
                anchor,
                items.length + (onDelete ? 1 : 0),
                Boolean(onDelete) && items.length > 0
              )}
            >
              {items.map(item => (
                <li key={item.label} role="none">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={run(item.onClick)}
                    className={`${itemClass} text-neutral-200 hover:bg-neutral-900`}
                  >
                    <span className="text-neutral-400">{item.icon}</span>
                    {item.label}
                  </button>
                </li>
              ))}
              {onDelete && (
                <li
                  role="none"
                  className={
                    items.length > 0
                      ? 'mt-1 border-t border-neutral-800 pt-1'
                      : ''
                  }
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={run(() => setConfirming(true))}
                    className={`${itemClass} text-red-300 hover:bg-red-500/10`}
                  >
                    <TrashIcon />
                    Delete
                  </button>
                </li>
              )}
            </ul>
          </div>,
          document.body
        )}

      {confirming && onDelete && (
        <ConfirmDialog
          title={`Delete ${itemName}?`}
          message={
            deleteMessage ??
            `This ${itemName} will be permanently deleted. This action cannot be undone.`
          }
          confirmLabel="Delete"
          onConfirm={() => {
            setConfirming(false)
            onDelete()
          }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </>
  )
}
