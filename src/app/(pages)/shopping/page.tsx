import { Metadata } from 'next'

import Shopping from '@/screens/Shopping'

export const metadata: Metadata = {
  title: 'Shopping | Day List'
}

export default function ShoppingPage() {
  return <Shopping />
}
