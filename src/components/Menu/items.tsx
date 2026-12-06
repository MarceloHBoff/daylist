'use client'

import { usePathname } from 'next/navigation'

import { ReactNode } from 'react'

import {
  BagIcon,
  DashboardIcon,
  GoalIcon,
  ListIcon,
  TagIcon
} from '@/components/Icons'

export type MenuItem = {
  label: string
  shortLabel: string
  path: string
  icon: (size?: number) => ReactNode
}

export const menuItems: MenuItem[] = [
  {
    label: 'Dashboard',
    shortLabel: 'Dashboard',
    path: '/',
    icon: size => <DashboardIcon size={size} />
  },
  {
    label: 'Goals',
    shortLabel: 'Goals',
    path: '/goals',
    icon: size => <GoalIcon size={size} />
  },
  {
    label: 'Shopping',
    shortLabel: 'Shopping',
    path: '/shopping',
    icon: size => <BagIcon size={size} />
  },
  {
    label: 'Tags',
    shortLabel: 'Tags',
    path: '/tags',
    icon: size => <TagIcon size={size} />
  },
  {
    label: 'Ticket by Tags',
    shortLabel: 'By tag',
    path: '/ticket-tags',
    icon: size => <ListIcon size={size} />
  }
]

function matches(item: MenuItem, pathname: string) {
  if (item.path === '/') return pathname === '/' || /^\/\d+$/.test(pathname)
  return pathname === item.path || pathname.startsWith(`${item.path}/`)
}

export function useActiveMenu() {
  const pathname = usePathname() ?? '/'
  return menuItems.find(item => matches(item, pathname)) ?? null
}
