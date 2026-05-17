export default function CTA() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-zinc-900 to-black text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-bold mb-8">
          Ready to 5× Your Leads?
        </h2>
        <p className="text-xl md:text-2xl text-zinc-300 mb-12">
          Book a free 30-min strategy call — no fluff, just real growth plan.
        </p>
        <a
          href="#contact"
          className="inline-block px-12 py-6 bg-yellow-500 text-black font-bold text-xl rounded-full hover:bg-yellow-400 transition"
        >
          Book Strategy Call →
        </a>
      </div>
    </section>
  )
}