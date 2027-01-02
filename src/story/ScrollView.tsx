import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Senior, type SeniorPerson } from '../components/Senior'
import type { Side } from './compare'
import type { ResultStep, ScreenStep, ScrollStep } from './scroll'
import type { Rect, Shot } from './types'

// 스크롤로 읽는 고궁·카페(12/24 Rom, 참고: pudding.cool/2022/06/streaming).
// 왼쪽 설명 카드는 한 장씩 천천히 올라오고, 오른쪽 키오스크는 그 자리에 머뭅니다.
// 카드가 올라오기 시작하면 키오스크 전체를 보여 주고(어디인지), 카드가 읽을 자리에 오면 그 자리로 다가갑니다(무엇인지).
// 앞 카드가 다 지나간 뒤에 다음 화면으로 바뀝니다(12/23 Rom). 칸 사이의 빈 곳은 scroll.css의 .sc__step이 정합니다.
// 휴대폰과 태블릿은 키오스크가 위, 설명 카드가 아래입니다(12/24 Rom).
const url = (src: string) => `${import.meta.env.BASE_URL}img/${src}`
// enter: 카드 윗변이 창 높이의 이만큼까지 올라오면 새 칸, near: 여기까지 올라오면 화면으로 다가감
// top: 무대 위쪽 이름표 자리(px), foot: 시니어가 말할 때 비우는 아래쪽(px), edge: 말이 없을 때의 아래쪽(px)
const WIDE = { enter: 0.92, near: 0.66, top: 72, foot: 190, edge: 32, phone: false }
// 휴대폰의 enter는 앞 카드가 무대 밑으로 다 들어가는 때와 맞춥니다: 위쪽 메뉴 56px + 무대 54% + 칸 사이 24%(scroll.css)
const PHONE = { enter: 0.86, near: 0.72, top: 48, foot: 92, edge: 16, phone: true }
type Layout = typeof WIDE
const NAMES = { before: '개선 전', after: '개선 후', result: '결과' } as const
const KINDS = ['before', 'after', 'result'] as const

type Box = { w: number; h: number }

// 화면 전체가 보일 때의 키오스크 크기. 가로로 긴 사진은 무대 폭에 맞춥니다
const sizeOf = (ratio: number, { w, h }: Box, { top, edge }: Layout) => {
  const dw = ratio < 1 ? w * 0.72 : Math.min((h - top - edge) / ratio, w * 0.8)
  return { w: dw, h: dw * ratio }
}

// 무대를 비추는 카메라. 가까이 가도 키오스크의 양옆이 무대 안에 다 보이게 하고(글이 잘리지 않음), 작은 자리만 조금 더 다가갑니다.
// 표시한 자리는 무대의 빈 곳(이름표 아래, 시니어 위) 가운데에 옵니다. 화면의 끝자리를 볼 때 아래나 위가 비지 않게 멈춥니다
function camera(box: Box, shot: Shot, [mx, my, mw, mh]: Rect, [fx, , fw]: Rect, near: boolean, foot: number, at: Layout) {
  if (!near) return { s: 1, x: 0, y: 0 }
  const d = sizeOf(shot.ratio, box, at)
  const left = (box.w - d.w) / 2
  const top = at.top + (box.h - at.top - at.edge - d.h) / 2
  const room = box.h - at.top - foot
  const wide = (box.w * 0.94) / (d.w + 18)
  // 휴대폰은 무대가 좁아 화면 폭을 다 보여 주면 글자를 읽을 수 없으므로, 볼 자리(focus)만 무대 폭에 채웁니다
  const tight = shot.ratio > 1 && (at.phone || fw < 46)
  // 표시한 자리의 테두리가 무대 밖으로 잘리지 않게 합니다
  const from = at.phone ? Math.min(fx, mx - 2) : fx
  const to = at.phone ? Math.max(fx + fw, mx + mw + 2) : fx + fw
  const zoom = at.phone ? Math.min((box.w * 0.96) / (((to - from) / 100) * d.w), wide * 2.4) : wide * 1.35
  const s = Math.max(1, Math.min(tight ? zoom : wide, (room * 0.9) / ((mh / 100) * d.h)))
  const dw = d.w * s
  const dh = d.h * s
  const gap = at.phone ? 12 : 24
  const x0 = tight && !(at.phone && dw < box.w) ? Math.min(gap, Math.max(box.w - gap - dw, box.w / 2 - ((from + to) / 200) * dw)) : (box.w - dw) / 2
  const y0 = at.top + room / 2 - ((my + mh / 2) / 100) * dh
  const end = box.h - foot
  const y1 = dh > room ? Math.min(at.top, Math.max(end - dh, y0)) : at.top + (room - dh) / 2
  return { s, x: x0 - s * left, y: y1 - s * top }
}

