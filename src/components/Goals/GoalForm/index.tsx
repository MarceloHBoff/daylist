'use client'

import * as Form from '@/components/Form'
import ModalContent from '@/components/Modal/ModalContent'
import { useInsertGoal, useUpdateGoal } from '@/hooks/goals'
import { Goal } from '@/models/goal'

type GoalFormProps = {
  goal?: Goal
  onClose: () => void
}

export default function GoalForm({ goal, onClose }: GoalFormProps) {
  const insert = useInsertGoal()
  const update = useUpdateGoal()

  const onSubmit = (data: { description: string }) => {
    onClose()
    const description = data.description?.trim()
    if (!description) return
    if (goal) {
      update.mutate({ id: goal.id, description })
    } else {
      insert.mutate(description)
    }
  }

  return (
    <ModalContent title={goal ? 'Edit goal' : 'New goal'} onClose={onClose}>
      <Form.Form
        onSubmit={onSubmit}
        defaultData={{ description: goal?.description ?? '' }}
      >
        <Form.Input
          name="description"
          placeholder="What do you want to achieve?"
        />
        <Form.Submit />
      </Form.Form>
    </ModalContent>
  )
}
