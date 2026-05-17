import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from "framer-motion"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <span className="text-dark-950 font-black text-2xl font-display">N</span>
          </div>
          <span className="text-2xl font-semibold font-display tracking-tight">NEXLIFY</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {['Services', 'Work', 'About', 'Blog', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-primary transition-colors">
              {item}
            </a>
          ))}
        </div>

        <button className="hidden md:block px-8 py-3.5 bg-primary text-dark-950 font-semibold rounded-full hover:bg-primary-400 transition">
          Get Started
        </button>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass border-b border-white/10"
        >
          <div className="px-6 py-8 flex flex-col gap-6 text-lg">
            {['Services', 'Work', 'About', 'Blog', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-primary" onClick={() => setOpen(false)}>
                {item}
              </a>
            ))}
            <button className="mt-4 w-full py-4 bg-primary text-dark-950 rounded-full font-semibold">
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  )
}