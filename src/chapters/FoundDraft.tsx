import type { ReactNode } from 'react'

// 시안(12/30 Rom: 점 그래프가 평면적임). 주소 끝에 ?found=a, b, c를 붙였을 때만 보입니다.
// a 키오스크 모양 / b 두께 있는 점 / c 항목마다 그림. 하나를 정하면 나머지는 지웁니다.
export type FoundView = 'a' | 'b' | 'c' | ''
const asked = new URLSearchParams(window.location.search).get('found') ?? ''
export const foundView = (['a', 'b', 'c'].includes(asked) ? asked : '') as FoundView

const ON = { front: '#274029', side: '#152618', top: '#4d6a50', screen: '#ffd84a' }
const OFF = { front: '#d6d9cb', side: '#bcc1b0', top: '#e8eadf', screen: '#f4f5ee' }

export function Kiosk({ on = true, children }: { on?: boolean; children?: ReactNode }) {
  const c = on ? ON : OFF
  return (
    <svg viewBox="0 0 32 46" aria-hidden="true">
      <ellipse cx="17" cy="42" rx="14" ry="3.2" opacity=".12" />
      <path d="M6 39h13l5-3v3l-5 3H6z" fill={c.side} />
      <path d="M6 39l5-3h13l-5 3z" fill={c.top} />
      <path d="M10 27h6v11h-6z" fill={c.front} />
      <path d="M16 27l3-2v11l-3 2z" fill={c.side} />
      <path d="M3 7l5-4h20l-5 4z" fill={c.top} />
      <path d="M23 7l5-4v21l-5 4z" fill={c.side} />
      <path d="M3 7h20v21H3z" fill={c.front} />
      <rect x="5" y="9" width="16" height="17" rx="1" fill={c.screen} />
      {children}
    </svg>
  )
}

const line = { fill: 'none', stroke: ON.front, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

// FOUND와 같은 순서: 작은 글자, 꺼진 소리, 전화기, 위로 향한 화살표, 외국어
export const PROBLEM: ReactNode[] = [
  <path key="text" {...line} strokeWidth=".6" d="M8 13h5M8 15h7M8 17h6M8 19h7M8 21h4" />,
  <g key="voice">
    <path d="M8 15.5h2.5l3-2.5v9l-3-2.5H8z" fill={ON.front} />
    <path {...line} strokeWidth="1.3" d="M15 15.5l4 4m0-4l-4 4" />
  </g>,
  <path key="call" fill={ON.front} d="M9.2 12.5l2-.7 1.3 3-1.2 1.1c.7 1.5 1.6 2.5 3 3.2l1.2-1.1 2.8 1.5-.8 2c-4.5 1.5-9.8-4.5-8.3-9z" />,
  <path key="height" {...line} strokeWidth="1.7" d="M13 22.5v-9m-3.5 3.5l3.5-3.7 3.5 3.7" />,
  <text key="words" x="13" y="19.7" fontSize="6.2" fontWeight="700" textAnchor="middle" fill={ON.front}>
    ABC
  </text>,
]
