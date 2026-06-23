type DividerProps = {
  className?: string
}

export default function Divider({ className = "" }: DividerProps) {
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* base hairline */}
      <div className="h-px bg-[var(--border-hairline)]" />
      {/* faceted segments — repeating angled strokes overlapping the base line */}
      <div
        className="absolute inset-0"
        style={{
          height: "3px",
          top: "-1.5px",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='3'%3E%3Cpath d='M0,2 L2,0 L4,2 L6,0 L8,2 L10,0 L12,2 L14,0 L16,2' fill='none' stroke='%235A6B73' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat-x",
          backgroundSize: "16px 3px",
        }}
      />
    </div>
  )
}
