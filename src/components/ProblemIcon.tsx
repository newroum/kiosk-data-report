import type { ReactNode } from 'react'

// 키오스크 스무 대 점검의 항목마다 붙이는 선 아이콘(12/30 Rom: 키오스크 그림은 빼고 아이콘만).
// Opening.tsx의 FOUND와 같은 순서: 글자 크기, 꺼진 소리, 전화기, 높이, 외국어
const ICONS: ReactNode[] = [
  <path key="text" d="M2.5 7V4.5h11V7M8 4.5v15M5.5 19.5h5M14.5 13v-1.5h7V13M18 11.5v8M16.5 19.5h3" />,
  <path key="voice" d="M11 5L6.5 9H3v6h3.5l4.5 4zM16 9.5l5 5M21 9.5l-5 5" />,
  <path key="call" d="M21 16.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.4 2.1L8.5 10.6a14 14 0 0 0 5 5l1.2-1.2a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.6 1.9z" />,
  <path key="height" d="M4 3.5h16M12 20.5v-12M7 13l5-5 5 5" />,
  <path key="words" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z" />,
]

export function ProblemIcon({ n }: { n: number }) {
  return (
    <svg className="picon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[n]}
    </svg>
  )
}
