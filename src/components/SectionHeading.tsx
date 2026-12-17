import DotArt from './DotArt'
import { PLUS, TWINKLE } from './dotBitmaps'

interface Props {
  side: string
  title: string
}

export function Bracket({ children, dot }: { children: React.ReactNode; dot?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
      {dot && <DotArt art={PLUS} drop={0} color="var(--color-pink)" className="w-2" />}[ {children} ]
    </span>
  )
}

export default function SectionHeading({ side, title }: Props) {
  return (
    <div className="mb-12 flex items-end justify-between gap-6 border-b border-line pb-4">
      <h2 className="flex items-start gap-2 font-serif text-3xl sm:text-4xl">
        {title}
        <DotArt art={TWINKLE} drop={0} color="var(--color-pink)" className="mt-1 w-3" />
      </h2>
      <span className="mb-1.5 shrink-0">
        <Bracket>{side}</Bracket>
      </span>
    </div>
  )
}
