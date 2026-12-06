'use client'

import { useRouter } from 'next/navigation'

import { PlusIcon } from '@/components/Icons'
import PageHeader, { PageAction } from '@/components/PageHeader'
import RequestError from '@/error/requestError'
import { useTags } from '@/hooks/tags'

import TagDraggable from './TagDraggable'
import TagForm from './TagForm'

export default function Tags() {
  const router = useRouter()
  const { data: tags = [], error, isLoading } = useTags()

  if (error) {
    const { code } = error as unknown as RequestError
    if (code === 401) router.replace('/login')
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-5 md:p-10">
      <PageHeader
        title="Tags"
        description="Drag to reorder. The number shows how many open tickets each tag has."
      >
        <TagForm
          opener={
            <PageAction>
              <PlusIcon />
              New tag
            </PageAction>
          }
        />
      </PageHeader>

      {!isLoading && tags.length === 0 && (
        <p className="rounded-2xl border border-dashed border-neutral-800 p-10 text-center text-sm text-neutral-500">
          No tags yet. Create one to group your tickets.
        </p>
      )}

      <TagDraggable tags={tags} isLoading={isLoading} />
    </div>
  )
}
