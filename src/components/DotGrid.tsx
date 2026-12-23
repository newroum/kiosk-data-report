import { useContext, useEffect, useState, type CSSProperties } from 'react'
import { StepActive } from './Pinned'
import { useInView } from './useInView'
import type { Tone } from './Crowd'
import type { Survey } from '../data/numbers'

// 점 하나가 응답자 한 명입니다(12/22 Rom: 사람 모양 대신 동그란 점). %는 쓰지 않고 'OO명 중 OO명'을 점으로 보여 줍니다.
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
  got?: boolean // 문제 칸에서 '해낸 사람'을 셀 때: 검은 점 대신 장의 색 점
  stuck?: boolean // 결과 칸에서도 '막히거나 불편을 말한 사람'을 셀 때: 색 점 대신 검은 점
}

const STEP = 70 // 한 명이 칠해지는 간격(ms)

export function DotGrid({ survey, total, on, mid = 0, none = 0, faint = 0, label, caption, got = false, stuck = false }: Props) {
  const { ref, seen: inView } = useInView<HTMLDivElement>()
  // 고정 화면의 설명 카드 안에서는 카드가 자기 차례일 때 채웁니다.
  const stepActive = useContext(StepActive)
  // 한 번 채운 점은 비우지 않습니다(12/23): 읽는 중에 점이 다시 비면 숫자와 그림이 어긋나 보입니다.
  const [filled, setFilled] = useState(false)
  useEffect(() => {
    if (stepActive) setFilled(true)
  }, [stepActive])
  const seen = stepActive === null ? inView : filled
  // 숫자가 0에서부터 올라갑니다 (사람이 한 명씩 칠해지는 속도에 맞춤).
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (!seen) {
      setShown(0)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(on)
      return
    }
    let n = 0
    const id = window.setInterval(() => {
      n += 1
      setShown(n)
      if (n >= on) window.clearInterval(id)
    }, STEP)
    return () => window.clearInterval(id)
  }, [seen, on])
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
      className={`dots dots--${survey} ${stuck ? 'dots--stuck' : ''} ${got ? 'dots--got' : ''} ${caption ? 'dots--named' : ''} ${total > 11 ? 'dots--wide' : ''} ${total > 18 ? 'dots--many' : ''} ${seen ? 'is-seen' : ''}`}
      style={{ '--n': total, '--half': Math.ceil(total / 2) } as CSSProperties}
      role="img"
      aria-label={label}
    >
      <div className="dots__row" aria-hidden="true">
        {dots.map((tone, i) => (
          <span key={i} className="unit" style={{ '--d': `${i * STEP}ms` } as CSSProperties}>
            <svg className={`person person--${tone as Tone} person--dot`} viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="10" r="8.6" />
              {tone === 'on' && <circle className="person__core" cx="10" cy="10" r="2.6" />}
            </svg>
          </span>
        ))}
      </div>
      <div className="dots__unit" aria-hidden="true">
        점 하나당 한 명
      </div>
      <div className="dots__count" aria-hidden="true">
        <strong>{shown}</strong>
        <span>/ {total - faint}명</span>
        {caption && <em>{caption}</em>}
      </div>
    </div>
  )
}
