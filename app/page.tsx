import Navbar from "@/components/layout/Navbar"
import Hero from "@/components/sections/Hero"
import AboutAegis from "@/components/sections/AboutAegis"
import WhatWeDo from "@/components/sections/WhatWeDo"
import Projects from "@/components/sections/Projects"
import Stats from "@/components/sections/Stats"
import Philosophy from "@/components/sections/Philosophy"
import Timeline from "@/components/sections/Timeline"
import Research from "@/components/sections/Research"
import PartnerForm from "@/components/sections/PartnerForm"
import Footer from "@/components/layout/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutAegis />
      <WhatWeDo />
      <Projects />
      <Stats />
      <Philosophy />
      <Timeline />
      <Research />
      <PartnerForm />
      <Footer />
    </>
  )
}
