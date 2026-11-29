import { expect, test } from '@playwright/test'

const sharedLayoutPaths = [
  '/',
  '/projects',
  '/projects/portfolio-blog',
  '/projects/maple-insight',
  '/blog',
  '/blog/site-architecture',
]

test('데스크톱의 외부 영역은 전체 폭, 내부 콘텐츠는 1440px 경계를 사용한다', async ({ page }) => {
  test.skip(test.info().project.name !== 'chromium', '데스크톱 레이아웃 수치 검증')
  await page.setViewportSize({ width: 1600, height: 900 })

  for (const path of sharedLayoutPaths) {
    await page.goto(`/#${path}`)

    const root = page.locator('[data-layout-root]')
    const header = page.locator('header[data-layout-region]')
    const navigation = page.locator('[data-layout-navigation]')
    const outlet = page.locator('[data-layout-outlet]')
    const main = page.locator('main[data-page-shell]')
    const footer = page.locator('footer[data-layout-region]')
    const footerContent = page.locator('[data-layout-footer]')
    await expect(main).toBeVisible()

    const [rootBox, headerBox, navigationBox, outletBox, mainBox, footerBox, footerContentBox] =
      await Promise.all([
        root.boundingBox(),
        header.boundingBox(),
        navigation.boundingBox(),
        outlet.boundingBox(),
        main.boundingBox(),
        footer.boundingBox(),
        footerContent.boundingBox(),
      ])

    expect(rootBox).not.toBeNull()
    expect(headerBox).not.toBeNull()
    expect(navigationBox).not.toBeNull()
    expect(outletBox).not.toBeNull()
    expect(mainBox).not.toBeNull()
    expect(footerBox).not.toBeNull()
    expect(footerContentBox).not.toBeNull()
    expect(rootBox!.width).toBeCloseTo(1600, 0)
    expect(headerBox!.width).toBeCloseTo(rootBox!.width, 0)
    expect(footerBox!.width).toBeCloseTo(rootBox!.width, 0)
    expect(navigationBox!.width).toBeCloseTo(1440, 0)
    expect(outletBox!.width).toBeCloseTo(1440, 0)
    expect(mainBox!.width).toBeCloseTo(1440, 0)
    expect(footerContentBox!.width).toBeCloseTo(1440, 0)
    expect(navigationBox!.x).toBeCloseTo(outletBox!.x, 0)
    expect(mainBox!.x).toBeCloseTo(outletBox!.x, 0)
    expect(footerContentBox!.x).toBeCloseTo(outletBox!.x, 0)

    const [navigationPadding, mainPadding, footerPadding] = await Promise.all([
      navigation.evaluate((element) => getComputedStyle(element).paddingLeft),
      main.evaluate((element) => getComputedStyle(element).paddingLeft),
      footerContent.evaluate((element) => getComputedStyle(element).paddingLeft),
    ])
    expect(navigationPadding).toBe('32px')
    expect(mainPadding).toBe(navigationPadding)
    expect(footerPadding).toBe(navigationPadding)
  }
})

test('모바일의 공통 레이아웃과 404 화면에는 가로 넘침이 없다', async ({ page }) => {
  test.skip(test.info().project.name !== 'mobile-chromium', '모바일 레이아웃 검증')

  for (const path of [...sharedLayoutPaths, '/missing-page']) {
    await page.goto(`/#${path}`)
    await expect(page.locator('main[data-page-shell]')).toBeVisible()
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
      .toBe(true)
  }
})
