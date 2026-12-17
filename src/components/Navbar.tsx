import { Link } from 'react-router-dom'
import { profile } from '../data'

// section links point at the home page so they also work from a project page
const SECTIONS = [
  { hash: '#about', label: 'about' },
  { hash: '#projects', label: 'projects' },
  { hash: '#contact', label: 'contact' },
]

const LINK = 'underline-offset-4 transition-colors hover:text-ink hover:underline'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-dashed border-line bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link to={{ pathname: '/', hash: '#home' }} className="group flex items-center gap-2.5">
          <img
            src="/lily.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-full object-cover ring-1 ring-ink/15 transition-transform duration-500 group-hover:rotate-[20deg]"
          />
          <span className="hidden font-serif text-xl lowercase leading-none sm:inline">{profile.name}</span>
        </Link>

        <ul className="flex items-center gap-4 text-sm text-ink/80 sm:gap-7">
          {SECTIONS.slice(0, 2).map(({ hash, label }) => (
            <li key={label}>
              <Link to={{ pathname: '/', hash }} className={LINK}>
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
              resume
            </a>
          </li>
          <li>
            <Link to={{ pathname: '/', hash: SECTIONS[2].hash }} className={LINK}>
              {SECTIONS[2].label}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
