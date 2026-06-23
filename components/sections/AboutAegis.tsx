import Divider from "@/components/ui/Divider"
import SectionHeading from "@/components/ui/SectionHeading"

export default function AboutAegis() {
  return (
    <section id="about" className="bg-background">
      <Divider />
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <SectionHeading eyebrow="WHY AEGIS" className="mb-16">
          A shield is a deliberate choice.
        </SectionHeading>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="space-y-5 max-w-prose text-base md:text-lg text-text-secondary leading-relaxed">
            <p>
              In Greek myth, the aegis was the shield carried by Athena and Zeus — a
              symbol not of aggression, but of protection.               To be &ldquo;under the aegis of&rdquo;
              something is to operate under its shelter and guidance. We chose the name
              deliberately.
            </p>
            <p>
              This studio builds platforms for communities, education, and competitive
              gaming — systems designed to hold up under real use, not to ship and
              disappear. Every project, from tournament infrastructure to AI tooling,
              is built with the same conviction: software should outlast the moment it
              was made for.
            </p>
            <p>
              That means choosing durable architecture over novelty, writing code that
              someone else can read a year from now, and shipping products that earn
              their place in how people learn, compete, and connect.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <svg
              width="200"
              height="240"
              viewBox="0 0 200 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-steel"
              aria-hidden="true"
            >
              {/* shield cross-section profile — straight lines only */}
              <path
                d="M100 8 L172 60 L172 128 C172 172 140 208 100 228 C60 208 28 172 28 128 L28 60 L100 8Z"
                stroke="currentColor"
                strokeWidth="0.75"
                fill="none"
              />
              {/* inner contour — structural line */}
              <path
                d="M100 32 L152 70 L152 124 C152 158 128 186 100 202 C72 186 48 158 48 124 L48 70 L100 32Z"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeDasharray="3 3"
                fill="none"
              />
              {/* vertical spine */}
              <line
                x1="100"
                y1="8"
                x2="100"
                y2="228"
                stroke="currentColor"
                strokeWidth="0.5"
              />
              {/* accent facet marks along the rim */}
              <line
                x1="100"
                y1="8"
                x2="100"
                y2="16"
                stroke="#B8862B"
                strokeWidth="1.5"
              />
              <line
                x1="100"
                y1="220"
                x2="100"
                y2="228"
                stroke="#B8862B"
                strokeWidth="1.5"
              />
              <line
                x1="28"
                y1="128"
                x2="36"
                y2="128"
                stroke="#B8862B"
                strokeWidth="1.5"
              />
              <line
                x1="164"
                y1="128"
                x2="172"
                y2="128"
                stroke="#B8862B"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>
      </div>
      <Divider />
    </section>
  )
}
