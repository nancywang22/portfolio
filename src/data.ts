// Edit this file to update the content of the site.

import type { DiscFinish } from './components/CD'

export interface StackGroup {
  /** e.g. 'frontend' */
  label: string
  items: string[]
}

export interface Project {
  /** URL slug: /projects/<slug> */
  slug: string
  title: string
  category: string
  /** One line, shown under the title */
  tagline: string
  /** A short paragraph, shown on the home page card */
  description: string
  /** Tech stack, shown as a tracklist on the project page */
  stack: StackGroup[]
  /** Bullet points for the project page. Wrap words in **double asterisks** to bold them. */
  highlights: string[]
  /** Leave out to show the project without a link */
  link?: string
  year: string
  /** Two colors used for the album-cover art */
  cover: [string, string]
  /** Cover text color: 'dark' (default) or 'light' for dark covers */
  coverText?: 'dark' | 'light'
  /** Disc surface that slides out of the case */
  disc?: DiscFinish
  /** Optional screenshot placed in /public, e.g. '/projects/one.png' */
  image?: string
  /** Optional app screenshot for the project page, placed in /public */
  screenshot?: string
}

export interface Album {
  title: string
  artist: string
  year: number
  cover: string
}

export const profile = {
  name: 'Nancy Wang',
  status: 'cs & statistics @ uc davis',
  tagline:
    'Full-stack software engineer and CS & Statistics student at UC Davis, building products people actually use.',
  resumeUrl: '/resume.pdf',
  email: 'nancywang28974@gmail.com',
  github: 'https://github.com/nancywang22',
  linkedin: 'https://www.linkedin.com/in/nancywang22',
}

/** My top albums from stats.fm (past 4 weeks). https://stats.fm/nanwan22/albums?range=weeks */
export const nowSpinning: Album[] = [
  {
    title: 'Preacher’s Daughter',
    artist: 'Ethel Cain',
    year: 2022,
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/a7/ed/58/a7ed5868-e006-c8cb-5283-e138ea399701/5056167172390_1.jpg/300x300bb.jpg',
  },
  {
    title: 'U',
    artist: 'underscores',
    year: 2026,
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/34/e9/68/34e9680c-152b-9fc6-07e7-8f253e76d8f2/810090098852_Cover.jpg/300x300bb.jpg',
  },
  {
    title: "Who's the Clown?",
    artist: 'Audrey Hobert',
    year: 2025,
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4f/22/e9/4f22e913-135c-4381-71e6-943166042ac0/196873025001.jpg/300x300bb.jpg',
  },
  {
    title: 'Fell Asleep in the Sun',
    artist: 'After',
    year: 2026,
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d5/c7/a4/d5c7a485-2ebc-5cbe-665f-77dfbb0d1cb7/823375232124_Cover.jpg/300x300bb.jpg',
  },
  {
    title: 'Pylon',
    artist: 'beabadoobee',
    year: 2026,
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/24/84/6824844d-3f59-2816-e083-f5d49c994ff1/198704876615_Cover.jpg/300x300bb.jpg',
  },
]

export const about = {
  paragraphs: [
    "I'm interested in full-stack development and the technology behind how people discover music.",
  ],
  /** Shown as a numbered list in the "track record" card */
  facts: [
    { label: 'Studying', value: "CS & Statistics, UC Davis '28" },
    { label: 'Building', value: 'Moober @ AggieWorks' },
    { label: 'Interning', value: 'Software Engineering @ Hoost' },
  ],
}

export const projects: Project[] = [
  {
    slug: 'moober',
    title: 'Moober',
    category: 'full-stack · aggieworks',
    tagline: 'Carpooling and Uber-splitting for UC Davis students.',
    description:
      'A carpool platform for UC Davis students with 2,000+ users. I own ride requests end to end and built the ride matching that pairs riders with drivers.',
    stack: [
      { label: 'frontend', items: ['React', 'Next.js'] },
      { label: 'backend', items: ['REST APIs', 'PostgreSQL', 'Twilio', 'Resend'] },
      { label: 'infra & tools', items: ['Docker', 'Cloudflare', 'GitHub Actions', 'Postman'] },
    ],
    highlights: [
      'Develop full-stack features for a carpool platform with **2,000+ users**, deployed to Cloudflare through **GitHub Actions CI/CD**',
      'Own ride requests **end to end**: REST APIs, PostgreSQL data models, and auth workflows, tested in Postman',
      'Engineered ride matching on **location, price, and availability**, with automated **Twilio SMS** and **Resend email** alerts',
      'Shipped code-reviewed features over Agile sprints, contributing to **266% weekly-active-user growth**',
    ],
    link: 'https://mooberdavis.com',
    year: '2026',
    cover: ['#4758f4', '#8aa9fc'],
    coverText: 'light',
    disc: 'blue',
    screenshot: '/projects/moober/screenshot.webp',
  },
  {
    slug: 'concert-connections',
    title: 'Concert Connections',
    category: 'full-stack · social',
    tagline: "A social log for the concerts you've been to.",
    description:
      "A social app for music fans to log the concerts they've been to, share photos and captions from the show, and browse everyone else's concert memories.",
    stack: [
      { label: 'frontend', items: ['React', 'TypeScript', 'React Router'] },
      { label: 'backend', items: ['Node.js', 'Express', 'JWT auth'] },
      { label: 'database', items: ['MongoDB Atlas'] },
    ],
    highlights: [
      'Built a full-stack **React + Express** app backed by **MongoDB Atlas**',
      'Implemented email and password accounts with **JWT-based authentication**',
      'Concert logging flow: **search for an artist**, pick the show by city, date, and venue, then post an optional photo and caption',
      'A main **feed of posts** from other fans, showing concert details, photos, captions, and usernames',
    ],
    // no link yet: being fixed up
    year: '2026',
    cover: ['#fbf9f5', '#ede6d9'],
    disc: 'cream',
  },
]

/** Catalog number shown on covers, e.g. NW-001 */
export const catalogNo = (index: number) => `NW-${String(index + 1).padStart(3, '0')}`
