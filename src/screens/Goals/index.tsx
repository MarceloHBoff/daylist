'use client'

import CompletedToggle from '@/components/CompletedToggle'
import { GoalTabs } from '@/components/Goals'
import PageHeader from '@/components/PageHeader'
import { useStoredFlag } from '@/hooks/viewPreferences'

export default function Goals() {
  const [showDone, setShowDone] = useStoredFlag(
    'daylist:goals-show-done',
    false
  )

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-5 md:p-10">
      <PageHeader
        title="Goals"
        description="Achievements are the big objectives. Goals and achievements have their own tickets and are done when all of them are."
      >
        <CompletedToggle
          label="Completed"
          checked={showDone}
          onChange={setShowDone}
        />
      </PageHeader>

      <GoalTabs showDone={showDone} density="comfortable" />
    </div>
  )
}
