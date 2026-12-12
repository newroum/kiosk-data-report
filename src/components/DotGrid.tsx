import type { CSSProperties } from 'react'
import { useInView } from './useInView'
import { Person, type Tone } from './Crowd'
import type { Survey } from '../data/numbers'

// 사람 하나가 응답자 한 명입니다. %는 쓰지 않고 'OO명 중 OO명'을 점으로 보여 줍니다.
// on: 해당하는 사람 / mid: 가운데 답(예: '비슷했다') / none: 답하지 않은 사람(회색) / 나머지: 빈 점
type Props = {
  survey: Survey
  total: number
  on: number
  mid?: number
  none?: number
  faint?: number // 이 숫자에서 빼고 보는 사람(예: '쉬웠다'고 답하지 않은 사람). 흐리게 그립니다
  label: string // 화면 낭독기가 읽을 문장
  caption?: string // 점 옆에 붙는 짧은 이름
}

export function DotGrid({ survey, total, on, mid = 0, none = 0, faint = 0, label, caption }: Props) {
  const { ref, seen } = useInView<HTMLDivElement>()
  const dots = Array.from({ length: total }, (_, i) => {
    if (i < on) return 'on'
    if (i < on + mid) return 'mid'
    if (i >= total - faint) return 'faint'
    if (i >= total - faint - none) return 'none'
    return 'off'
  })

  return (
    <div
      ref={ref}
      className={`dots dots--${survey} ${total > 11 ? 'dots--wide' : ''} ${seen ? 'is-seen' : ''}`}
      style={{ '--n': total, '--half': Math.ceil(total / 2) } as CSSProperties}
      role="img"
      aria-label={label}
    >
      <div className="dots__row" aria-hidden="true">
        {dots.map((tone, i) => (
          <span key={i} className="unit" style={{ transitionDelay: `${i * 45}ms` }}>
            <Person tone={tone as Tone} />
          </span>
        ))}
      </div>
      <div className="dots__count" aria-hidden="true">
        <strong>{on}</strong>
        <span>/ {total - faint}명</span>
        {caption && <em>{caption}</em>}
      </div>
    </div>
  )
}
