import { Fragment, useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { catalogNo, projects } from '../data'
import DotArt from '../components/DotArt'
import { SPARKLE, TWINKLE } from '../components/dotBitmaps'
import ProjectAlbum from '../components/ProjectAlbum'
import { Bracket } from '../components/SectionHeading'

const pad = (n: number) => String(n).padStart(2, '0')

/** Turns **bold** markers in a highlight into <strong> text. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useEffect(() => {
    if (project) document.title = `${project.title} · Nancy Wang`
    return () => {
      document.title = 'Nancy Wang · Portfolio'
    }
  }, [project])

  if (!project) return <Navigate to="/" replace />

  const next = projects[(index + 1) % projects.length]
  const nextIndex = (index + 1) % projects.length
  // running track numbers across discs: disc 2 picks up where disc 1 left off
  const firstTrack = project.stack.map((_, d) =>
    project.stack.slice(0, d).reduce((sum, g) => sum + g.items.length, 1),
  )

  return (
    <article className="mx-auto max-w-6xl px-5 pt-10 pb-24 sm:px-8">
      <Link
        to={{ pathname: '/', hash: '#projects' }}
        className="font-mono text-xs text-muted underline-offset-4 hover:text-ink hover:underline"
      >
        ← back to the shelf
      </Link>

      {/* header: the case, wide open */}
      <header className="mt-10 grid items-center gap-14 border-b border-line pb-16 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-36">
        <div className="relative w-full max-w-[14rem] sm:max-w-[18rem] md:max-w-none">
          <DotArt art={SPARKLE} seed={8} color="var(--color-pink)" className="absolute -top-10 -left-6 w-8" />
          <DotArt art={TWINKLE} drop={0} className="absolute -bottom-8 left-[40%] w-4 text-ink/70" />
          <ProjectAlbum project={project} index={index} open />
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4">
            <Bracket>{project.category}</Bracket>
            <span className="font-mono text-xs text-muted">
              {catalogNo(index)} · {project.year}
            </span>
          </div>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05] sm:text-6xl">{project.title}</h1>
          <p className="mt-4 text-xl text-ink/80">{project.tagline}</p>
          <p className="mt-5 leading-relaxed text-ink/70">{project.description}</p>

          <div className="mt-8">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-ink/85"
              >
                ▶ visit project ↗
              </a>
            ) : (
              <p className="font-mono text-xs text-muted">{project.linkNote ?? '[ remastering · link coming soon ]'}</p>
            )}
          </div>
        </div>
      </header>

      {project.screenshot && (
        <figure className="mt-16">
          <div
            className="overflow-hidden rounded-sm border border-line px-[4%] py-[5%]"
            style={{ background: `linear-gradient(140deg, ${project.cover[0]}33, ${project.cover[1]}40)` }}
          >
            <img
              src={project.screenshot}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className={`mx-auto w-full ${project.screenshotTall ? 'max-w-sm shadow-[0_12px_30px_-12px_rgb(37_40_31/0.45)]' : 'max-w-4xl'}`}
            />
          </div>
          <figcaption className="mt-3 flex justify-between font-mono text-[11px] text-muted">
            <span>fig. 1 · the app</span>
            {project.screenshotNote ? (
              <span>{project.screenshotNote}</span>
            ) : (
              project.link && <span>{project.link.replace(/^https?:\/\//, '')}</span>
            )}
          </figcaption>
        </figure>
      )}

      {/* tracklist + highlights */}
      <div className="grid gap-16 pt-20 md:grid-cols-2 md:gap-20">
        <section>
          <h2 className="font-serif text-3xl">tracklist</h2>
          <p className="mt-1 font-mono text-[11px] text-muted">the tech stack, by disc</p>

          <div className="mt-8 space-y-8">
            {project.stack.map((group, d) => (
              <div key={group.label}>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  disc {d + 1} · {group.label}
                </p>
                <ol className="border-t border-line">
                  {group.items.map((item, t) => (
                    <li key={item} className="flex items-baseline gap-4 border-b border-dashed border-line py-2.5">
                      <span className="font-mono text-xs text-muted">{pad(firstTrack[d] + t)}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">highlights</h2>
          <p className="mt-1 font-mono text-[11px] text-muted">what i built</p>

          <ol className="mt-8 space-y-6">
            {project.highlights.map((h, i) => (
              <li key={h} className="grid grid-cols-[2rem_1fr] gap-2 leading-relaxed text-ink/75">
                <span className="pt-1 font-mono text-xs text-pink">{pad(i + 1)}</span>
                <span>
                  <Rich text={h} />
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* next */}
      {next.slug !== project.slug && (
        <Link
          to={`/projects/${next.slug}`}
          className="group mt-24 flex items-center justify-between border-t border-line pt-8"
        >
          <span className="font-mono text-xs text-muted">next track · {catalogNo(nextIndex)}</span>
          <span className="font-serif text-2xl transition-transform group-hover:translate-x-1 sm:text-3xl">
            {next.title} →
          </span>
        </Link>
      )}
    </article>
  )
}
