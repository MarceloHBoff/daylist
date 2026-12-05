'use client'

import Image from 'next/image'

import { useState } from 'react'

import TicketForm from '@/components/Ticket/TicketForm'
import { useLoading } from '@/hooks/loading'
import { useDeleteTicket, useReplicateTicket } from '@/hooks/tickets'
import { TicketWithTag } from '@/models/ticket'
import { zonedParts } from '@/utils/timezone'

type TicketContextMenuProps = {
  ticket: TicketWithTag
}

const options = [
  {
    label: 'Duplicate',
    icon: '/duplicate.svg'
  },
  {
    label: 'Replicate',
    icon: '/calendar.svg'
  },
  {
    label: 'Delete',
    icon: '/delete.svg'
  }
]

function isMonday(date: Date | string | null) {
  if (!date) return false
  const { y, m, d } = zonedParts(new Date(date))
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 1
}

export default function TicketContextMenu({ ticket }: TicketContextMenuProps) {
  const [open, setOpen] = useState(false)
  const [showDuplicate, setShowDuplicate] = useState(false)
  const deleteTicket = useDeleteTicket()
  const replicateTicket = useReplicateTicket()
  const { loader } = useLoading()

  const visibleOptions = options.filter(
    item => item.label !== 'Replicate' || isMonday(ticket.date)
  )

  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  const onClickMenu = async (label: string) => {
    switch (label) {
      case 'Duplicate':
        handleClose()
        setShowDuplicate(true)
        return
      case 'Replicate':
        handleClose()
        loader(() =>
          replicateTicket.mutateAsync(ticket.id).catch(() => {})
        )
        return
      case 'Delete':
        deleteTicket.mutate(ticket.id)
        break
      default:
        break
    }
    handleClose()
  }

  return (
    <div
      className="relative"
      onContextMenu={e => {
        e.preventDefault()
        handleOpen()
      }}
    >
      <div
        className="hidden cursor-pointer group-hover:block"
        onClick={handleOpen}
      >
        <Image src="/more.svg" alt="More" width={24} height={24} />
      </div>

      {open && (
        <div className="">
          <ul
            className="absolute z-50 min-w-44 rounded-lg border border-neutral-800 bg-neutral-950 py-2 shadow-2xl shadow-black/60"
            style={{ top: 20, right: 20 }}
          >
            {visibleOptions.map(item => (
              <li
                key={item.label}
                className="flex cursor-pointer items-center px-4 py-2 text-neutral-100 transition-colors hover:bg-neutral-900"
                onClick={() => onClickMenu(item.label)}
              >
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={20}
                  height={20}
                  className="opacity-75"
                />

                <span className="ml-4">{item.label}</span>
              </li>
            ))}
          </ul>

          <div className="fixed inset-0 z-40" onClick={handleClose} />
        </div>
      )}

      <TicketForm
        open={showDuplicate}
        onClose={() => setShowDuplicate(false)}
        defaultValues={{
          description: ticket.description,
          date: ticket.date,
          tagId: ticket.tagId
        }}
      />
    </div>
  )
}
