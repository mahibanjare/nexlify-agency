// src/App.tsx
// import { motion } from "motion/react"     // ← important line

import Navbar    from "../src/components/Navbar"
import Hero      from "../src/components/Hero"
import Stats     from "../src/components/Stats"
import Services  from "../src/components/Services"
import Portfolio from "../src/components/Portfolio"
import CTA       from "../src/components/CTA"
import Footer    from "../src/components/Footer"

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-950 text-white">
      {/* Optional gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/10 via-transparent to-transparent" />
      </div>

      <Navbar />

      <main>
        <Hero />
        <Stats />
        <Services />
        <Portfolio />
        <CTA />
      </main>

      <Footer />
    </div>
  )
}

export default App