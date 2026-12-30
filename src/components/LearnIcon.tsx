import type { ReactNode } from 'react'

// 퀴즈 전에 설명한 도움 기능의 선 아이콘(12/30 Rom: N26처럼 연한 동그라미 안에 얇은 선 하나로).
// Quiz.tsx의 LEARN과 같은 순서: 고대비, 확대 보기, 가+, 높낮이 조절, 직원 호출
// 눈에 같은 크기로 보이게 폭과 높이를 24칸 가운데 16~19칸으로 맞췄습니다.
const ICONS: ReactNode[] = [
  <g key="contrast">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
  </g>,
  <path key="zoom" d="M10.75 4a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5zM15.6 15.6l4.9 4.9M10.75 8v5.5M8 10.75h5.5" />,
  <path key="text" d="M3.5 6.75h6.25c0 4.75-2 8-6.5 10.5M13.25 4.25v15.5M13.25 11.25h2.75M19 4.75v4.5M16.75 7h4.5" />,
  <path key="height" d="M5.5 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM18.5 5v14M16.25 7.25L18.5 5l2.25 2.25M16.25 16.75L18.5 19l2.25-2.25" />,
  <path key="staff" d="M5 16a7 7 0 0 1 14 0zM3.5 19h17M12 9V5.5M10 5.25h4" />,
]

export function LearnIcon({ n }: { n: number }) {
  return (
    <span className="learn__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[n]}
      </svg>
    </span>
  )
}
