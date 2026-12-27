import type { ReactNode } from 'react'

// 카페 키오스크의 도움 기능 버튼. 캡처를 키우면 흐려져서 화면과 같은 모양으로 다시 그렸습니다.
// 개선 전은 그림만, 개선 후는 그림 옆에 이름이 있습니다(12/24 Rom: 휠체어 버튼만이 아니라 도움 기능 버튼 전체의 이야기로).
const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {children}
  </svg>
)

export const BellIcon = () => (
  <Icon>
    <path d="M12 2.5a6 6 0 0 0-6 6V14l-2 3v1h16v-1l-2-3V8.5a6 6 0 0 0-6-6zM9.5 19.5a2.5 2.5 0 0 0 5 0z" />
  </Icon>
)

const BEFORE: ReactNode[] = [
  <Icon key="contrast">
    <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 7a5 5 0 0 0 0 10z" />
    <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </Icon>,
  <Icon key="wheelchair">
    <circle cx="12" cy="4" r="2" />
    <path d="M19 13v-2c-1.54.02-3.09-.75-4.07-1.83l-1.29-1.43c-.17-.19-.38-.34-.61-.45-.01 0-.01-.01-.02-.01H13c-.35-.2-.75-.3-1.19-.26C10.76 7.11 10 8.04 10 9.09V15c0 1.1.9 2 2 2h5v5h2v-5.5c0-1.1-.9-2-2-2h-3v-3.45c1.29 1.07 3.25 1.94 5 1.95zm-6.17 5c-.41 1.16-1.52 2-2.83 2-1.66 0-3-1.34-3-3 0-1.31.84-2.41 2-2.83V12.1c-2.28.46-4 2.48-4 4.9 0 2.76 2.24 5 5 5 2.42 0 4.44-1.72 4.9-4h-2.07z" />
  </Icon>,
  <Icon key="magnifier">
    <path d="M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM15.7 15.7l5.3 5.3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Icon>,
]

const AFTER: { name: string; icon: ReactNode }[] = [
  { name: '큰 글씨', icon: <span aria-hidden="true">가<b>가</b></span> },
  {
    name: '고대비',
    icon: (
      <Icon>
        <rect x="3" y="3" width="18" height="18" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3h6.5A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5H12z" />
      </Icon>
    ),
  },
  {
    name: '낮은 화면',
    icon: (
      <Icon>
        <path d="M5.5 3h13A2.5 2.5 0 0 1 21 5.5V14H3V5.5A2.5 2.5 0 0 1 5.5 3z" />
        <path d="M3 14v4.5A2.5 2.5 0 0 0 5.5 21h13a2.5 2.5 0 0 0 2.5-2.5V14" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 5.5v5M9.5 8.5l2.5 2.5 2.5-2.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </Icon>
    ),
  },
  {
    name: '음성 안내',
    icon: (
      <Icon>
        <path d="M2.5 9v6H7l5.5 4.5v-15L7 9z" />
        <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.3a8 8 0 0 1 0 11.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </Icon>
    ),
  },
  {
    name: '직원 부르기',
    icon: <BellIcon />,
  },
  {
    name: '처음으로',
    icon: (
      <Icon>
        <path d="M12 3L2.5 11.5H5V21h5v-6h4v6h5v-9.5h2.5z" />
      </Icon>
    ),
  },
]

export function HelpButtons({ kind }: { kind: 'before' | 'after' }) {
  if (kind === 'before')
    return (
      <div className="helps helps--before" role="img" aria-label="고대비, 휠체어, 돋보기 그림만 있는 버튼 세 개">
        {BEFORE.map((icon, i) => (
          <span key={i}>{icon}</span>
        ))}
      </div>
    )
  return (
    <ul className="helps helps--after">
      {AFTER.map(({ name, icon }) => (
        <li key={name}>
          {icon}
          {name}
        </li>
      ))}
    </ul>
  )
}
