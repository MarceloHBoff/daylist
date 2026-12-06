'use client'

import CompletedToggle from '@/components/CompletedToggle'
import { AchievementList, GoalList } from '@/components/Goals'
import PageHeader from '@/components/PageHeader'
import { useStoredFlag } from '@/hooks/viewPreferences'

export default function Goals() {
  const [showDone, setShowDone] = useStoredFlag(
    'daylist:goals-show-done',
    false
  )

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-5 md:p-10">
      <PageHeader
        title="Goals"
        description="Achievements are the big objectives. Each goal has its own tickets and is done when all of them are."
      >
        <CompletedToggle
          label="Completed"
          checked={showDone}
          onChange={setShowDone}
        />
      </PageHeader>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <AchievementList showDone={showDone} />
        <GoalList showDone={showDone} density="comfortable" />
      </div>
    </div>
  )
}
