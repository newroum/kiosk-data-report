import type { ReactNode } from 'react'
import { surveys, type Survey } from '../data/numbers'

// 초안 띠: 공개 전까지 맨 위에 붙여 둡니다.
export function DraftBanner() {
  return (
    <div className="draft" role="note">
      초안입니다. 문장과 숫자, 디자인이 바뀔 수 있어요.
    </div>
  )
}

// 장 시작마다 띄우는 세 칸 진행 표시. 지금 장만 진하게 칠합니다.
const STEPS = ['불편 모으기', '잘게 나누기', '효과 확인']
export function ProgressSteps({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="steps" aria-label={`세 단계 중 ${current}단계: ${STEPS[current - 1]}`}>
      {STEPS.map((name, i) => (
        <li key={name} className={i + 1 === current ? 'is-current' : ''} aria-current={i + 1 === current ? 'step' : undefined}>
          <span className="steps__num">{'①②③'[i]}</span>
          {name}
        </li>
      ))}
    </ol>
  )
}

// 숫자마다 붙이는 출처 꼬리표
export function SourceTag({ survey, prototype }: { survey: Survey; prototype?: boolean }) {
  return (
    <p className={`tag tag--${survey}`}>
      {surveys[survey].label} · {surveys[survey].total}명
      {prototype && <span className="tag__proto">시제품 화면</span>}
    </p>
  )
}

// 말풍선 두 종류. 관찰에서 실제로 나온 말(observed)과 지어낸 독자 목소리(reader)는 모양과 색으로 구분합니다.
export function Bubble({ kind, children }: { kind: 'observed' | 'reader'; children: ReactNode }) {
  return (
    <figure className={`bubble bubble--${kind}`}>
      <blockquote>{children}</blockquote>
      {kind === 'observed' && <figcaption>관찰</figcaption>}
    </figure>
  )
}

// 2장에서 본 고친 화면을 작게 다시 보여 주는 그림
export function ScreenThumb({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="thumb">
      <img src={`${import.meta.env.BASE_URL}img/${src}`} alt={alt} loading="lazy" width={540} height={960} />
      <figcaption>시제품 화면</figcaption>
    </figure>
  )
}

// 아직 재료가 없는 자리
export function Placeholder({ children }: { children: ReactNode }) {
  return <div className="placeholder">{children}</div>
}

// 장면 하나: 왼쪽(또는 위)에 글과 점 그림, 오른쪽(또는 아래)에 화면 그림
export function Scene({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <section className={`scene ${aside ? 'scene--split' : ''}`}>
      <div className="scene__body">{children}</div>
      {aside && <div className="scene__aside">{aside}</div>}
    </section>
  )
}

// 큰 숫자 하나와 문장, 그 밖의 덧붙임
export function Finding({ children }: { children: ReactNode }) {
  return <div className="finding">{children}</div>
}
