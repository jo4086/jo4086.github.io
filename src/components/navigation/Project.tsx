import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

export function ProjectNavigation() {
  return (
    <div
      className="flex w-full items-center justify-between gap-4 px-[18px] py-4 sm:px-8"
      data-layout-navigation
    >
      <Link
        className="inline-flex items-center gap-2 text-sm font-bold text-accent-deep hover:underline"
        to="/projects"
      >
        <ArrowLeft size={16} aria-hidden="true" /> 프로젝트 목록
      </Link>
      <Link className="text-sm font-extrabold tracking-[-.05em]" to="/" aria-label="JO4086 홈">
        JO4086<span className="text-accent">.</span>
      </Link>
    </div>
  )
}
