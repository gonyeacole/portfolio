import { profile } from '../data/profile'
import type { View } from '../App'

type MenuOverlayProps = {
  current: View
  onNavigate: (view: View) => void
  onClose: () => void
}

const items: { label: string; view: View }[] = [
  { label: 'Home', view: 'home' },
  { label: 'About', view: 'about' },
  { label: 'Contact', view: 'contact' },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M7 7v7a2 2 0 0 0 2 2h8m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MenuOverlay({ current, onNavigate, onClose }: MenuOverlayProps) {
  function go(view: View) {
    onNavigate(view)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-paper">
      <div className="flex items-center justify-between px-6 py-4 sm:px-10">
        <span className="text-sm">[{profile.company}]</span>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="text-2xl leading-none transition-opacity hover:opacity-60"
        >
          &times;
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 sm:px-10">
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-ink/40">Menu</p>

        <nav className="mt-6 flex flex-col gap-2">
          {items.map((item) => (
            <button
              key={item.view}
              onClick={() => go(item.view)}
              className={`text-left text-4xl font-bold uppercase leading-tight transition-colors sm:text-6xl ${
                item.view === current ? 'text-ink' : 'text-ink/35 hover:text-ink/70'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-12 space-y-1 text-sm text-ink/60">
          <a href={`mailto:${profile.email}`} className="block transition-colors hover:text-ink">
            {profile.email}
          </a>
          <p>{profile.website}</p>
        </div>
      </div>

      <button
        onClick={() => go('contact')}
        className="flex items-center justify-center gap-3 border-t border-line bg-white/5 px-6 py-5 text-sm uppercase tracking-[0.15em] transition-colors hover:bg-white/10"
      >
        <ArrowIcon />
        Contact Us
      </button>
    </div>
  )
}
