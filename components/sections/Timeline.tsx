"use client"

import { useRef, useState, useEffect } from "react"
import SectionHeading from "@/components/ui/SectionHeading"
import { timeline } from "@/lib/data"

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const onScroll = () => {
      const rect = container.getBoundingClientRect()
      const total = rect.height + rect.top - window.innerHeight
      const current = -rect.top
      const p = Math.min(Math.max(current / total, 0), 1)
      setProgress(p)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section id="timeline" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="HISTORY" className="mb-16">
          Where we&rsquo;ve been.
        </SectionHeading>

        <div ref={containerRef} className="relative">
          {/* vertical track */}
          <div className="absolute left-[11px] md:left-[13px] top-0 bottom-0 w-px bg-steel" />

          {/* filled portion */}
          <div
            className="absolute left-[11px] md:left-[13px] top-0 w-px transition-none"
            style={{
              height: `${progress * 100}%`,
              background: "var(--accent)",
            }}
          />

          <div className="space-y-16">
            {timeline.map((entry, i) => (
              <div key={i} className="relative pl-10 md:pl-12">
                {/* dot */}
                <div
                  className={`absolute left-[5px] md:left-[7px] top-1 w-3 h-3 md:w-4 md:h-4 rounded-full border-2 ${
                    progress > i / timeline.length
                      ? "border-accent bg-accent"
                      : "border-steel bg-background"
                  } transition-colors duration-300`}
                />

                <span className="font-mono text-sm text-accent">
                  {entry.year}
                </span>
                <h3 className="font-display text-xl md:text-2xl text-text-primary mt-1 mb-2">
                  {entry.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed max-w-xl">
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
