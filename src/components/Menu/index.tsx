'use client'

import Image from 'next/image'
import Link from 'next/link'

import AccountMenu from './AccountMenu'
import BottomTabs from './BottomTabs'
import Dock from './Dock'
import { useActiveMenu } from './items'

export default function Menu() {
  const active = useActiveMenu()

  return (
    <>
      <header className="flex h-14 items-center justify-between gap-4 border-b border-neutral-800 px-4 lg:h-16 lg:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          aria-label="Day list"
        >
          <Image
            src="/favicon.ico"
            width={34}
            height={34}
            alt=""
            className="flex-shrink-0"
          />
          <span className="truncate text-[17px] font-bold text-neutral-100 lg:hidden">
            {active?.label ?? 'Day list'}
          </span>
        </Link>

        <div className="hidden lg:block">
          <Dock />
        </div>

        <AccountMenu />
      </header>

      <BottomTabs />
    </>
  )
}
