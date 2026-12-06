'use client'

import { ReactNode, useState } from 'react'

import * as Form from '@/components/Form'
import ModalContent from '@/components/Modal/ModalContent'
import { useInsertTicket, useUpdateTicket } from '@/hooks/tickets'
import { Ticket } from '@/models/ticket'
import { format } from 'date-fns'

import TicketTypeFields, { TicketTypeTabs } from './TicketTypeFields'

type TicketFormProps = {
  opener?: ReactNode
  defaultValues?: any
  open?: boolean
  onClose?: () => void
}

export default function TicketForm({
  opener,
  defaultValues,
  open,
  onClose
}: TicketFormProps) {
  const [showModal, setShowModal] = useState(false)
  const insertTicket = useInsertTicket()
  const updateTicket = useUpdateTicket()

  const isControlled = open !== undefined
  const isOpen = isControlled ? open : showModal

  const handleClose = () => {
    if (isControlled) {
      onClose?.()
    } else {
      setShowModal(false)
    }
  }

  const onSubmit = async (data: Ticket) => {
    handleClose()
    if (data.type !== 'event') data.durationMinutes = null
    if (data.id) {
      updateTicket.mutate(data)
    } else {
      insertTicket.mutate(data)
    }
  }

  return (
    <>
      {opener && (
        <div onClick={() => !isControlled && setShowModal(true)}>{opener}</div>
      )}

      {isOpen && (
        <ModalContent
          title={defaultValues?.id ? 'Edit Ticket' : 'New Ticket'}
          onClose={handleClose}
        >
          <Form.Form
            onSubmit={onSubmit}
            defaultData={{
              ...defaultValues,
              type: defaultValues?.type ?? 'task',
              goalId: defaultValues?.goalId ?? '',
              date: defaultValues?.date
                ? format(defaultValues.date, "yyyy-MM-dd'T'HH:mm:ss")
                : null
            }}
          >
            <TicketTypeTabs />

            <Form.Input
              name="description"
              placeholder="Type your ticket description..."
            />

            <TicketTypeFields />

            <Form.Submit />
          </Form.Form>
        </ModalContent>
      )}
    </>
  )
}
