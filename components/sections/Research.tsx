import SectionHeading from "@/components/ui/SectionHeading"

const areas = [
  {
    label: "AI agents & tooling",
    note: "Lightweight autonomous agents for task automation and data processing pipelines.",
  },
  {
    label: "Real-time systems",
    note: "Live leaderboards, match streaming, and low-latency event infrastructure for competitive gaming.",
  },
  {
    label: "Community platform infrastructure",
    note: "Modular, reusable backends for campus and community ecosystems — authentication, payments, feeds, and access control.",
  },
  {
    label: "Applied statistics & analytics",
    note: "Predictive models for sports outcomes, player performance metrics, and tournament matchmaking.",
  },
  {
    label: "Urban navigation systems",
    note: "Mapping and routing logic tailored to informal transit networks — matatu routes, stage data, and real-time scheduling.",
  },
]

export default function Research() {
  return (
    <section id="research" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="RESEARCH" className="mb-16">
          What we&rsquo;re exploring.
        </SectionHeading>

        <div className="space-y-5 max-w-2xl">
          {areas.map((a) => (
            <div
              key={a.label}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
            >
              <span className="font-mono text-sm text-text-primary whitespace-nowrap">
                {a.label}
              </span>
              <span className="text-sm text-text-secondary">
                {a.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
