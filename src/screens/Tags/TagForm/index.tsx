'use client'

import { ReactNode, useState } from 'react'

import * as Form from '@/components/Form'
import ModalContent from '@/components/Modal/ModalContent'
import { useInsertTag, useUpdateTag } from '@/hooks/tags'
import { Tag } from '@/models/ticket'

type TagFormProps = {
  opener?: ReactNode
  defaultValues?: any
  onSuccess?: () => void
  open?: boolean
  onClose?: () => void
}

export default function TagForm({
  opener,
  defaultValues,
  onSuccess,
  open,
  onClose
}: TagFormProps) {
  const [showModal, setShowModal] = useState(false)
  const insertTag = useInsertTag()
  const updateTag = useUpdateTag()

  const isControlled = open !== undefined
  const isOpen = isControlled ? open : showModal

  const handleClose = () => {
    if (isControlled) {
      onClose?.()
    } else {
      setShowModal(false)
    }
  }

  const onSubmit = (data: Tag) => {
    handleClose()
    if (data.id) {
      updateTag.mutate(data, { onSuccess })
    } else {
      insertTag.mutate(data, { onSuccess })
    }
  }

  return (
    <>
      {opener && (
        <div onClick={() => !isControlled && setShowModal(true)}>{opener}</div>
      )}

      {isOpen && (
        <ModalContent
          title={defaultValues?.id ? 'Edit tag' : 'New tag'}
          onClose={handleClose}
        >
          <Form.Form
            onSubmit={onSubmit}
            defaultData={{ color: '#000000', ...defaultValues }}
          >
            <div className="flex">
              <Form.Input name="description" autoComplete="off" />

              <Form.Input
                className="ml-2 h-16 w-60 py-2"
                name="color"
                type="color"
              />
            </div>

            <Form.Submit />
          </Form.Form>
        </ModalContent>
      )}
    </>
  )
}
