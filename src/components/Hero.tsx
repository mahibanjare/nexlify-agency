import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6 flex items-center relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="space-y-10"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 glass rounded-full text-sm border border-primary/30">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            GROW 3× FASTER IN 2025–26
          </div>

          <h1 className="text-6xl md:text-8xl font-display font-bold leading-none tracking-tighter">
            Scale Your Brand
            <br />
            <span className="text-primary">Without Burning Cash</span>
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl">
            Performance-driven digital marketing. Paid ads, organic growth, conversion-focused websites — built for Indian brands that want real ROI.
          </p>

          <div className="flex flex-wrap gap-5">
            <button className="group px-10 py-6 bg-primary hover:bg-primary-400 text-dark-950 font-semibold text-lg rounded-full flex items-center gap-3 transition">
              Book Strategy Call
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-6 border border-white/30 hover:border-primary rounded-full text-lg transition">
              See Case Studies
            </button>
          </div>
        </motion.div>

        {/* Right side – visual / mockup (you can replace with real image) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative hidden md:block"
        >
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800"
            alt="Marketing dashboard"
            className="rounded-3xl shadow-2xl border border-white/10"
          />
          <div className="absolute -top-6 -right-6 glass px-6 py-4 rounded-2xl border border-primary/40">
            <div className="text-4xl font-bold text-primary">+447%</div>
            <div className="text-sm uppercase tracking-wider">Avg. ROAS</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}