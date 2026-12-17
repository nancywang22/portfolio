import type { ReactNode } from 'react'
import { projects } from '../data'
import { Disc, JewelCase } from './CD'
import SectionHeading, { Bracket } from './SectionHeading'

interface AlbumProps {
  link?: string
  label: string
  className: string
  children: ReactNode
}

/** The cover is a link when the project has one, otherwise just the art. */
function Album({ link, label, className, children }: AlbumProps) {
  if (!link) return <div className={className}>{children}</div>
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
      {children}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading side="side b · projects" title="selected works" />

      <ol className="space-y-28">
        {projects.map((project, i) => {
          const catalog = `NW-${String(i + 1).padStart(3, '0')}`
          const flip = i % 2 === 1
          return (
            <li key={project.title} className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
              {/* album: disc slides out on hover */}
              <Album
                link={project.link}
                label={`Open ${project.title}`}
                className={`group relative block w-full max-w-sm ${flip ? 'md:order-2 md:justify-self-end' : ''}`}
              >
                <Disc
                  spin="fast"
                  className={`absolute top-[4%] left-[4%] w-[92%] transition-transform duration-500 ease-out ${
                    flip ? '-translate-x-[14%] group-hover:-translate-x-[38%]' : 'translate-x-[14%] group-hover:translate-x-[38%]'
                  }`}
                />
                <JewelCase
                  className={`relative transition-transform duration-500 ${flip ? 'group-hover:translate-x-[4%]' : 'group-hover:-translate-x-[4%]'}`}
                  title={project.title}
                  subtitle={project.category}
                  catalog={`${catalog} · ${project.year}`}
                  colors={project.cover}
                  image={project.image}
                />
              </Album>

              {/* back cover */}
              <div>
                <div className="flex items-center justify-between">
                  <Bracket>{project.category}</Bracket>
                  <span className="font-mono text-xs text-muted">
                    {catalog} · {project.year}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl">{project.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/75">{project.description}</p>

                <p className="mt-8 mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">tracklist</p>
                <ol className="border-t border-line">
                  {project.tech.map((t, n) => (
                    <li key={t} className="flex items-baseline gap-4 border-b border-dashed border-line py-2 text-sm">
                      <span className="font-mono text-xs text-muted">{String(n + 1).padStart(2, '0')}</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ol>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-sm underline decoration-line underline-offset-4 transition hover:decoration-ink"
                  >
                    ▶ play / view project
                  </a>
                ) : (
                  <p className="mt-8 font-mono text-xs text-muted">[ remastering · link coming soon ]</p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
