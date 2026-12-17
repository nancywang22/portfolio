import { about, profile } from '../data'
import DotArt from './DotArt'
import { SPARKLE } from './dotBitmaps'
import NowSpinning from './NowSpinning'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading side="side a · about" title="about" />

      <div className="grid gap-14 md:grid-cols-[2fr_3fr]">
        {/* photo, framed like a booklet insert */}
        <div>
          <figure className="relative md:sticky md:top-24">
            <DotArt
              art={SPARKLE}
              color="var(--color-pink)"
              seed={6}
              className="absolute -top-5 -right-4 z-10 w-9"
            />
            <div className="border border-line bg-white p-3">
              <img
                src="/nancy.webp"
                alt={profile.name}
                width={534}
                height={1024}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-[50%_18%]"
              />
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[11px] text-muted">
              <span>fig. 2 · me</span>
              <span>davis, ca</span>
            </figcaption>
          </figure>
        </div>

        <div className="space-y-10">
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <NowSpinning />

          {/* quick facts, styled like a tracklist */}
          <aside className="border border-line bg-white p-6">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">track record</p>
            <ol className="divide-y divide-dashed divide-line">
              {about.facts.map((note, i) => (
                <li key={note.label} className="grid grid-cols-[2rem_7rem_1fr] items-baseline gap-x-2 py-2.5">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{note.label}</span>
                  <span className="font-serif text-lg leading-tight">{note.value}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  )
}
