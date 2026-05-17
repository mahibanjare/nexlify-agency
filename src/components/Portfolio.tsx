export default function Portfolio() {
  return (
    <section id="work" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">Selected Work</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="aspect-video bg-zinc-800 rounded-2xl flex items-center justify-center">
            <p className="text-zinc-500">Client Project 1 (coming soon)</p>
          </div>
          <div className="aspect-video bg-zinc-800 rounded-2xl flex items-center justify-center">
            <p className="text-zinc-500">Client Project 2 (coming soon)</p>
          </div>
        </div>
      </div>
    </section>
  )
}