function useSteps(count: number, { enter, near: nearAt }: Layout) {
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const [at, setAt] = useState({ active: 0, near: false })
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const tops = refs.current.slice(0, count).map((el) => el!.getBoundingClientRect().top / window.innerHeight)
      let active = 0
      tops.forEach((t, i) => {
        if (t < enter) active = i
      })
      const near = tops[active] < nearAt
      setAt((p) => (p.active === active && p.near === near ? p : { active, near }))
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
  }, [count, enter, nearAt])
  return { refs, ...at }
}

function Count({ tag, side: { count, total, none = 0, what }, wait, unit }: { tag?: string; side: Side; wait: number; unit?: boolean }) {
  return (
    <div className={`sc__count ${tag === '개선 전' ? 'sc__count--before' : ''}`} style={{ '--wait': `${wait}ms` } as CSSProperties}>
      {tag && <p className="sc__tag">{tag}</p>}
      <p className="cnum__big">
        <span>{total}명 중 </span>
        <strong>{count}</strong>
        <small>명</small>
      </p>
      <div className="sc__dots">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < count ? 'is-on' : i >= total - none ? 'is-none' : undefined} style={{ '--i': i } as CSSProperties} />
        ))}
      </div>
      <p className="sc__what">
        {what}
        {unit && <span className={`key ${tag === '개선 전' ? 'key--before' : 'key--point'}`}>점 하나당 한 명</span>}
        {none > 0 && <span className="key key--none">답하지 않은 사람 {none}명</span>}
      </p>
    </div>
  )
}

const readSide = ({ tag, side: { count, total, none, what } }: ResultStep['sides'][number]) =>
  `${tag ? `${tag}: ` : ''}${what} ${total}명 중 ${count}명.${none ? ` 무응답 ${none}명.` : ''}`

