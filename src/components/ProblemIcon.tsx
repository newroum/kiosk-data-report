import type { ReactNode } from 'react'

// 키오스크 스무 대 점검의 항목마다 붙이는 선 아이콘(12/30 Rom: 키오스크 그림은 빼고 아이콘만).
// Opening.tsx의 FOUND와 같은 순서: 글자 크기, 꺼진 소리, 전화기, 높이, 외국어(지구본 앞에 말풍선, 12/30 Rom)
// 눈에 같은 크기와 굵기로 보이게 보정했습니다(12/30 Rom): 폭과 높이는 24칸 가운데 15~20칸,
// 선이 성긴 스피커와 화살표는 조금 굵게(1.6), 선이 촘촘한 외국어는 가늘게(1.25). 글자(10%), 전화기(19%), 화살표(13%)는 커 보여서 줄임
const ICONS: ReactNode[] = [
  <path key="text" strokeWidth="1.67" transform="translate(1.2 1.2) scale(.9)" d="M2.5 7.25V4h12v3.25M8.5 4v16M5.75 20h5.5M14.5 13.75V12h7v1.75M18 12v8M16.25 20h3.5" />,
  <path key="voice" strokeWidth="1.6" d="M11.5 4L6.75 8.25H2.5v7.5h4.25L11.5 20zM16 9.25l5.5 5.5M21.5 9.25L16 14.75" />,
  <path key="call" strokeWidth="1.86" transform="translate(2.31 2.31) scale(.8075)" d="M21.25 16.6v2.9a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 2.5 4.95 2 2 0 0 1 4.5 2.75h2.9a2 2 0 0 1 2 1.7c.1.9.35 1.85.65 2.7a2 2 0 0 1-.45 2.1L8.4 10.45a14.4 14.4 0 0 0 5.15 5.15l1.2-1.2a2 2 0 0 1 2.1-.45c.85.3 1.8.55 2.7.65a2 2 0 0 1 1.7 2z" />,
  // 가로선은 화살표보다 굵어 보여서 조금 얇게(1.4)
  <g key="height" transform="translate(1.56 1.56) scale(.87)">
    <path strokeWidth="1.61" d="M3.5 3.25h17" />
    <path strokeWidth="1.78" d="M12 21V8M5.75 14L12 7.75 18.25 14" />
  </g>,
  <path key="words" strokeWidth="1.3" transform="translate(.6 .4) scale(.95)" d="M7.75 11.25A7 7 0 1 1 14 15.98M11.3 11.25A3.1 7 0 0 1 14.5 2A3.1 7 0 0 1 14.5 16M8.05 6.5h12.9M4 11.25h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7.5L4.25 22v-2.75H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM5.5 15.25h5" />,
]

export function ProblemIcon({ n }: { n: number }) {
  return (
    <svg className="picon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[n]}
    </svg>
  )
}
