import { catalogNo, type Project } from '../data'
import { Disc, JewelCase } from './CD'

interface Props {
  project: Project
  index: number
  /** slide the disc out to the left instead of the right */
  flip?: boolean
  /** keep the disc slid out instead of only on hover */
  open?: boolean
  className?: string
}

/** A project's jewel case with its disc peeking out (further on hover). */
export default function ProjectAlbum({ project, index, flip = false, open = false, className = '' }: Props) {
  const out = flip ? '-translate-x-[38%]' : 'translate-x-[38%]'
  const peek = flip
    ? '-translate-x-[14%] group-hover:-translate-x-[38%]'
    : 'translate-x-[14%] group-hover:translate-x-[38%]'

  return (
    <div className={`relative ${className}`}>
      <Disc
        spin="fast"
        finish={project.disc}
        className={`absolute top-[4%] left-[4%] w-[92%] transition-transform duration-500 ease-out ${open ? out : peek}`}
      />
      <JewelCase
        className={`relative transition-transform duration-500 ${
          open ? '' : flip ? 'group-hover:translate-x-[4%]' : 'group-hover:-translate-x-[4%]'
        }`}
        title={project.title}
        subtitle={project.category}
        catalog={`${catalogNo(index)} · ${project.year}`}
        colors={project.cover}
        light={project.coverText === 'light'}
        image={project.image}
      />
    </div>
  )
}
