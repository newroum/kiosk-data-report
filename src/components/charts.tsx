import { useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { useInView } from './useInView'
import { IllustrationSlot } from './parts'

// 바깥 통계(다른 기관의 조사)는 %로 적습니다. 우리 설문의 '명 중 명' 점 그림과 섞지 않도록 색도 다르게 씁니다.

// 가로 막대. strong = 강조할 줄(검은 면)
export function Bars({
  items,
  max = 100,
  label,
  big,
}: {
  items: { name: string; value: number; strong?: boolean }[]
  max?: number
  label: string
  big?: boolean // 숫자를 크게 보여 줄 때
}) {
  const { ref, seen } = useInView<HTMLDivElement>(0.3)
  return (
    <div ref={ref} className={`bars ${big ? 'bars--big' : ''} ${seen ? 'is-seen' : ''}`} role="img" aria-label={label}>
      {items.map((it) => (
        <div key={it.name} className={`bars__row ${it.strong ? 'is-strong' : ''}`} aria-hidden="true">
          <span className="bars__name">{it.name}</span>
          <span className="bars__track">
            <span className="bars__fill" style={{ '--w': `${(it.value / max) * 100}%` } as CSSProperties} />
          </span>
          <span className="bars__value">{it.value.toFixed(1)}%</span>
        </div>
      ))}
    </div>
  )
}

// 100칸 그림: 100 가운데 얼마인지 칸으로 보여 줍니다. 소수점은 한 칸을 그만큼만 칠합니다.
// value가 커지는 대로 점이 왼쪽부터 하나씩 차오릅니다(12/28 Rom).
export function Grid100({ value, label, gridRef }: { value: number; label: string; gridRef?: RefObject<HTMLDivElement> }) {
  return (
    <div ref={gridRef} className="grid100" role="img" aria-label={label}>
      {Array.from({ length: 100 }, (_, i) => (
        <span
          key={i}
          className="grid100__cell"
          style={{ '--shown': value > i ? `${Math.min(1, value - i) * 100}%` : '-5%' } as CSSProperties}
        />
      ))}
    </div>
  )
}

// 한 줄 타임라인
// note: 그 항목 바로 아래 붙는 작은 회색 풀이(각주, 합니다체)
export function Timeline({ items }: { items: { when: string; what: ReactNode; note?: ReactNode }[] }) {
  return (
    <ol className="timeline">
      {items.map((it) => (
        <li key={it.when}>
          <span className="timeline__when">{it.when}</span>
          <span className="timeline__what">{it.what}</span>
          {it.note && <span className="timeline__note">{it.note}</span>}
        </li>
      ))}
    </ol>
  )
}

// 관람약자 인물 그림(12/17 Rom이 준 일러스트에서 한 사람씩 잘라 냄)
export const WHO_IMG: Record<string, { src: string; alt: string }> = {
  '장·노년층': { src: 'who-senior.webp', alt: '팔짱을 낀 할머니와 지팡이를 든 할아버지' },
  외국인: { src: 'who-foreigner.webp', alt: '배낭을 메고 지도를 펼친 여행객' },
  '청각 장애': { src: 'who-deaf.webp', alt: '보청기를 끼고 수어를 하는 사람' },
  어린이: { src: 'who-child.webp', alt: '모자를 쓰고 손을 흔드는 어린이' },
  시각약자: { src: 'who-blind.webp', alt: '선글라스를 쓰고 흰 지팡이를 짚은 사람' },
  '휠체어 사용자': { src: 'who-wheelchair.webp', alt: '휠체어에 앉은 사람' },
}

// tint: 시니어 인물만 노란 옷을 입힌 그림을 씁니다('그중 시니어부터' 인물 줄). 표지·불편함 카드는 흑백(12/17 Rom).
export function WhoImg({ who, className = '', tint = false }: { who: string; className?: string; tint?: boolean }) {
  const img = WHO_IMG[who]
  if (!img) return <IllustrationSlot small>{who}</IllustrationSlot>
  const src = tint && img.src === 'who-senior.webp' ? 'who-senior-yellow.webp' : img.src
  return <img className={`who ${className}`} src={`${import.meta.env.BASE_URL}img/${src}`} alt="" loading="lazy" />
}

// 뒤집는 카드: 앞면은 누구, 누르면 카드가 돌아가며 뒷면에 그분의 어려움이 나옵니다.
export function FlipCard({ who, children }: { who: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <button type="button" className={`flip ${open ? 'is-open' : ''}`} aria-pressed={open} onClick={() => setOpen((v) => !v)}>
      <span className="flip__inner">
        <span className="flip__front" aria-hidden={open}>
          <WhoImg who={who} className="flip__img" />
          <strong>{who}</strong>
          <span className="flip__hint">눌러서 뒤집기</span>
        </span>
        <span className="flip__back" aria-hidden={!open}>
          <strong>{who}</strong>
          <span className="flip__say">{children}</span>
          <span className="flip__hint">다시 뒤집기</span>
        </span>
      </span>
    </button>
  )
}

// 스크롤해서 화면에 들어오면 떠오르는 줄
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.5)
  return (
    <div ref={ref} className={`reveal ${seen ? 'is-seen' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

