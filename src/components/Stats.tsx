export default function Stats() {
  return (
    <section className="py-20 px-6 text-center">
      <h2 className="text-4xl md:text-6xl font-bold mb-12">Our Numbers</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        <div>
          <p className="text-5xl font-bold text-yellow-400">150+</p>
          <p className="text-zinc-400 mt-2">Clients</p>
        </div>
        <div>
          <p className="text-5xl font-bold text-yellow-400">₹42Cr+</p>
          <p className="text-zinc-400 mt-2">Revenue Generated</p>
        </div>
        <div>
          <p className="text-5xl font-bold text-yellow-400">380%</p>
          <p className="text-zinc-400 mt-2">Avg ROAS</p>
        </div>
        <div>
          <p className="text-5xl font-bold text-yellow-400">18</p>
          <p className="text-zinc-400 mt-2">Industries</p>
        </div>
      </div>
    </section>
  )
}