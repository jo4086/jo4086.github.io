import { NavLink } from 'react-router'

const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
]

export function GlobalNavigation() {
  return (
    <div
      className="flex min-h-[76px] w-full items-center gap-9 px-[18px] sm:px-8 max-[680px]:flex-wrap max-[680px]:justify-between max-[680px]:gap-0 max-[680px]:pt-3"
      data-layout-navigation
    >
      <NavLink
        to="/"
        className="inline-flex items-center gap-2 whitespace-nowrap text-xl font-extrabold tracking-[-.06em] text-ink max-[680px]:text-lg"
        aria-label="JO4086 홈"
      >
        <img
          className="h-7 w-7 shrink-0 max-[680px]:h-6 max-[680px]:w-6"
          src="/favicon-96x96.png"
          width="28"
          height="28"
          alt=""
          aria-hidden="true"
        />
        <span>
          JO4086<span className="text-accent">.</span>
        </span>
      </NavLink>
      <nav
        className="mx-auto flex h-[76px] items-center gap-9 max-[680px]:order-3 max-[680px]:m-0 max-[680px]:h-[42px] max-[680px]:w-full max-[680px]:justify-between max-[680px]:gap-3"
        aria-label="주요 메뉴"
      >
        {navigation.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `inline-flex h-full items-center border-b-2 text-sm font-semibold max-[680px]:text-xs ${isActive ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <a
        className="whitespace-nowrap rounded-lg border border-line px-3.5 py-2 text-[13px] font-bold text-accent-deep hover:bg-soft max-[680px]:px-2.5 max-[680px]:py-1.5 max-[680px]:text-[11px]"
        href="https://github.com/jo4086"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub 프로필, 새 탭"
      >
        GitHub ↗
      </a>
    </div>
  )
}
