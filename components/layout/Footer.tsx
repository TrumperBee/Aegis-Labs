import Divider from "@/components/ui/Divider"
import Link from "next/link"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-background">
      <Divider />
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div className="max-w-xs">
            <p className="font-display text-lg tracking-[0.15em] text-text-primary mb-3">
              AEGIS LABS
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Building digital ecosystems under the aegis of innovation.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <p className="text-xs uppercase tracking-widest text-accent mb-3">
                Work
              </p>
              <div className="flex flex-col gap-2">
                <Link href="/projects" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  Projects
                </Link>
                <Link href="/research" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  Research
                </Link>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-accent mb-3">
                Contact
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href="mailto:hello@aegislabs.com"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  Email
                </a>
                <a
                  href="https://github.com/aegislabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border-hairline">
          <p className="font-mono text-xs text-text-secondary">
            &copy; {year} AEGIS Labs
          </p>
        </div>
      </div>
    </footer>
  )
}
