import { ComponentPropsWithoutRef, ReactNode } from 'react'

type PageHeaderProps = {
  title: string
  description?: string
  children?: ReactNode
}

export function PageAction({
  className = '',
  children,
  ...props
}: ComponentPropsWithoutRef<'button'>) {
  return (
    <button
      type="button"
      className={`inline-flex h-10 items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/10 px-4 text-sm font-semibold text-sky-300 transition-colors hover:bg-sky-500/15 hover:text-sky-200 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default function PageHeader({
  title,
  description,
  children
}: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-neutral-100">{title}</h1>
        {description && (
          <p className="text-sm text-neutral-400">{description}</p>
        )}
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-3">{children}</div>
      )}
    </div>
  )
}
