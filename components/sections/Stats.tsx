import { stats } from "@/lib/data"

export default function Stats() {
  return (
    <section id="stats" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex justify-center gap-10 sm:gap-16 md:gap-24 lg:gap-32">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2">
              <span className="font-mono text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-accent leading-none">
                {s.value}
              </span>
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-text-secondary text-center">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
