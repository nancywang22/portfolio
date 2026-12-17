interface DiscProps {
  className?: string
  /** 'slow' idles, 'fast' is for hover states, false stays still */
  spin?: 'slow' | 'fast' | false
}

export function Disc({ className = '', spin = 'slow' }: DiscProps) {
  const spinClass = spin === 'slow' ? 'animate-spin-slow' : spin === 'fast' ? 'animate-spin-fast' : ''
  return (
    <div className={`aspect-square ${className.includes('absolute') ? '' : 'relative'} ${className}`} aria-hidden="true">
      <div className={`cd absolute inset-0 ${spinClass}`}>
        <div className="cd-hub" />
        <div className="cd-hole" />
      </div>
      <div className="cd-glare" />
    </div>
  )
}

interface CoverProps {
  title: string
  subtitle?: string
  catalog?: string
  colors: [string, string]
  image?: string
  className?: string
}

/** An album cover sitting inside a clear jewel case. */
export function JewelCase({ title, subtitle, catalog, colors, image, className = '' }: CoverProps) {
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-[3px] bg-white shadow-[0_20px_50px_-20px_rgb(24_24_27/0.35)] ring-1 ring-ink/10 ${className}`}
    >
      {/* cover art */}
      <div
        className="absolute inset-0 left-[6%] flex flex-col justify-between p-[7%]"
        style={{ background: `linear-gradient(140deg, ${colors[0]}, ${colors[1]})` }}
      >
        {image ? (
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">{catalog}</span>
            <div>
              <p className="font-serif text-[clamp(1.75rem,4vw,2.75rem)] leading-none text-ink">{title}</p>
              {subtitle && <p className="mt-2 font-mono text-[11px] text-ink/60">{subtitle}</p>}
            </div>
          </>
        )}
      </div>
      {/* hinge / spine */}
      <div className="absolute inset-y-0 left-0 w-[6%] border-r border-ink/10 bg-gradient-to-r from-white via-neutral-100 to-white" />
      {/* plastic glare */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.45)_0%,rgb(255_255_255/0)_30%,rgb(255_255_255/0)_70%,rgb(255_255_255/0.2)_100%)]" />
    </div>
  )
}
