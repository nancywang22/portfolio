import { profile } from '../data'
import { Disc } from './CD'
import DotArt from './DotArt'
import { BEAMED_NOTES, SPARKLE } from './dotBitmaps'
import { Bracket } from './SectionHeading'

const LINKS = [
  { label: 'github', href: profile.github },
  { label: 'linkedin', href: profile.linkedin },
  { label: 'resume', href: profile.resumeUrl },
]

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
      <div className="relative overflow-hidden border-t border-line py-24 text-center">
        <Disc className="pointer-events-none absolute -right-24 -bottom-24 w-72 opacity-60 sm:-right-16" />
        <DotArt art={BEAMED_NOTES} color="var(--color-pink)" seed={7} className="absolute top-14 left-[8%] hidden w-16 sm:block" />
        <DotArt art={SPARKLE} seed={4} className="absolute top-12 left-[22%] hidden w-6 text-ink/70 sm:block" />
        <Bracket dot>bonus track · say hello</Bracket>
        <h2 className="mt-5 font-serif text-4xl sm:text-5xl">let&apos;s make something together</h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block border-b border-ink pb-0.5 text-lg transition hover:border-muted hover:text-muted"
        >
          {profile.email}
        </a>
        <ul className="mt-8 flex justify-center gap-8 text-sm text-ink/80">
          {LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-ink hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
