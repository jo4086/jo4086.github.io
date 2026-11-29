const sections = [
  { id: 'overview', label: '한눈에 보기' },
  { id: 'problem', label: '풀려는 문제' },
  { id: 'process', label: '만든 방식' },
  { id: 'architecture', label: '구조 이해하기' },
  { id: 'flow', label: '작업 흐름' },
  { id: 'status', label: '현재 결과' },
  { id: 'sources', label: '더 읽기' },
]

interface TocProps {
  onSelect?: () => void
}

export function Toc({ onSelect }: TocProps) {
  function goToSection(id: string) {
    const section = document.getElementById(id)
    section?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    section?.focus({ preventScroll: true })
  }

  return (
    <ol className="space-y-1">
      {sections.map((section, index) => (
        <li key={section.id}>
          <button
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-semibold text-muted hover:bg-soft hover:text-accent-deep"
            type="button"
            onClick={() => {
              goToSection(section.id)
              onSelect?.()
            }}
          >
            <span className="w-5 text-[10px] font-bold tabular-nums text-accent">
              {String(index + 1).padStart(2, '0')}
            </span>
            {section.label}
          </button>
        </li>
      ))}
    </ol>
  )
}
