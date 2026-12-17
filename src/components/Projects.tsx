import { Link } from 'react-router-dom'
import { projects } from '../data'
import ProjectAlbum from './ProjectAlbum'
import SectionHeading, { Bracket } from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading side="side b · projects" title="selected works" />

      <ol className="space-y-28">
        {projects.map((project, i) => {
          const flip = i % 2 === 1
          const href = `/projects/${project.slug}`
          return (
            <li key={project.slug} className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
              <Link
                to={href}
                aria-label={`Open ${project.title}`}
                className={`group block w-full max-w-sm ${flip ? 'md:order-2 md:justify-self-end' : ''}`}
              >
                <ProjectAlbum project={project} index={i} flip={flip} />
              </Link>

              {/* back cover */}
              <div>
                <div className="flex items-center justify-between">
                  <Bracket>{project.category}</Bracket>
                  <span className="font-mono text-xs text-muted">
                    {project.year}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-lg text-ink/80">{project.tagline}</p>
                <p className="mt-4 leading-relaxed text-ink/70">{project.description}</p>

                <Link
                  to={href}
                  className="mt-8 inline-flex items-center gap-2 text-sm underline decoration-line underline-offset-4 transition hover:decoration-ink"
                >
                  ▶ open the case
                </Link>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
