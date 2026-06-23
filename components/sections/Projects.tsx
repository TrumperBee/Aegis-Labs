import SectionHeading from "@/components/ui/SectionHeading"
import { projects } from "@/lib/data"

const statusColors: Record<string, string> = {
  Released: "text-accent",
  "In Development": "text-steel",
  Concept: "text-text-secondary",
}

export default function Projects() {
  return (
    <section id="projects" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="SELECTED WORK" className="mb-16">
          What we&rsquo;ve actually built.
        </SectionHeading>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div
              key={p.name}
              className="bg-surface border border-border-hairline p-8 flex flex-col gap-3 transition-colors duration-200 hover:border-accent"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl text-text-primary">
                  {p.name}
                </h3>
                <span
                  className={`font-mono text-[11px] uppercase tracking-wider whitespace-nowrap ${statusColors[p.status]}`}
                >
                  {p.status}
                </span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {p.tagline}
              </p>
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-accent hover:text-accent-muted transition-colors mt-auto"
                >
                  View &rarr;
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
