import SectionHeading from "@/components/ui/SectionHeading"

const principles = [
  {
    title: "Ship real things first.",
    body: "Before we build for hypothetical clients, we build for actual users — the eFootball league, the campus community, the niche that needs a tool that didn't exist yesterday. A live platform with 50 users tells us more than a pitch deck ever will.",
  },
  {
    title: "Design for maintenance, not launch.",
    body: "Software that gets abandoned six months after release is waste. We structure projects so they can be maintained by a small team over years — clean architecture, documented decisions, and a bias against unnecessary complexity.",
  },
  {
    title: "Build with, not for.",
    body: "Every platform we ship is shaped by the people who actually use it. Tournament organizers define the fixture flow. Students tell us what a campus dashboard needs. The product comes from the conversation, not from a spec document written in isolation.",
  },
]

export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="APPROACH" className="mb-16">
          How we work.
        </SectionHeading>

        <div className="space-y-12">
          {principles.map((p, i) => (
            <div key={i} className="grid md:grid-cols-[8rem_1fr] gap-4 md:gap-8">
              <span className="font-mono text-xs text-accent mt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl md:text-2xl text-text-primary mb-3">
                  {p.title}
                </h3>
                <p className="text-base text-text-secondary leading-relaxed max-w-2xl">
                  {p.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
