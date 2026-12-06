import Menu from '@/components/Menu'
import { ComponentProps } from '@/types'

export default function PagesLayout({ children }: ComponentProps) {
  return (
    <main className="min-h-screen w-full bg-black pb-20 lg:pb-0">
      <Menu />

      {children}
    </main>
  )
}
