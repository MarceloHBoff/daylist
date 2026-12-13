import assert from 'node:assert/strict'
import { test } from 'node:test'

import { nextWeekGoalName, weekGoalName } from './weekGoal.ts'

test('weekdays point to their own Mon-Fri week', () => {
  assert.equal(
    weekGoalName(new Date('2026-12-14T12:00:00Z')),
    'Week - Dec 14-18'
  )
  assert.equal(
    weekGoalName(new Date('2026-12-18T23:00:00Z')),
    'Week - Dec 14-18'
  )
})

test('weekends point to the upcoming week', () => {
  assert.equal(
    weekGoalName(new Date('2026-12-12T15:00:00Z')),
    'Week - Dec 14-18'
  )
  assert.equal(
    weekGoalName(new Date('2026-12-13T12:00:00Z')),
    'Week - Dec 14-18'
  )
})

test('uses São Paulo time, not UTC', () => {
  assert.equal(
    weekGoalName(new Date('2026-12-12T02:00:00Z')),
    'Week - Dec 7-11'
  )
})

test('weeks crossing months name both months', () => {
  assert.equal(
    weekGoalName(new Date('2026-12-29T12:00:00Z')),
    'Week - Dec 28 - Jan 1'
  )
})

test('next week is always the one starting next Monday', () => {
  assert.equal(
    nextWeekGoalName(new Date('2026-12-13T12:00:00Z')),
    'Week - Dec 14-18'
  )
  assert.equal(
    nextWeekGoalName(new Date('2026-12-14T12:00:00Z')),
    'Week - Dec 21-25'
  )
  assert.equal(
    nextWeekGoalName(new Date('2026-12-18T12:00:00Z')),
    'Week - Dec 21-25'
  )
  assert.equal(
    nextWeekGoalName(new Date('2026-12-26T12:00:00Z')),
    'Week - Dec 28 - Jan 1'
  )
})
