type SectionHeadingProps = {
  eyebrow?: string
  children: React.ReactNode
  className?: string
}

export default function SectionHeading({
  eyebrow,
  children,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-widest text-text-secondary mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight text-text-primary">
        {children}
      </h2>
    </div>
  )
}
