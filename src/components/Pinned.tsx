import { bubbleCaption, type BubbleKind } from './parts'
import { createContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

// 설명 카드가 자기 차례인지 알려 줍니다. 카드 안의 사람 그림은 차례가 됐을 때 채워집니다.
export const StepActive = createContext<boolean | null>(null)

// 키오스크 화면을 위쪽에 고정해 두고, 스크롤할 때마다 문제 번호가 하나씩 켜지는 장면.
// 번호가 켜지면 화면의 해당 자리에 빨간 테두리가 생기고, 화면이 그 자리로 움직입니다.
export type Problem = {
  title: string
  // 화면에서 문제가 있는 자리 (왼쪽, 위, 너비, 높이. 모두 0~100, 화면 전체에 대한 비율)
  rect?: [number, number, number, number]
  // 말풍선. 글자만 주면 관찰에서 실제로 나온 말입니다. 여러 개는 종류와 함께 줍니다(종류는 parts의 Bubble 설명).
  // 자료 화면과 겹치지 않게 설명 글 바로 위에서 떠오릅니다(말한 사람은 밝히지 않음).
  says?: string | Voice[]
  // 문제마다 다른 화면을 보여 줄 때 (카페처럼 문제가 여러 화면에 흩어져 있을 때). ratio는 세로/가로.
  shot?: { src: string; ratio: number; alt: string }
  children: ReactNode
}

type Voice = { kind: BubbleKind; text: string; tag?: string }

const NUM = '①②③④⑤⑥⑦⑧⑨'
const STAGE = 2 / 3 // 고정 창의 세로/가로 비율 (납작한 창: 휴대폰 화면의 위쪽 3분의 1쯤, 설명 글이 주인공)
const STAGE_WIDE = 1 // 넓은 화면에서는 화면이 왼쪽 칸에 따로 있어 정사각형 창으로 더 많이 보여 줍니다. styles.css와 맞춥니다.
const WIDE = '(min-width: 56rem)'

function useWide() {
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia?.(WIDE).matches)
  useEffect(() => {
    const mq = window.matchMedia?.(WIDE)
    if (!mq) return
    const on = () => setWide(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return wide
}
const SCREEN = 16 / 9 // 키오스크 화면의 세로/가로 비율

export function Pinned({
  image,
  alt,
  placeholder,
  problems,
  tone = 'problem',
}: {
  // tone: 'problem' = 막힌 자리(빨간 테두리), 'fixed' = 고친 자리(짙은 테두리 + 키오스크 색). 같은 길을 두 번 걷되 색으로 구분합니다.
  tone?: 'problem' | 'fixed'
  image?: string
  alt: string
  placeholder?: string
  problems: Problem[]
}) {
  const [active, setActive] = useState(0)
  const stage = useWide() ? STAGE_WIDE : STAGE
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
        })
      },
      { rootMargin: '-50% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const rect = problems[active].rect
  const shot = problems[active].shot ?? (image ? { src: image, ratio: SCREEN, alt } : undefined)
  const ratio = shot?.ratio ?? SCREEN
  // 문제 자리가 고정 창 가운데에 오도록 화면을 위아래로 움직입니다.
  // 창보다 납작한 사진은 움직이지 않고 창 가운데에 둡니다.
  const centre = rect ? rect[1] + rect[3] / 2 : 50
  const view = (stage / ratio) * 100
  const move =
    ratio > stage
      ? -Math.min(Math.max(centre - view / 2, 0), 100 - view)
      : ((stage - ratio) / (2 * ratio)) * 100

  return (
    <div className={`pinned pinned--${tone}`}>
      <div className="pinned__stage">
        <div className="pinned__window">
          {shot ? (
            <div className="pinned__screen" style={{ transform: `translateY(${move}%)` }}>
              <img
                key={shot.src}
                className="pinned__img"
                src={`${import.meta.env.BASE_URL}img/${shot.src}`}
                alt={shot.alt}
                width={720}
                height={Math.round(720 * shot.ratio)}
              />
              {rect && (
                <span
                  className="pinned__mark"
                  style={
                    { left: `${rect[0]}%`, top: `${rect[1]}%`, width: `${rect[2]}%`, height: `${rect[3]}%` } as CSSProperties
                  }
                >
                  <b>{NUM[active]}</b>
                </span>
              )}
            </div>
          ) : (
            <div className="pinned__empty" role="img" aria-label={alt}>
              <b>{NUM[active]}</b>
              <span>{placeholder}</span>
            </div>
          )}
        </div>
        <ol className="pinned__dots" aria-hidden="true">
          {problems.map((p, i) => (
            <li key={p.title} className={i === active ? 'is-on' : ''}>
              {NUM[i]}
            </li>
          ))}
        </ol>
      </div>
      <div className="pinned__steps">
        {problems.map((p, i) => (
          <div
            key={p.title}
            ref={(el) => {
              refs.current[i] = el
            }}
            data-step={i}
            className={`pinned__step ${i === active ? 'is-active' : ''}`}
          >
            {p.says && (
              <div className="pinned__say">
                <span className="pinned__who">
                  {typeof p.says !== 'string' && p.says.every((v) => v.kind === 'written')
                    ? 'Rom이 그릴 그림: 설문 참여자'
                    : 'Rom이 그릴 그림: 시니어 인물'}
                </span>
                <div className="pinned__bubbles">
                  {(typeof p.says === 'string' ? [{ kind: 'observed' as const, text: p.says }] : p.says).map((v) => {
                    const cap = bubbleCaption(v.kind, v.tag)
                    return (
                      <figure key={v.text} className={`bubble bubble--${v.kind}`}>
                        <blockquote>{v.text}</blockquote>
                        {cap && <figcaption>{cap}</figcaption>}
                      </figure>
                    )
                  })}
                </div>
              </div>
            )}
            <h4>
              <b>{NUM[i]}</b> {p.title}
            </h4>
            <StepActive.Provider value={i === active}>{p.children}</StepActive.Provider>
          </div>
        ))}
      </div>
    </div>
  )
}
