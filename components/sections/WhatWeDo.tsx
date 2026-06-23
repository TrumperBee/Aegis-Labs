import SectionHeading from "@/components/ui/SectionHeading"

const cards = [
  {
    num: "01",
    title: "Ecosystems",
    description:
      "University and community platforms that connect people, resources, and services — built for scale, maintained with care.",
    mention: "UON Grid",
    mark: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="20" cy="8" r="3" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="8" cy="30" r="3" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="32" cy="30" r="3" stroke="currentColor" strokeWidth="1" fill="none" />
        <line x1="18" y1="10" x2="10" y2="28" stroke="currentColor" strokeWidth="0.75" />
        <line x1="22" y1="10" x2="30" y2="28" stroke="currentColor" strokeWidth="0.75" />
        <line x1="11" y1="30" x2="29" y2="30" stroke="currentColor" strokeWidth="0.75" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Competitive Gaming",
    description:
      "Tournament infrastructure, leaderboards, and eFootball platforms for grassroots and collegiate leagues.",
    mention: "Tournament App Maker, eHub Kenya",
    mark: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="20" width="6" height="14" stroke="currentColor" strokeWidth="1" fill="none" />
        <rect x="17" y="12" width="6" height="22" stroke="currentColor" strokeWidth="1" fill="none" />
        <rect x="28" y="16" width="6" height="18" stroke="currentColor" strokeWidth="1" fill="none" />
        <line x1="6" y1="34" x2="34" y2="34" stroke="currentColor" strokeWidth="0.75" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Intelligence",
    description:
      "Automation, AI-assisted tooling, and analytics that reduce friction and surface insight.",
    mention: "AEGIS AI",
    mark: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="20" cy="14" r="6" stroke="currentColor" strokeWidth="1" fill="none" />
        <line x1="20" y1="20" x2="20" y2="32" stroke="currentColor" strokeWidth="0.75" />
        <line x1="10" y1="26" x2="30" y2="26" stroke="currentColor" strokeWidth="0.75" />
        <line x1="14" y1="20" x2="8" y2="28" stroke="currentColor" strokeWidth="0.75" />
        <line x1="26" y1="20" x2="32" y2="28" stroke="currentColor" strokeWidth="0.75" />
      </svg>
    ),
  },
]

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="WHAT WE DO" className="mb-16">
          Three areas, one discipline.
        </SectionHeading>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.num}
              className="bg-surface border border-border-hairline p-8 flex flex-col gap-4 transition-colors duration-200 hover:border-accent"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-text-secondary">
                  {card.num}
                </span>
                <span className="text-steel">{card.mark}</span>
              </div>
              <h3 className="font-display text-2xl text-text-primary">
                {card.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {card.description}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent mt-auto">
                {card.mention}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
