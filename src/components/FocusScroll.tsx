import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { StepActive } from './Pinned'
import { Bubble } from './parts'

// 고정 화면(12/22 Rom, 카페 문제 칸에서 시험): 화면을 위에 붙여 두고 아래 글을 세로로 읽어 내려갑니다.
// 글이 한 칸 올라올 때마다 화면이 그 자리로 움직여 크게 보입니다. 옆으로 넘기지 않아도 모든 문제가 차례로 나옵니다.
// 왼쪽 작은 그림은 화면 전체에서 지금 어디를 보고 있는지 알려 줍니다(전체 화면이 보여야 흐름이 느껴진다는 Rom의 뜻).
// 글이 주인공입니다(12/22 Rom: 화면 아래 글이 잘 안 읽힘): 화면 창은 낮게, 글은 흐리게 하지 않고, 설명도 본문 크기의 검은 글자로 씁니다.
type Rect = [number, number, number, number] // 왼쪽, 위, 너비, 높이 (화면 전체에 대한 %, 0~100)
export type FocusStep = {
  where: string // 어느 화면인지 (작은 그림 아래에 적힘)
  title: string
  cont?: boolean // 바로 앞 칸과 같은 문제의 이어지는 칸: 번호와 제목을 다시 적지 않습니다
  shot: { src: string; ratio: number; alt: string } // ratio는 세로/가로
  rect: Rect // 표시할 자리
  focus?: Rect // 크게 볼 자리. 없으면 표시한 자리를 조금 넓혀서 봅니다
  says?: string[] // 시니어의 말. 따옴표 없이 적으면 색 면 말풍선으로 나옵니다
  children: ReactNode
}

const NUM = '①②③④⑤⑥⑦⑧⑨'
const WIDE = '(min-width: 80rem)' // 글과 화면이 나란히 서는 폭. styles.css의 '오른쪽 빈 곳 쓰기'와 맞춥니다.

// tone: 'before' = 개선 전(문제 칸), 'after' = 개선 후(개선 칸). 누가 봐도 다르게 보이도록 세 가지를 함께 바꿉니다(12/22 Rom):
//   ① 화면 위에 늘 붙어 있는 띠 이름표(개선 전 = 검은 띠, 개선 후 = 키오스크 색 띠)
//   ② (뺌, 12/22 Rom) 개선 전 화면을 흑백으로 바꾸던 것 — 실제 화면의 색이 문제의 일부라서 두 화면 모두 원래 색
//   ③ 표시 색(개선 전 = 빨강, 개선 후 = 검정 + 키오스크 색)
// tint를 켜면 칸 전체에 바탕색도 깝니다(개선 전 = 연한 회색, 개선 후 = 키오스크 색의 연한 면).
export function FocusScroll({
  steps,
  label,
  tone = 'before',
  tint = false,
}: {
  steps: FocusStep[]
  label: string
  tone?: 'before' | 'after'
  tint?: boolean
}) {
  const [active, setActive] = useState(0)
  const [box, setBox] = useState({ w: 260, h: 280 })
  const win = useRef<HTMLDivElement>(null)
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const el = win.current
    if (!el) return
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const mq = window.matchMedia(WIDE)
    let io: IntersectionObserver | undefined
    const watch = () => {
      io?.disconnect()
      // 붙어 있는 화면 바로 아래를 지나는 칸이 지금 칸입니다. 넓은 화면에서는 화면이 글 옆에 있으므로 창 가운데를 지나는 칸입니다.
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
          })
        },
        { rootMargin: mq.matches ? '-46% 0px -50% 0px' : '-62% 0px -34% 0px' },
      )
      refs.current.forEach((el) => el && io?.observe(el))
    }
    watch()
    mq.addEventListener('change', watch)
    return () => {
      mq.removeEventListener('change', watch)
      io?.disconnect()
    }
  }, [])

  const step = steps[active]
  const { ratio } = step.shot
  const [mx, my, mw, mh] = step.rect
  const [fx, fy, fw, fh] = step.focus ?? [Math.max(mx - 6, 0), Math.max(my - 4, 0), mw + 12, mh + 8]
  // 크게 볼 자리가 창에 꽉 차도록 그림 크기를 정합니다(창 너비의 1~3배).
  const fit = Math.min((box.w * 0.92) / (fw / 100), (box.h * 0.8) / ((fh / 100) * ratio))
  const dw = Math.min(Math.max(fit, box.w), box.w * 3)
  const dh = dw * ratio
  const clamp = (v: number, size: number, view: number) => (size > view ? Math.min(0, Math.max(view - size, v)) : (view - size) / 2)
  const tx = clamp(box.w / 2 - ((fx + fw / 2) / 100) * dw, dw, box.w)
  const ty = clamp(box.h / 2 - ((fy + fh / 2) / 100) * dh, dh, box.h)
  const mark = { left: `${mx}%`, top: `${my}%`, width: `${mw}%`, height: `${mh}%` } as CSSProperties
  // 번호는 이어지는 칸을 빼고 셉니다.
  const nums = steps.map((_, i) => steps.slice(0, i + 1).filter((s) => !s.cont).length - 1)

  return (
    <section className={`focus focus--${tone} ${tint ? 'focus--tint' : ''}`} aria-label={label}>
      <div className="focus__stage">
        <p className="focus__band">{tone === 'before' ? '개선 전 화면' : '개선 후 화면'}</p>
        <figure className="focus__map">
          <div className="focus__mapimg" style={{ '--ratio': ratio } as CSSProperties}>
            <img src={`${import.meta.env.BASE_URL}img/${step.shot.src}`} alt="" />
            <span className="focus__mapmark" style={mark} />
          </div>
          <figcaption>
            <b>{NUM[nums[active]]}</b> {step.where}
          </figcaption>
        </figure>
        <div className="focus__window" ref={win}>
          <div className="focus__screen" style={{ width: dw, height: dh, transform: `translate(${tx}px, ${ty}px)` }}>
            <img key={step.shot.src} src={`${import.meta.env.BASE_URL}img/${step.shot.src}`} alt={step.shot.alt} draggable={false} />
            <span className="focus__mark" style={mark} />
          </div>
        </div>
      </div>
      <div className="focus__steps">
        {steps.map((s, i) => (
          <div
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            data-step={i}
            className={`focus__step deck__text ${i === active ? 'is-active' : ''}`}
          >
            {s.says && (
              <div className="deck__say">
                {s.says.map((t) => (
                  <Bubble key={t} kind="reader">
                    {t}
                  </Bubble>
                ))}
              </div>
            )}
            {!s.cont && (
              <h4>
                <b>{NUM[nums[i]]}</b>
                <span>
                  <small>{s.where}</small>
                  {s.title}
                </span>
              </h4>
            )}
            <StepActive.Provider value={i === active}>{s.children}</StepActive.Provider>
          </div>
        ))}
      </div>
    </section>
  )
}
