import { expect, test } from '@playwright/test'

for (const project of [
  {
    slug: 'maple-insight',
    title: 'Maple Insight',
    sourceTitle: '프로젝트 분석 문서',
    sourceUrl: 'https://github.com/jo4086/maple-insight/blob/main/docs/portfolio/README.md',
  },
  {
    slug: 'codex-workspace',
    title: 'Codex Workspace',
    sourceTitle: '프로젝트 분석 문서',
    sourceUrl: 'https://github.com/jo4086/codex-workspace/blob/main/docs/portfolio/README.md',
  },
  {
    slug: 'skill-benchmark',
    title: 'Skill Benchmark',
    sourceTitle: 'Skill Benchmark 포트폴리오',
    sourceUrl:
      'https://github.com/jo4086/jo4086.github.io/blob/main/docs/portfolio/skill-benchmark/README.md',
  },
]) {
  test(`${project.title} 상세 페이지에서 흐름과 목차를 읽는다`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto(`/#/projects/${project.slug}`)
    await expect(page.getByRole('heading', { name: project.title, exact: true })).toBeVisible()
    await expect(page.getByRole('navigation', { name: '주요 메뉴' })).toHaveCount(0)
    await expect(page.getByRole('heading', { name: '어떻게 만들었나요?' })).toBeVisible()
    await expect(page.getByRole('heading', { name: '지금 어디까지 왔나요?' })).toBeVisible()
    if (project.slug === 'maple-insight') {
      await expect(
        page.getByRole('heading', { name: '왜 Electron을 별도 앱으로 만들었나요?' }),
      ).toBeVisible()
      await expect(page.getByText('스킬 아이콘 추출·표시')).toBeVisible()
      const diagram = page.getByRole('img', { name: /웹 관리자는 사이트 운영/ })
      await expect(diagram).toHaveJSProperty('complete', true)
      expect(
        await diagram.evaluate((image) => (image as HTMLImageElement).naturalWidth),
      ).toBeGreaterThan(0)
    }
    await expect(page.getByRole('link', { name: project.sourceTitle })).toHaveAttribute(
      'href',
      project.sourceUrl,
    )

    if (test.info().project.name === 'mobile-chromium') {
      await page.locator('summary').filter({ hasText: '이 페이지의 목차' }).click()
    }
    await page
      .getByRole('navigation', { name: '프로젝트 목차' })
      .getByRole('button', { name: '구조 이해하기' })
      .click()
    await expect(page.locator('#architecture')).toBeFocused()

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(hasHorizontalOverflow).toBe(false)
    expect(errors).toEqual([])

    await page.screenshot({
      path: `screenshots/playwright/${test.info().project.name}-${project.slug}.png`,
      fullPage: true,
    })
  })
}

test('프로젝트 목록에서 Skill Benchmark를 기술로 필터링하고 연다', async ({ page }) => {
  await page.goto('/#/projects')
  await page.getByRole('button', { name: 'Promptfoo' }).click()
  await expect(page.getByRole('heading', { name: 'Skill Benchmark' })).toBeVisible()
  await page.screenshot({
    path: `screenshots/playwright/${test.info().project.name}-skill-benchmark-project-card.png`,
    fullPage: true,
  })
  await page.getByRole('link', { name: 'Skill Benchmark', exact: true }).click()
  await expect(page).toHaveURL(/#\/projects\/skill-benchmark$/)
  await expect(page.getByRole('heading', { name: 'Skill Benchmark', exact: true })).toBeVisible()
})

test('홈에서 포트폴리오 PDF를 내려받을 수 있다', async ({ page }) => {
  await page.goto('/#/')
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: '포트폴리오 PDF' }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe('portfolio.pdf')
  expect(await file.failure()).toBeNull()
})
