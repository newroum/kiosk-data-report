import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { StepActive } from './Pinned'
import { Bubble } from './parts'

// 고정 화면(12/22 Rom, 카페 문제 칸에서 시험): 화면을 위에 붙여 두고 아래 글을 세로로 읽어 내려갑니다.
// 글이 한 칸 올라올 때마다 화면이 그 자리로 움직여 크게 보입니다. 옆으로 넘기지 않아도 모든 문제가 차례로 나옵니다.
// 왼쪽 작은 그림은 화면 전체에서 지금 어디를 보고 있는지 알려 줍니다(전체 화면이 보여야 흐름이 느껴진다는 Rom의 뜻).
// 글이 주인공입니다(12/22 Rom: 화면 아래 글이 잘 안 읽힘): 화면 창은 낮게, 글은 흐리게 하지 않고, 설명도 본문 크기의 검은 글자로 씁니다.
type Rect = [number, number, number, number] // 왼쪽, 위, 너비, 높이 (화면 전체에 대한 %, 0~100)
export type FocusStep = {
  title: string
  cont?: boolean // 바로 앞 칸과 같은 문제의 이어지는 칸: 번호와 제목을 다시 적지 않습니다
  shot: { src: string; ratio: number; alt: string } // ratio는 세로/가로
  rect: Rect // 표시할 자리
  focus?: Rect // 크게 볼 자리. 없으면 표시한 자리를 조금 넓혀서 봅니다
  says?: string[] // 시니어의 말. 따옴표 없이 적으면 색 면 말풍선으로 나옵니다
  children: ReactNode
}

