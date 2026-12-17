// Edit this file to update the content of the site.

export interface Project {
  title: string
  category: string
  description: string
  tech: string[]
  /** Leave out to show the project without a link */
  link?: string
  year: string
  /** Two colors used for the album-cover art */
  cover: [string, string]
  /** Optional screenshot placed in /public, e.g. '/projects/one.png' */
  image?: string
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
    'Full-stack software engineer and CS & Statistics student at UC Davis. I build products people actually use, and I care about the details the way I care about a good tracklist.',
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
    "I'm a software engineer studying Computer Science & Statistics (Statistical Data Science track) at UC Davis. I build full-stack features for Moober at AggieWorks, a carpool platform with 2,000+ users, and I'm a software engineering intern at Hoost.",
    "I like owning things end to end, from REST APIs and Postgres data models to the parts of the UI people actually touch. Outside of code, I'm always listening to something, and I collect CDs. Ask me what's on repeat; the player below is a good place to start.",
  ],
  /** Shown as a numbered list in the "track record" card */
  facts: [
    { label: 'Studying', value: "CS & Statistics, UC Davis '28" },
    { label: 'Building', value: 'Moober @ AggieWorks' },
    { label: 'Interning', value: 'Software Engineering @ Hoost' },
    { label: 'Also at', value: 'IT @ UC Davis Institute of the Environment' },
    { label: 'Go-to stack', value: 'React · Next.js · TypeScript · Python' },
  ],
}

export const projects: Project[] = [
  {
    title: 'Moober',
    category: 'full-stack · aggieworks',
    description:
      'A carpool platform for UC Davis students with 2,000+ users. I own ride requests end to end (REST APIs, PostgreSQL data models, and auth) and built ride matching on location, price, and availability, with automated Twilio SMS and Resend email alerts. My features shipped over Agile sprints as weekly active users grew 266%.',
    tech: ['React', 'Next.js', 'PostgreSQL', 'Docker', 'Twilio', 'Cloudflare'],
    link: 'https://mooberdavis.com',
    year: '2026',
    cover: ['#c3e3f5', '#d3efd6'],
  },
  {
    title: 'Concert Connections',
    category: 'full-stack · social',
    description:
      "A social app for music fans to log the concerts they've been to. Search for an artist, pick the show (city, date, and venue), and post a photo and caption, then browse a feed of everyone else's concert memories. Includes email and password accounts with JWT authentication.",
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB Atlas', 'JWT'],
    // no link yet: being fixed up
    year: '2026',
    cover: ['#f6cfe0', '#d8cbf2'],
  },
]
