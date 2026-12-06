import { Metadata } from 'next'

import Tags from '@/screens/Tags'

export const metadata: Metadata = {
  title: 'Tags | Day List'
}

export default function TagsPage() {
  return <Tags />
}
