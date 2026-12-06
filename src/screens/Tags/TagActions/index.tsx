'use client'

import { useState } from 'react'

import ActionsMenu from '@/components/ActionsMenu'
import { useDeleteTag } from '@/hooks/tags'
import { Tag } from '@/models/ticket'

import TagForm from '../TagForm'

type TagActionsProps = {
  tag: Tag
}

export default function TagActions({ tag }: TagActionsProps) {
  const deleteTag = useDeleteTag()
  const [editing, setEditing] = useState(false)

  return (
    <div className="ml-auto flex items-center">
      <ActionsMenu
        itemName="tag"
        onEdit={() => setEditing(true)}
        onDelete={() => deleteTag.mutate(tag.id)}
      />
      <TagForm
        open={editing}
        onClose={() => setEditing(false)}
        defaultValues={tag}
      />
    </div>
  )
}
