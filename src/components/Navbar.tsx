import { profile } from '../data'
import { Disc } from './CD'

const LINKS = [
  { href: '#about', label: 'about' },
  { href: '#projects', label: 'projects' },
  { href: profile.resumeUrl, label: 'resume', external: true },
  { href: '#contact', label: 'contact' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-dashed border-line bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#home" className="group flex items-center gap-2.5">
          <Disc spin={false} className="w-6 transition-transform duration-700 group-hover:rotate-180" />
          <span className="hidden font-serif text-xl lowercase leading-none sm:inline">{profile.name}</span>
        </a>

        <ul className="flex items-center gap-4 text-sm text-ink/80 sm:gap-7">
          {LINKS.map(({ href, label, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
