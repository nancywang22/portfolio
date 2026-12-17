import { profile } from '../data'
import { Disc, JewelCase } from './CD'
import DotArt from './DotArt'
import { BEAMED_NOTES, EIGHTH_NOTE, PLUS, SPARKLE, TWINKLE } from './dotBitmaps'
import { Bracket } from './SectionHeading'

export default function Hero() {
  return (
    <section id="home" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid min-h-[calc(100svh-4.5rem)] items-center gap-16 py-20 md:grid-cols-[1.1fr_1fr]">
        <div>
          <Bracket dot>{profile.status}</Bracket>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">{profile.tagline}</p>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm">
            <a
              href="#projects"
              className="rounded-full bg-ink px-5 py-2.5 font-medium text-paper transition hover:bg-ink/85"
            >
              selected works →
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-4 transition hover:decoration-ink"
            >
              resume
            </a>
          </div>
        </div>

        {/* jewel case with the disc sliding out, plus dot-matrix doodles */}
        <div className="relative mx-auto w-full max-w-[26rem]">
          <DotArt
            art={BEAMED_NOTES}
            color="var(--color-pink)"
            seed={3}
            className="absolute -top-16 left-[2%] w-20 animate-[float_7s_ease-in-out_infinite]"
          />
          <DotArt art={SPARKLE} seed={5} className="absolute -top-20 left-[42%] w-9 text-ink/80" />
          <DotArt art={TWINKLE} drop={0} className="absolute -top-6 right-[14%] w-4 text-ink/70" />
          <DotArt art={PLUS} drop={0} color="var(--color-pink)" className="absolute top-[38%] -left-6 w-2.5" />

          <div className="relative w-[68%]">
            <Disc className="absolute top-[4%] left-[42%] w-[92%]" />
            <JewelCase
              className="relative"
              title="the collection"
              subtitle="cds, code & favorites"
              catalog="shelf no. 001"
              colors={['#f3f1ec', '#f6e3ec']}
            />
          </div>

          <DotArt
            art={EIGHTH_NOTE}
            seed={9}
            className="absolute -bottom-10 right-[4%] w-11 text-ink/85 animate-[float_9s_ease-in-out_infinite]"
          />
          <DotArt art={SPARKLE} seed={2} color="var(--color-pink)" className="absolute -bottom-16 left-[30%] w-7" />
          <DotArt art={TWINKLE} drop={0} color="var(--color-pink)" className="absolute bottom-[30%] -right-2 w-3" />
          <p className="mt-6 font-mono text-[11px] text-muted">fig. 1 · from my shelf</p>
        </div>
      </div>
    </section>
  )
}
