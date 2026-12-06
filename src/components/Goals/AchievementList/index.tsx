'use client'

import { useState } from 'react'

import ActionsMenu from '@/components/ActionsMenu'
import AddButton from '@/components/AddButton'
import CheckCircle from '@/components/CheckCircle'
import { TrophyIcon } from '@/components/Icons'
import {
  useAchievements,
  useDeleteAchievement,
  useUpdateAchievement
} from '@/hooks/achievements'
import { Achievement } from '@/models/achievement'

import AchievementForm from '../AchievementForm'

type AchievementListProps = {
  showDone: boolean
  compact?: boolean
}

export default function AchievementList({
  showDone,
  compact = false
}: AchievementListProps) {
  const { data: achievements = [], isLoading } = useAchievements()
  const update = useUpdateAchievement()
  const remove = useDeleteAchievement()
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<Achievement | null>(null)

  const done = achievements.filter(a => a.done).length
  const progress = achievements.length ? (done / achievements.length) * 100 : 0
  const visible = achievements.filter(a => showDone || !a.done)

  return (
    <section className="flex flex-col gap-2.5 rounded-2xl border border-amber-400/30 bg-amber-400/[0.04] p-4">
      <div className="flex items-center gap-2.5 px-1 text-amber-300">
        <TrophyIcon size={18} />
        <strong className="text-[13px] font-semibold uppercase tracking-wider text-amber-200">
          Achievements
        </strong>
        <span className="ml-auto text-xs text-neutral-400">
          {done} of {achievements.length} done
        </span>
      </div>

      <div className="mx-1 mb-1 h-1.5 overflow-hidden rounded-full bg-neutral-800">
        <div
          className="h-full rounded-full bg-amber-400 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      {isLoading && (
        <div className="h-12 animate-pulse rounded-xl bg-neutral-900" />
      )}

      {visible.map(achievement => (
        <article
          key={achievement.id}
          className={`group flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-950 ${
            compact ? 'px-3 py-2' : 'p-3.5'
          } ${achievement.done ? 'opacity-60' : ''}`}
        >
          <CheckCircle
            tone="amber"
            checked={achievement.done}
            label={achievement.done ? 'Mark as not done' : 'Mark as done'}
            onClick={() =>
              update.mutate({ id: achievement.id, done: !achievement.done })
            }
          />
          <span
            title={achievement.description}
            className={`min-w-0 flex-1 truncate font-medium ${
              compact ? 'text-[13px]' : 'text-sm'
            } ${
              achievement.done
                ? 'text-neutral-500 line-through'
                : 'text-neutral-100'
            }`}
          >
            {achievement.description}
          </span>
          <ActionsMenu
            itemName="achievement"
            onEdit={() => setEditing(achievement)}
            onDelete={() => remove.mutate(achievement.id)}
          />
        </article>
      ))}

      <AddButton
        label="Add achievement"
        tone="amber"
        onClick={() => setCreating(true)}
      />

      {editing && (
        <AchievementForm
          achievement={editing}
          onClose={() => setEditing(null)}
        />
      )}

      {creating && <AchievementForm onClose={() => setCreating(false)} />}
    </section>
  )
}
