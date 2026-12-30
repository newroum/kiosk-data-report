import type { ReactNode } from 'react'

// 키오스크 스무 대 점검의 항목마다 붙이는 선 아이콘(12/30 Rom: 키오스크 그림은 빼고 아이콘만).
// Opening.tsx의 FOUND와 같은 순서: 글자 크기, 꺼진 소리, 전화기, 높이, 외국어(ABC 말풍선. 지구본은 와닿지 않는다고 해서 바꿈)
const ICONS: ReactNode[] = [
  <path key="text" d="M2.5 7V4.5h11V7M8 4.5v15M5.5 19.5h5M14.5 13v-1.5h7V13M18 11.5v8M16.5 19.5h3" />,
  <path key="voice" d="M11 5L6.5 9H3v6h3.5l4.5 4zM16 9.5l5 5M21 9.5l-5 5" />,
  <path key="call" d="M21 16.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.4 2.1L8.5 10.6a14 14 0 0 0 5 5l1.2-1.2a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.6 1.9z" />,
  <path key="height" d="M4 3.5h16M12 20.5v-12M7 13l5-5 5 5" />,
  <path key="words" d="M4.5 4h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H11l-4.5 3.5V17h-2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM5.3 13l1.9-5 1.9 5M6 11.4h2.4M11 8v5h1.4a1.4 1.4 0 0 0 0-2.7H11M11 8h1.2a1.15 1.15 0 0 1 0 2.3M18.7 8.8a2.1 2.1 0 0 0-1.4-.8c-1.1 0-1.8 1.1-1.8 2.5s.7 2.5 1.8 2.5a2.1 2.1 0 0 0 1.4-.8" />,
]

export function ProblemIcon({ n }: { n: number }) {
  return (
    <svg className="picon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[n]}
    </svg>
  )
}
