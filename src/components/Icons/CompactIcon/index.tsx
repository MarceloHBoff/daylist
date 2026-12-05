export default function CompactIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      {[3, 6.33, 9.67, 13].map(y => (
        <line
          key={y}
          x1="2"
          x2="14"
          y1={y}
          y2={y}
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}
