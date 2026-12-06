import { Metadata } from 'next'

import Goals from '@/screens/Goals'

export const metadata: Metadata = {
  title: 'Goals | Day List'
}

export default function GoalsPage() {
  return <Goals />
}
