"use client"

import { motion, useReducedMotion } from "framer-motion"
import Button from "@/components/ui/Button"

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

export default function Hero() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden">
      <motion.div
        className="mx-auto max-w-7xl w-full px-6 pt-24 pb-20"
        variants={prefersReduced ? undefined : container}
        initial={prefersReduced ? undefined : "hidden"}
        animate={prefersReduced ? undefined : "show"}
      >
        <motion.p
          variants={prefersReduced ? undefined : item}
          className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary mb-6"
        >
          INDEPENDENT INNOVATION STUDIO
        </motion.p>

        <motion.h1
          variants={prefersReduced ? undefined : item}
          className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight text-text-primary max-w-4xl mb-6"
        >
          Building digital ecosystems for communities, education, and competitive
          gaming.
        </motion.h1>

        <motion.p
          variants={prefersReduced ? undefined : item}
          className="text-base md:text-lg text-text-secondary max-w-2xl mb-10 leading-relaxed"
        >
          AEGIS Labs designs software platforms, intelligent systems, and
          digital experiences.
        </motion.p>

        <motion.div variants={prefersReduced ? undefined : item} className="flex flex-wrap gap-4">
          <a href="#projects">
            <Button variant="primary">Explore Our Work</Button>
          </a>
          <a href="#partner">
            <Button variant="ghost">Partner With Us</Button>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
