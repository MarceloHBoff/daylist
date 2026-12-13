import { zonedParts } from './timezone.ts'

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec'
]

const DAY = 86_400_000

export function weekGoalName(now = new Date()) {
  const { y, m, d } = zonedParts(now)
  const today = Date.UTC(y, m - 1, d)
  const weekday = new Date(today).getUTCDay()
  const toMonday = weekday === 0 ? 1 : weekday === 6 ? 2 : 1 - weekday
  const monday = new Date(today + toMonday * DAY)
  const friday = new Date(monday.getTime() + 4 * DAY)

  const start = `${MONTHS[monday.getUTCMonth()]} ${monday.getUTCDate()}`
  if (monday.getUTCMonth() === friday.getUTCMonth()) {
    return `Week - ${start}-${friday.getUTCDate()}`
  }
  return `Week - ${start} - ${MONTHS[friday.getUTCMonth()]} ${friday.getUTCDate()}`
}

export function nextWeekGoalName(now = new Date()) {
  const { y, m, d } = zonedParts(now)
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  const toNextMonday = (8 - weekday) % 7 || 7
  return weekGoalName(new Date(Date.UTC(y, m - 1, d + toNextMonday, 12)))
}
