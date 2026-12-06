'use client'

import { useState } from 'react'

import Skeleton from '@/components/Skeleton'
import TagBadge from '@/components/TagBadge'
import { apiPost } from '@/lib/api'
import { TagWithTickets } from '@/models/ticket'
import { reorder } from '@/utils/array'
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd'

import TagActions from '../TagActions'

type TagDraggableProps = {
  tags: TagWithTickets[]
  isLoading?: boolean
}

export default function TagDraggable({
  tags = [],
  isLoading
}: TagDraggableProps) {
  const [data, setData] = useState<TagWithTickets[]>(tags)
  const [isDragging, setIsDragging] = useState(false)
  const [previousTags, setPreviousTags] = useState(tags)

  if (previousTags !== tags) {
    setPreviousTags(tags)
    setData(tags)
  }

  if (isLoading) {
    return <Skeleton type="tag" count={6} />
  }

  return (
    <DragDropContext
      onDragEnd={async p => {
        setIsDragging(false)

        if (p.destination) {
          setData(reorder(data, p.source.index, p.destination.index))

          await apiPost(
            `/tags/reorder?startIndex=${p.source.index}&endIndex=${p.destination.index}`,
            {}
          )
        }
      }}
      onDragStart={() => setIsDragging(true)}
    >
      <Droppable droppableId="droppable">
        {provided => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={`${isDragging && 'mb-16'}`}
          >
            {data.map((p, index) => (
              <Draggable key={p.id} draggableId={p.id} index={index}>
                {providedItem => (
                  <div
                    key={p.id}
                    ref={providedItem.innerRef}
                    {...providedItem.draggableProps}
                    {...providedItem.dragHandleProps}
                    className="group mb-2 flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 transition-colors hover:border-neutral-700"
                  >
                    <TagBadge
                      color={p.color}
                      description={p.description}
                      showIcon
                    />

                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-neutral-800 px-1.5 text-[11px] font-medium text-neutral-300">
                      {p.ticket.filter(p => !p.done).length}
                    </span>

                    <TagActions tag={p} />
                  </div>
                )}
              </Draggable>
            ))}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  )
}
