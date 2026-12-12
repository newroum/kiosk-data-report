import { useState, type CSSProperties, type ReactNode } from 'react'
import { useInView } from './useInView'
import { IllustrationSlot } from './parts'

// 바깥 통계(다른 기관의 조사)는 %로 적습니다. 우리 설문의 '명 중 명' 점 그림과 섞지 않도록 색도 다르게 씁니다.

// 가로 막대. strong = 강조할 줄(검은 면)
export function Bars({
  items,
  max = 100,
  label,
}: {
  items: { name: string; value: number; strong?: boolean }[]
  max?: number
  label: string
}) {
  const { ref, seen } = useInView<HTMLDivElement>(0.3)
  return (
    <div ref={ref} className={`bars ${seen ? 'is-seen' : ''}`} role="img" aria-label={label}>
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
export function Grid100({ value, label }: { value: number; label: string }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.4)
  const full = Math.floor(value)
  const part = value - full
  return (
    <div ref={ref} className={`grid100 ${seen ? 'is-seen' : ''}`} role="img" aria-label={label}>
      {Array.from({ length: 100 }, (_, i) => (
        <span
          key={i}
          className="grid100__cell"
          style={{ '--fill': i < full ? '100%' : i === full ? `${part * 100}%` : '0%' } as CSSProperties}
        />
      ))}
    </div>
  )
}

// 한 줄 타임라인
export function Timeline({ items }: { items: { when: string; what: string }[] }) {
  return (
    <ol className="timeline">
      {items.map((it) => (
        <li key={it.when}>
          <span className="timeline__when">{it.when}</span>
          <span className="timeline__what">{it.what}</span>
        </li>
      ))}
    </ol>
  )
}

// 뒤집는 카드: 앞면은 누구, 누르면 그분의 어려움. dim = 흐리게(다른 카드가 주인공일 때)
export function FlipCard({ who, children }: { who: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <button type="button" className={`flip ${open ? 'is-open' : ''}`} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
      <span className="flip__front">
        <IllustrationSlot small>{who}</IllustrationSlot>
        <strong>{who}</strong>
        <span className="flip__hint">{open ? '닫기' : '눌러서 듣기'}</span>
      </span>
      {open && <span className="flip__back">{children}</span>}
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

// 누르면 펼쳐지는 묶음
export function Fold({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <details className="fold">
      <summary>{title}</summary>
      <div className="fold__body">{children}</div>
    </details>
  )
}
