import { CheckIcon } from '@/components/Icons'

type ProgressRingProps = {
  value: number
  total: number
  done: boolean
  size: number
  className?: string
}

const STROKE = 3

export default function ProgressRing({
  value,
  total,
  done,
  size,
  className = ''
}: ProgressRingProps) {
  const radius = (size - STROKE) / 2
  const circumference = 2 * Math.PI * radius
  const progress = total ? value / total : 0
  const label = `${value} of ${total} done (${Math.round(progress * 100)}%)`

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={`relative flex flex-shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        className="absolute inset-0 -rotate-90"
        fill="none"
        strokeWidth={STROKE}
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-neutral-800"
        />
        {progress > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            className="transition-all duration-500"
          />
        )}
      </svg>
      {done ? (
        <CheckIcon size={size * 0.4} strokeWidth={3} />
      ) : (
        <span
          className="font-mono font-semibold tabular-nums tracking-tighter text-neutral-100"
          style={{ fontSize: size * 0.27 }}
        >
          {value}/{total}
        </span>
      )}
    </span>
  )
}
