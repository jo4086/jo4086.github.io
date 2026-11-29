현재 레이아웃들이 통일되지 않아서 불안정해

| 위치           | Header | Main   |
| -------------- | ------ | ------ |
| Home           | 1280px | 1160px |
| Project Detail | 1380px | 1380px |
| Blog List      | 1280px | 1380px |
| Blog Detail    | 1280px | 1500px |

src/layouts/RootLayout.tsx << 이 최상위 레이아웃으로 써서 1440px을 width의 최대치로 설정
