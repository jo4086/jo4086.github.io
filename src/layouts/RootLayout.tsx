import { Suspense, type ReactNode } from 'react'
import { Outlet } from 'react-router'

interface RootLayoutProps {
  navigation: ReactNode
}

export function RootLayout({ navigation }: RootLayoutProps) {
  return (
    <div className="flex min-h-screen w-full flex-col" data-layout-root>
      <header className="w-full border-b border-line bg-white/95" data-layout-region>
        <div className="mx-auto w-full max-w-[1440px]">{navigation}</div>
      </header>

      <div className="w-full flex-1" data-layout-region>
        <div className="mx-auto w-full max-w-[1440px]" data-layout-outlet>
          <Suspense
            fallback={
              <div className="px-[18px] py-10 text-muted sm:px-8" role="status">
                페이지를 불러오는 중...
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </div>
      </div>

      <footer
        className="mt-auto w-full border-t border-line text-xs text-subtle"
        data-layout-region
      >
        <div
          className="mx-auto flex min-h-[76px] w-full max-w-[1440px] items-center justify-between gap-4 px-[18px] sm:px-8 max-[680px]:min-h-[78px] max-[680px]:flex-col max-[680px]:items-start max-[680px]:justify-center max-[680px]:gap-1"
          data-layout-footer
        >
          <span>© {new Date().getFullYear()} JO4086</span>
          <span>만드는 과정과 배운 점을 기록합니다.</span>
        </div>
      </footer>
    </div>
  )
}