export function ScrollView({ steps, person, phone }: { steps: ScrollStep[]; person: SeniorPerson; phone: boolean }) {
  const layout = phone ? PHONE : WIDE
  const { refs, active, near } = useSteps(steps.length, layout)
  const stage = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState<Box>({ w: 760, h: 760 })
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const shots = useMemo(() => {
    const all = new Map<string, Shot>()
    steps.forEach((s) => s.kind !== 'result' && [s.pre, s.shot].forEach((x) => x && all.set(x.src, x)))
    return [...all.values()]
  }, [steps])
  const topics = useMemo(() => [...new Set(steps.map((s) => s.topic))], [steps])

  const step = steps[active]
  // 무대 위 이름표를 누르면 같은 주제의 그 칸으로 갑니다(2027-01-02 Rom). 카드가 읽을 자리에 오게 멈춥니다
  const indexOf = (k: ScrollStep['kind']) => steps.findIndex((s) => s.topic === step.topic && s.kind === k)
  const go = (k: ScrollStep['kind']) => {
    const el = refs.current[indexOf(k)]
    const room = stage.current
    if (!el || !room) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const gap = phone ? room.getBoundingClientRect().bottom + 24 : window.innerHeight * 0.35
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - gap, behavior: still ? 'auto' : 'smooth' })
  }
  // 결과 칸에서는 직전 화면을 뒤에 흐리게 남겨 둡니다
  const last = steps.slice(0, active + 1).filter((s): s is ScreenStep => s.kind !== 'result').pop()!
  const isResult = step.kind === 'result'
  const prev = steps[active - 1]
  // 같은 화면이 이어지면 물러나지 않고 바로 옆으로 움직입니다
  const stay = !isResult && prev && prev.kind !== 'result' && prev.shot.src === step.shot.src && !step.pre
  const close = !isResult && (near || !!stay)
  const shot = !isResult && !near && step.pre ? step.pre : last.shot
  const foot = !isResult && step.says ? layout.foot : layout.edge
  const cam = camera(box, shot, last.rect, last.focus, close, foot, layout)
  const kind = step.kind
  const marked = !isResult && shot === step.shot

  return (
    <div className="sc">
      <div className="sc__steps">
        {steps.map((s, i) => (
          <div
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            className={`sc__step ${i === active ? 'is-active' : ''}`}
          >
            <header>
              <span className={`sc__tag sc__tag--${s.kind}`}>{NAMES[s.kind]}</span>
              <h4>{s.topic}</h4>
            </header>
            {s.kind === 'result' ? (
              <>
                <p className="sc__read">
                  {s.sides.map(readSide).join(' ')} {s.says && `시니어의 말: ${s.says}`}
                </p>
                <p className="sc__line">{s.head}</p>
                {s.lines.map((l, k) => (
                  <p key={k}>{l}</p>
                ))}
              </>
            ) : (
              <>
                <p className="sc__read">
                  {s.shot.alt} {s.says && `시니어의 말: ${s.says}`}
                </p>
                <p className="sc__line">{s.line}</p>
                {s.sub?.map((l, k) => <p key={k}>{l}</p>)}
                {s.method && <p className="smethod">{s.method}</p>}
              </>
            )}
          </div>
        ))}
      </div>

      <div className={`sc__stage sc__stage--${kind}`}>
        <div className="sc__room" ref={stage}>
          <div className="sc__camera" aria-hidden="true" style={{ transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`, '--s': cam.s } as CSSProperties}>
            {shots.map((x) => {
              const d = sizeOf(x.ratio, box, layout)
              const on = x.src === shot.src
              return (
                <div
                  key={x.src}
                  className={`sc__kiosk ${x.ratio < 1 ? 'sc__kiosk--photo' : ''} ${on ? 'is-on' : ''}`}
                  style={{ width: d.w, height: d.h, left: (box.w - d.w) / 2, top: layout.top + (box.h - layout.top - layout.edge - d.h) / 2 }}
                >
                  <img src={url(x.src)} alt="" loading="lazy" draggable={false} />
                  {on && marked && <Mark key={active} rect={last.rect} />}
                </div>
              )
            })}
          </div>

          {(!isResult || step.says) && (
            <div aria-hidden="true" className={`sc__senior ${step.says && (close || isResult) ? 'is-saying' : ''}`}>
              <Senior person={person} mood={kind === 'before' ? 'puzzled' : 'hopeful'} label="" />
              {step.says && (
                <p key={active} className={`sc__say ${!isResult && step.aloud ? 'sc__say--aloud' : ''}`}>
                  {step.says}
                </p>
              )}
            </div>
          )}

          {isResult && (
            <div key={active} aria-hidden="true" className={`sc__result ${step.says ? 'sc__result--says' : ''}`}>
              {step.sides.map((s, i) => (
                <Count key={i} {...s} wait={i * 700} unit={i === 0 && steps.findIndex((x) => x.kind === 'result') === active} />
              ))}
            </div>
          )}

          <div className="sc__bar">
            <div className="sc__switch" role="group" aria-label={`${step.topic} 장면 고르기`} style={{ '--at': KINDS.indexOf(kind) } as CSSProperties}>
              {KINDS.map((k) => (
                <button key={k} type="button" className={k === kind ? 'is-now' : undefined} aria-current={k === kind || undefined} disabled={indexOf(k) < 0} onClick={() => go(k)}>
                  {NAMES[k]}
                </button>
              ))}
            </div>
            <p className="sc__topic" aria-hidden="true">
              <b>{step.topic}</b> <span>{topics.indexOf(step.topic) + 1} / {topics.length}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const Mark = ({ rect: [x, y, w, h] }: { rect: Rect }) => (
  <span className="sc__mark" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }} />
)
