import { projects } from '../data/projects'
import { Footer } from '../components/Footer'
import type { View } from '../App'

export function WorkPage({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-6">
        <h1 className="text-xl font-bold uppercase tracking-[0.04em]">Work</h1>
        <nav className="flex gap-6 text-xs tracking-[0.06em]">
          <button
            onClick={() => onNavigate('home')}
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            HOME
          </button>
          <button
            onClick={() => onNavigate('about')}
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            ABOUT ME
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            CONTACTS
          </button>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-10">
        {projects.map((project) => (
          <a
            key={project.slug}
            href={project.href ?? '#'}
            target="_blank"
            rel="noreferrer"
            className="group block border-t border-line pt-6 first:border-t-0 first:pt-0"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-bold uppercase tracking-tight transition-colors group-hover:text-accent">
                {project.title}
              </h2>
              <span className="text-sm text-ink/40">{project.year}</span>
            </div>
            <p className="mt-1 text-sm text-ink/50">{project.category}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70">
              {project.description}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line px-3 py-1 text-xs text-ink/50"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </a>
        ))}
      </div>

      <Footer />
    </div>
  )
}
