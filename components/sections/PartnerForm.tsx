"use client"

import { useState, type FormEvent } from "react"
import SectionHeading from "@/components/ui/SectionHeading"
import Button from "@/components/ui/Button"

type Status = "idle" | "sending" | "success" | "error"

export default function PartnerForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [org, setOrg] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = "Name is required"
    if (!email.trim()) e.email = "Email is required"
    if (!message.trim()) e.message = "Message is required"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), organization: org.trim(), message: message.trim() }),
      })
      if (!res.ok) throw new Error("Server error")
      setStatus("success")
      setName("")
      setEmail("")
      setOrg("")
      setMessage("")
    } catch {
      setStatus("error")
    }
  }

  const inputBase =
    "w-full bg-surface border border-border-hairline px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary transition-colors duration-150 focus:outline-none focus:border-accent"

  return (
    <section id="partner" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="PARTNER WITH US" className="mb-16">
          Tell us what you&rsquo;re building.
        </SectionHeading>

        <div className="max-w-lg">
          {status === "success" ? (
            <p className="font-mono text-sm text-accent">
              Message sent. We&rsquo;ll be in touch.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  className={inputBase}
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && (
                  <p className="font-mono text-[11px] text-text-secondary mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <input
                  className={inputBase}
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (
                  <p className="font-mono text-[11px] text-text-secondary mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <input
                  className={inputBase}
                  placeholder="Organization (optional)"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                />
              </div>

              <div>
                <textarea
                  className={`${inputBase} min-h-[120px] resize-y`}
                  placeholder="Tell us about your idea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                {errors.message && (
                  <p className="font-mono text-[11px] text-text-secondary mt-1">{errors.message}</p>
                )}
              </div>

              <Button type="submit" variant="primary" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send Message"}
              </Button>

              {status === "error" && (
                <p className="font-mono text-[11px] text-text-secondary">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
