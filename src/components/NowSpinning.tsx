import { useState } from 'react'
import { nowSpinning } from '../data'
import { Disc } from './CD'

const pad = (n: number) => String(n).padStart(2, '0')

/** A little CD-player card that cycles through my top albums. */
export default function NowSpinning() {
  // keep the previous cover underneath so the new one fades in over it
  const [{ i, prev }, setView] = useState({ i: 0, prev: 0 })
  const [playing, setPlaying] = useState(true)
  const total = nowSpinning.length
  if (total === 0) return null

  const album = nowSpinning[i]
  const go = (step: number) => setView((v) => ({ prev: v.i, i: (v.i + step + total) % total }))

  return (
    <div className="border border-line bg-card p-5">
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span>now spinning</span>
        <span>
          trk {pad(i + 1)} / {pad(total)}
        </span>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative w-24 shrink-0">
          <Disc finish="silver" spin={playing ? 'fast' : false} className="absolute top-[4%] left-[34%] w-[92%]" />
          {prev !== i && (
            <img
              src={nowSpinning[prev].cover}
              alt=""
              aria-hidden="true"
              width={96}
              height={96}
              className="absolute inset-0 aspect-square w-full rounded-[2px] object-cover"
            />
          )}
          <img
            key={album.cover}
            src={album.cover}
            alt={`${album.title} cover`}
            width={96}
            height={96}
            className="relative aspect-square w-full animate-fade rounded-[2px] object-cover shadow-md ring-1 ring-ink/10"
          />
        </div>
        <div key={album.title} className="min-w-0 animate-fadein pl-8">
          <p className="truncate font-serif text-2xl leading-tight">{album.title}</p>
          <p className="truncate text-sm text-ink/75">{album.artist}</p>
          <p className="font-mono text-[11px] text-muted">{album.year}</p>
        </div>
      </div>

      {/* progress bar doubles as the timer: when it fills, the next album loads */}
      <div className="mt-5 h-px w-full bg-line">
        <div
          key={i}
          onAnimationEnd={() => go(1)}
          className="h-px bg-ink animate-[progress_10s_linear_forwards]"
          style={{ animationPlayState: playing ? 'running' : 'paused' }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1 font-mono text-xs">
          <button type="button" onClick={() => go(-1)} aria-label="Previous album" className="px-1.5 py-1 hover:text-muted">
            ⏮
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause' : 'Play'}
            className="w-7 px-1.5 py-1 hover:text-muted"
          >
            {playing ? '❚❚' : '▶'}
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next album" className="px-1.5 py-1 hover:text-muted">
            ⏭
          </button>
        </div>
        <a
          href="https://stats.fm/nanwan22/albums?range=weeks"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-muted underline-offset-4 hover:underline"
        >
          my top albums · past 4 weeks
        </a>
      </div>
    </div>
  )
}
