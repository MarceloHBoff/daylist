import Dashboard from '@/screens/Dashboard'

export default async function Week({
  params
}: {
  params: Promise<{ week: string }>
}) {
  const { week } = await params

  return <Dashboard offset={Number(week)} />
}
