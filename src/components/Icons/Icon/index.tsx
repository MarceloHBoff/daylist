import { ReactNode } from 'react'

export type IconProps = {
  size?: number
  className?: string
  strokeWidth?: number
}

export default function Icon({
  size = 16,
  className,
  strokeWidth = 2,
  children
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  )
}
