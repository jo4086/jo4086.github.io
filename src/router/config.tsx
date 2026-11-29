import type { RouteObject } from 'react-router'

import { Navigation } from '../components/navigation'
import { ProjectDetailPage, ProjectsPage } from '../features/portfolio/ProjectPages'
import { ProjectStoryPage } from '../features/portfolio/ProjectStoryPage'
import { NotFoundLayout } from '../layouts/NotFoundLayout'
import { RootLayout } from '../layouts/RootLayout'
import { AboutPage } from '../pages/AboutPage'
import { HomePage } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'

import { BlogDetailPage, BlogListPage } from './lazy-pages'

export const routes: RouteObject[] = [
  {
    element: <RootLayout navigation={<Navigation.Global />} />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'blog', element: <BlogListPage /> },
      { path: 'blog/:slug', element: <BlogDetailPage /> },
      { path: 'about', element: <AboutPage /> },
    ],
  },
  {
    element: <RootLayout navigation={<Navigation.Project />} />,
    children: [
      { path: 'projects/maple-insight', element: <ProjectStoryPage slug="maple-insight" /> },
      { path: 'projects/codex-workspace', element: <ProjectStoryPage slug="codex-workspace" /> },
      { path: 'projects/skill-benchmark', element: <ProjectStoryPage slug="skill-benchmark" /> },
      { path: 'projects/:slug', element: <ProjectDetailPage /> },
    ],
  },
  {
    element: <NotFoundLayout />,
    children: [{ path: '*', element: <NotFoundPage /> }],
  },
]
