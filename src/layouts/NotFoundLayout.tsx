import { Suspense } from 'react'
import { Outlet } from 'react-router'

export function NotFoundLayout() {
  return (
    <div className="min-h-screen w-full" data-layout-root>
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
  )
}
