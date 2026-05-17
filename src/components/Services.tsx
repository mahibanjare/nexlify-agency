export default function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-zinc-900/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">Our Core Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 border border-zinc-700 rounded-2xl hover:border-yellow-500/50 transition-colors">
            <h3 className="text-2xl font-semibold mb-4">Performance Ads</h3>
            <p className="text-zinc-400">Google, Meta, LinkedIn — ROI-focused campaigns.</p>
          </div>
          <div className="p-8 border border-zinc-700 rounded-2xl hover:border-yellow-500/50 transition-colors">
            <h3 className="text-2xl font-semibold mb-4">Organic Growth</h3>
            <p className="text-zinc-400">SEO + Content + Social that ranks and converts.</p>
          </div>
          <div className="p-8 border border-zinc-700 rounded-2xl hover:border-yellow-500/50 transition-colors">
            <h3 className="text-2xl font-semibold mb-4">Conversion Websites</h3>
            <p className="text-zinc-400">High-speed, high-converting landing pages & funnels.</p>
          </div>
        </div>
      </div>
    </section>
  )
}