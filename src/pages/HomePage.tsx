import { useState } from 'react'
import { profile } from '../data/profile'
import { Footer } from '../components/Footer'
import { MenuOverlay } from '../components/MenuOverlay'
import type { View } from '../App'

const tags = [profile.name, profile.role, profile.location.replace('Based in ', '')]

export function HomePage({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-4 text-sm text-ink sm:px-10">
        <span className="uppercase tracking-[0.08em]">[{profile.company}]</span>
        <button
          onClick={() => setMenuOpen(true)}
          className="uppercase tracking-[0.08em]"
        >
          Menu
        </button>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-20 text-center sm:py-28">
        <h1 className="text-6xl font-black uppercase leading-none tracking-tight sm:text-8xl lg:text-9xl">
          [{profile.company}]
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line px-5 py-2 text-xs uppercase tracking-[0.08em] text-ink/80 sm:text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </main>

      <Footer className="px-6 py-4 sm:px-10" />

      {menuOpen && (
        <MenuOverlay current="home" onNavigate={onNavigate} onClose={() => setMenuOpen(false)} />
      )}
    </div>
  )
}
