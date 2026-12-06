'use client'

import { useEffect, useRef, useState } from 'react'

import CheckCircle from '@/components/CheckCircle'
import { useMarkAsDone, useMarkAsUndone } from '@/hooks/tickets'
import { plop } from '@/utils/audio'
import confetti from 'canvas-confetti'

type TicketCheckProps = {
  id: string
  done?: boolean
}

const COMPLETION_COOLDOWN_MS = 2000
const COMPLETION_ANIMATION_MS = 650
const completionLockEvent = 'daylist:completion-lock'
let completionLockedUntil = 0

function fireConfetti(x: number, y: number) {
  confetti({
    particleCount: 70,
    spread: 90,
    origin: { x, y },
    colors: ['#4ade80', '#22c55e', '#a3e635', '#fbbf24', '#f472b6', '#60a5fa'],
    shapes: ['star'],
    scalar: 1.3,
    gravity: 1.1,
    decay: 0.91,
    startVelocity: 32,
    ticks: 60
  })

  setTimeout(() => {
    confetti({
      particleCount: 35,
      spread: 55,
      origin: { x, y },
      colors: ['#86efac', '#4ade80', '#d9f99d', '#fde68a'],
      shapes: ['circle'],
      scalar: 0.7,
      gravity: 1.3,
      decay: 0.93,
      startVelocity: 20,
      ticks: 50
    })
  }, 90)
}

export default function TicketCheck({ id, done = false }: TicketCheckProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [isCompleting, setIsCompleting] = useState(false)
  const [isCompletionLocked, setIsCompletionLocked] = useState(false)
  const markAsDone = useMarkAsDone()
  const markAsUndone = useMarkAsUndone()

  useEffect(() => {
    const updateLock = () =>
      setIsCompletionLocked(Date.now() < completionLockedUntil)

    window.addEventListener(completionLockEvent, updateLock)
    updateLock()

    return () => window.removeEventListener(completionLockEvent, updateLock)
  }, [])

  const onMarkAsDone = () => {
    if (done) {
      if (!markAsUndone.isPending) markAsUndone.mutate(id)
      return
    }

    if (isCompleting || Date.now() < completionLockedUntil) return

    completionLockedUntil = Date.now() + COMPLETION_COOLDOWN_MS
    window.dispatchEvent(new Event(completionLockEvent))
    window.setTimeout(() => {
      window.dispatchEvent(new Event(completionLockEvent))
    }, COMPLETION_COOLDOWN_MS)
    setIsCompleting(true)

    new Audio(plop).play().catch(() => {})

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      const x = (rect.left + rect.width / 2) / window.innerWidth
      const y = (rect.top + rect.height / 2) / window.innerHeight
      fireConfetti(x, y)
    }

    window.setTimeout(() => {
      markAsDone.mutate(id)
      setIsCompleting(false)
    }, COMPLETION_ANIMATION_MS)
  }

  const isDisabled =
    isCompleting ||
    (!done && isCompletionLocked) ||
    markAsDone.isPending ||
    markAsUndone.isPending

  return (
    <CheckCircle
      ref={buttonRef}
      checked={done}
      active={isCompleting}
      label={done ? 'Mark as incomplete' : 'Complete task'}
      onClick={onMarkAsDone}
      disabled={isDisabled}
    />
  )
}
