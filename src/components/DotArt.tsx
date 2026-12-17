/**
 * Dot-matrix pixel art. Each `#` in the bitmap becomes a small square dot,
 * with a few dots knocked out so it looks printed rather than perfect.
 */

/** small deterministic hash so the "missing" dots stay put between renders */
function noise(x: number, y: number, seed: number) {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453
  return n - Math.floor(n)
}

interface Props {
  art: string[]
  className?: string
  color?: string
  /** fraction of dots to drop for a dithered, printed look */
  drop?: number
  seed?: number
}

export default function DotArt({ art, className = '', color = 'currentColor', drop = 0.12, seed = 1 }: Props) {
  const rows = art.length
  const cols = Math.max(...art.map((r) => r.length))
  const dots: { x: number; y: number; o: number }[] = []

  art.forEach((row, y) => {
    ;[...row].forEach((ch, x) => {
      if (ch !== '#') return
      const r = noise(x, y, seed)
      if (r < drop) return
      dots.push({ x, y, o: r < drop * 2.5 ? 0.45 : 1 })
    })
  })

  return (
    <svg viewBox={`0 0 ${cols} ${rows}`} className={className} fill={color} aria-hidden="true">
      {dots.map(({ x, y, o }) => (
        <rect key={`${x}-${y}`} x={x + 0.18} y={y + 0.18} width={0.64} height={0.64} opacity={o} />
      ))}
    </svg>
  )
}
