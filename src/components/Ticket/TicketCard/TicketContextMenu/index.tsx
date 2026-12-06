'use client'

import { useState } from 'react'

import ActionsMenu, { Action } from '@/components/ActionsMenu'
import { DuplicateIcon, RepeatIcon } from '@/components/Icons'
import ModalContent from '@/components/Modal/ModalContent'
import TicketForm from '@/components/Ticket/TicketForm'
import { useLoading } from '@/hooks/loading'
import { useDeleteTicket, useReplicateTicket } from '@/hooks/tickets'
import { TicketType, TicketWithTag } from '@/models/ticket'
import { zonedParts } from '@/utils/timezone'

type TicketContextMenuProps = {
  ticket: TicketWithTag
}

const itemNames: Record<TicketType, string> = {
  task: 'ticket',
  event: 'event'
}

function isMonday(date: Date | string | null) {
  if (!date) return false
  const { y, m, d } = zonedParts(new Date(date))
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 1
}

const choiceClass =
  'rounded-lg border border-neutral-800 px-4 py-3 text-left transition-colors hover:bg-neutral-900'

export default function TicketContextMenu({ ticket }: TicketContextMenuProps) {
  const [showEdit, setShowEdit] = useState(false)
  const [showDuplicate, setShowDuplicate] = useState(false)
  const [showReplicate, setShowReplicate] = useState(false)
  const deleteTicket = useDeleteTicket()
  const replicateTicket = useReplicateTicket()
  const { loader } = useLoading()

  const handleReplicate = (scope: 'business' | 'all') => {
    setShowReplicate(false)
    loader(() =>
      replicateTicket.mutateAsync({ id: ticket.id, scope }).catch(() => {})
    )
  }

  const actions: Action[] = [
    {
      label: 'Duplicate',
      icon: <DuplicateIcon />,
      onClick: () => setShowDuplicate(true)
    },
    ...(isMonday(ticket.date)
      ? [
          {
            label: 'Replicate',
            icon: <RepeatIcon />,
            onClick: () => setShowReplicate(true)
          }
        ]
      : [])
  ]

  return (
    <>
      <ActionsMenu
        itemName={itemNames[ticket.type] ?? 'ticket'}
        onEdit={() => setShowEdit(true)}
        onDelete={() => deleteTicket.mutate(ticket.id)}
        actions={actions}
      />

      <TicketForm
        open={showEdit}
        onClose={() => setShowEdit(false)}
        defaultValues={{ ...ticket }}
      />

      <TicketForm
        open={showDuplicate}
        onClose={() => setShowDuplicate(false)}
        defaultValues={{
          description: ticket.description,
          date: ticket.date,
          tagId: ticket.tagId,
          goalId: ticket.goalId,
          type: ticket.type,
          durationMinutes: ticket.durationMinutes
        }}
      />

      {showReplicate && (
        <ModalContent
          title="Replicate ticket"
          onClose={() => setShowReplicate(false)}
        >
          <p className="mb-4 text-neutral-300">
            Which days of the week should the ticket be replicated to?
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleReplicate('business')}
              className={choiceClass}
            >
              <span className="block font-medium">Business days only</span>
              <span className="block text-sm text-neutral-500">
                Tuesday to Friday and next Monday
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleReplicate('all')}
              className={choiceClass}
            >
              <span className="block font-medium">All days</span>
              <span className="block text-sm text-neutral-500">
                Tuesday through next Monday
              </span>
            </button>
          </div>
        </ModalContent>
      )}
    </>
  )
}