type Box = { x: number; y: number; w: number; h: number }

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
  const stage = useRef<HTMLDivElement>(null)
  const map = useRef<HTMLDivElement>(null)
  // 작은 화면(map)과 큰 화면(card)의 자리. 둘을 잇는 선을 그릴 때 씁니다.
  const [geo, setGeo] = useState<{ map: Box; card: Box } | null>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = win.current
    if (!el) return
    const measure = () => {
      setBox({ w: el.clientWidth, h: el.clientHeight })
      const s = stage.current?.getBoundingClientRect()
      const m = map.current
      if (!s || !m) return
      const a = m.getBoundingClientRect()
      // 움직임(transform)이 섞이지 않게 큰 화면은 offset으로 잽니다.
      setGeo({ map: { x: a.left - s.left, y: a.top - s.top, w: a.width, h: a.height }, card: { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    if (map.current) ro.observe(map.current)
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { threshold: 0.6 })
    if (stage.current) io.observe(stage.current)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  // 화면은 앞 칸의 마지막 줄이 붙어 있는 화면 뒤로 다 지나간 뒤에 바뀝니다(12/23 Rom: 내용이 끝나기 전에 다음 화면이 나왔음).
  // 넓은 화면에서는 화면이 글 옆에 있으므로, 앞 칸의 끝이 창 맨 위(창 높이의 10%)까지 올라가면 바뀝니다. 그때 다음 칸은 창 아래쪽에서 막 올라옵니다(design.css의 칸 사이 60vh).
  useEffect(() => {
    const mq = window.matchMedia(WIDE)
    let frame = 0
    const update = () => {
      frame = 0
      const s = stage.current
      if (!s) return
      const line = mq.matches ? window.innerHeight * 0.1 : s.getBoundingClientRect().bottom + 20 // 20 = 카드 안쪽 아래 여백
      const cards = refs.current.slice(0, steps.length)
      const next = cards.findIndex((el) => el && el.firstElementChild!.getBoundingClientRect().bottom > line)
      setActive(next === -1 ? steps.length - 1 : next)
    }
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [steps.length])

  const step = steps[active]
  const { ratio } = step.shot
  const [mx, my, mw, mh] = step.rect
  const [fx, fy, fw, fh] = step.focus ?? [Math.max(mx - 6, 0), Math.max(my - 4, 0), mw + 12, mh + 8]
  // 크게 볼 자리가 창에 꽉 차도록 그림 크기를 정합니다(창 너비의 1~3배). 가로로 긴 그림은 창의 위아래가 비지 않게 높이도 채웁니다.
  const fit = Math.min((box.w * 0.92) / (fw / 100), (box.h * 0.8) / ((fh / 100) * ratio))
  const dw = Math.min(Math.max(fit, box.w, box.h / ratio), box.w * 3)
  const dh = dw * ratio
  const clamp = (v: number, size: number, view: number) => (size > view ? Math.min(0, Math.max(view - size, v)) : (view - size) / 2)
  const tx = clamp(box.w / 2 - ((fx + fw / 2) / 100) * dw, dw, box.w)
  const ty = clamp(box.h / 2 - ((fy + fh / 2) / 100) * dh, dh, box.h)
  const mark = { left: `${mx}%`, top: `${my}%`, width: `${mw}%`, height: `${mh}%` } as CSSProperties
  // 지금 크게 보는 범위를 작은 화면 위의 네모로 바꿉니다.
  const crop = geo && {
    x: geo.map.x + Math.max(0, -tx / dw) * geo.map.w,
    y: geo.map.y + Math.max(0, -ty / dh) * geo.map.h,
    w: Math.min(1, box.w / dw) * geo.map.w,
    h: Math.min(1, box.h / dh) * geo.map.h,
  }
  // 칸이 바뀔 때마다 큰 화면이 작은 네모에서 한 번 커지며 나옵니다.
  const cropRef = useRef(crop)
  cropRef.current = crop
  const cardRef = useRef(geo?.card)
  cardRef.current = geo?.card
  useEffect(() => {
    const el = win.current
    const a = cropRef.current
    const b = cardRef.current
    if (!near || !el || !a || !b) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const from = `translate(${a.x - b.x}px, ${a.y - b.y}px) scale(${a.w / b.w}, ${a.h / b.h})`
    const anim = el.animate([{ transform: from, opacity: 0.5 }, { opacity: 1, offset: 0.35 }, { transform: 'none', opacity: 1 }], { duration: 650, easing: 'cubic-bezier(0.2, 0.75, 0.25, 1)' })
    const beam = stage.current?.querySelector('.focus__beam')?.animate([{ opacity: 0 }, { opacity: 0, offset: 0.4 }, { opacity: 1 }], { duration: 750 })
    return () => {
      anim.cancel()
      beam?.cancel()
    }
  }, [active, near])
  // 번호는 이어지는 칸을 빼고 셉니다.
  const nums = steps.map((_, i) => steps.slice(0, i + 1).filter((s) => !s.cont).length - 1)

  return (
    <section className={`focus focus--${tone} ${tint ? 'focus--tint' : ''}`} aria-label={label}>
      <div className="focus__stage" ref={stage}>
        <p className="focus__band">{tone === 'before' ? '개선 전 화면' : '개선 후 화면'}</p>
        <figure className="focus__map">
          <div className="focus__mapimg" ref={map} style={{ '--ratio': ratio } as CSSProperties}>
            <img src={`${import.meta.env.BASE_URL}img/${step.shot.src}`} alt="" />
            <span className="focus__mapmark" style={mark} />
          </div>
          <figcaption>
            <b>{NUM[nums[active]]}</b>
          </figcaption>
        </figure>
        {geo && crop && (
          <svg className="focus__beam" aria-hidden="true">
            <polygon
              points={`${crop.x + crop.w},${crop.y} ${geo.card.x + 1},${geo.card.y + 10} ${geo.card.x + 1},${geo.card.y + geo.card.h - 10} ${crop.x + crop.w},${crop.y + crop.h}`}
            />
            <path
              d={`M${crop.x + crop.w} ${crop.y}L${geo.card.x + 1} ${geo.card.y + 10}M${crop.x + crop.w} ${crop.y + crop.h}L${geo.card.x + 1} ${geo.card.y + geo.card.h - 10}`}
            />
            <rect x={crop.x} y={crop.y} width={crop.w} height={crop.h} rx="3" />
          </svg>
        )}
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
            <div className="focus__card">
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
                    {s.title}
                  </span>
                </h4>
              )}
              <StepActive.Provider value={i === active}>{s.children}</StepActive.Provider>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
