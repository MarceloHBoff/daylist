'use client'

import * as Form from '@/components/Form'
import ModalContent from '@/components/Modal/ModalContent'
import { useUpdateAchievement } from '@/hooks/achievements'
import { Achievement } from '@/models/achievement'

type AchievementFormProps = {
  achievement: Achievement
  onClose: () => void
}

export default function AchievementForm({
  achievement,
  onClose
}: AchievementFormProps) {
  const update = useUpdateAchievement()

  const onSubmit = (data: { description: string }) => {
    onClose()
    if (!data.description.trim()) return
    update.mutate({ id: achievement.id, description: data.description })
  }

  return (
    <ModalContent title="Edit achievement" onClose={onClose}>
      <Form.Form
        onSubmit={onSubmit}
        defaultData={{ description: achievement.description }}
      >
        <Form.Input name="description" />
        <Form.Submit />
      </Form.Form>
    </ModalContent>
  )
}
