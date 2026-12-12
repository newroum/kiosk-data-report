import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { surveys, type Survey } from '../data/numbers'

// 사람 한 명. Rom의 그림이 오면 이 모양만 바꾸면 됩니다.
export function Person({ tone = 'off' }: { tone?: Tone }) {
  return (
    <svg className={`person person--${tone}`} viewBox="0 0 20 40" aria-hidden="true">
      <path d="M2.5 39.2V24.5a7.5 7.5 0 0 1 15 0v14.7Z" />
      <circle cx="10" cy="8.2" r="6.2" />
    </svg>
  )
}

export type Tone = 'on' | 'mid' | 'none' | 'off' | 'faint'
type Group = { label: string; count: number; tone: Tone }
type Step = { text: ReactNode; sub?: ReactNode; groups: Group[] }

// 걸음마다 사람을 다르게 섞습니다. 그림 속 사람은 '누구인지 모르는 OO명'이고,
// 같은 사람이 문항마다 어디로 가는지는 나타내지 않습니다(개인의 응답을 그리지 않음).
function shuffled(n: number, seed: number) {
  const a = Array.from({ length: n }, (_, i) => i)
  let s = seed * 9301 + 49297
  for (let i = n - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280
    const j = Math.floor((s / 233280) * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function layout(groups: Group[], total: number) {
  const rows = total > 11 ? 2 : 1
  const gap = 1.4
  const spots: { x: number; row: number; tone: Tone }[] = []
  const labels: { x: number; w: number; g: Group }[] = []
  let x = 0
  groups.forEach((g, gi) => {
    const cols = Math.max(1, Math.ceil(g.count / rows))
    for (let i = 0; i < g.count; i++) spots.push({ x: x + Math.floor(i / rows), row: i % rows, tone: g.tone })
    labels.push({ x, w: cols, g })
    x += cols + (gi < groups.length - 1 ? gap : 0)
  })
  const unit = Math.min(88 / x, 9) // 양옆에 이름표가 잘리지 않을 여백을 둡니다
  const start = (100 - x * unit) / 2
  return {
    rows,
    unit,
    spots: spots.map((s) => ({ left: start + s.x * unit, row: s.row, tone: s.tone })),
    labels: labels.map((l) => ({ left: start + l.x * unit, width: l.w * unit, g: l.g })),
  }
}

// 한 무리가 화면에 머물고, 글이 지나갈 때마다 사람들이 걸어가 무리를 나눕니다.
export function Crowd({ survey, total, steps }: { survey: Survey; total: number; steps: Step[] }) {
  const [active, setActive] = useState(0)
  // 무리는 자기 차례가 되어 화면 가운데쯤 올라왔을 때 나타납니다.
  // 앞 무리의 이야기가 끝나기 전에 다음 무리가 먼저 보이지 않게 하려는 것입니다.
  const [entered, setEntered] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const el = root.current
    if (!el || !('IntersectionObserver' in window)) {
      setEntered(true)
      return
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setEntered(true), {
      rootMargin: '0px 0px -55% 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
        })
      },
      { rootMargin: '-55% 0px -40% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const layouts = useMemo(() => steps.map((s) => layout(s.groups, total)), [steps, total])
  const orders = useMemo(() => steps.map((_, i) => shuffled(total, i + (survey === 'cafe' ? 7 : 1))), [steps, total, survey])
  const now = layouts[active]
  const order = orders[active]

  return (
    <div ref={root} className={`crowd crowd--${survey} ${entered ? 'is-entered' : ''}`}>
      <div className="crowd__stage" aria-hidden="true">
        <p className={`tag tag--${survey}`}>
          {surveys[survey].label} · {surveys[survey].total}명
        </p>
        <div className={`crowd__people crowd__people--rows${now.rows}`}>
          {Array.from({ length: total }, (_, person) => {
            const spot = now.spots[order.indexOf(person)]
            return (
              <span
                key={person}
                className="crowd__one"
                style={{ left: `${spot.left}%`, top: `${spot.row * 50}%`, width: `${now.unit}%` } as CSSProperties}
              >
                <Person tone={spot.tone} />
              </span>
            )
          })}
        </div>
        <div className="crowd__labels">
          {now.labels.map((l) => (
            <span key={l.g.label} className="crowd__label" style={{ left: `${l.left + l.width / 2}%` }}>
              <strong>{l.g.count}명</strong>
              {l.g.label}
            </span>
          ))}
        </div>
      </div>
      <div className="crowd__steps">
        {steps.map((s, i) => (
          <div
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            data-step={i}
            className={`crowd__step ${i === active ? 'is-active' : ''}`}
          >
            <p>{s.text}</p>
            {s.sub && <p className="sub">{s.sub}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
