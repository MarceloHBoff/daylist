'use client'

import * as Form from '@/components/Form'
import ModalContent from '@/components/Modal/ModalContent'
import {
  useInsertAchievement,
  useUpdateAchievement
} from '@/hooks/achievements'
import { Achievement } from '@/models/achievement'

type AchievementFormProps = {
  achievement?: Achievement
  onClose: () => void
}

export default function AchievementForm({
  achievement,
  onClose
}: AchievementFormProps) {
  const insert = useInsertAchievement()
  const update = useUpdateAchievement()

  const onSubmit = (data: { description: string }) => {
    onClose()
    const description = data.description?.trim()
    if (!description) return
    if (achievement) {
      update.mutate({ id: achievement.id, description })
    } else {
      insert.mutate(description)
    }
  }

  return (
    <ModalContent
      title={achievement ? 'Edit achievement' : 'New achievement'}
      onClose={onClose}
    >
      <Form.Form
        onSubmit={onSubmit}
        defaultData={{ description: achievement?.description ?? '' }}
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
