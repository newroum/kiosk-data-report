import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { DotGrid } from '../components/DotGrid'
import type { Ask, Card, Dots, PickCard, Rect, ResultCard, ScreenCard } from './types'

const url = (src: string) => `${import.meta.env.BASE_URL}img/${src}`
const place = ([x, y, w, h]: Rect) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }) as CSSProperties

export const LABEL = { before: '개선 전', after: '개선 후', result: '결과', insight: '알게 된 점', pick: '고른 화면' } as const
export const labelOf = (c: Card) => (c.kind === 'result' && c.label === null ? null : ((c.kind === 'result' || c.kind === 'pick') && c.label) || LABEL[c.kind])

function useBox() {
  const ref = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 300, h: 220 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return { ref, box }
}

// 크게 볼 자리(focus)가 창에 꽉 차도록 그림의 크기와 위치를 정합니다. 그림은 늘 창을 다 덮습니다.
function fit(box: { w: number; h: number }, ratio: number, [fx, fy, fw, fh]: Rect, zoom: boolean) {
  const cover = Math.max(box.w, box.h / ratio)
  const want = Math.min((box.w * 0.94) / (fw / 100), (box.h * 0.9) / ((fh / 100) * ratio))
  const dw = zoom ? Math.min(Math.max(want, cover), Math.max(cover, box.w * 3)) : cover
  const dh = dw * ratio
  const at = (centre: number, size: number, view: number) => Math.min(0, Math.max(view - size, view / 2 - (centre / 100) * size))
  return { dw, dh, tx: at(fx + fw / 2, dw, box.w), ty: at(fy + fh / 2, dh, box.h) }
}

// 확대한 화면. 옆의 작은 그림은 화면 전체에서 어디를 보고 있는지 알려 줍니다.
export function Crop({ card, map = false }: { card: ScreenCard; map?: boolean }) {
  const { ref, box } = useBox()
  const { shot, rect, focus, kind, draw } = card
  const f = fit(box, shot.ratio, focus, true)
  return (
    <div className={`crop crop--${kind} ${shot.ratio < 1 ? 'crop--flat' : map ? 'crop--map' : ''}`}>
      {map && shot.ratio > 1 && (
        <div className="crop__map" aria-hidden="true">
          <img src={url(shot.src)} alt="" loading="lazy" draggable={false} />
          <span style={place(rect)} />
        </div>
      )}
      <div className={`crop__win ${draw ? 'crop__win--draw' : ''}`} ref={ref}>
        {draw ?? (
          <div className="crop__img" style={{ width: f.dw, height: f.dh, transform: `translate(${f.tx}px, ${f.ty}px)` }}>
            <img src={url(shot.src)} alt={shot.alt} draggable={false} />
            <span className="crop__mark" style={place(rect)} />
          </div>
        )}
      </div>
    </div>
  )
}

export function AskPhoto({ ask: { photo } }: { ask: Ask }) {
  return photo ? <img className="askphoto" src={url(photo.src)} width={photo.size[0]} height={photo.size[1]} alt={photo.alt} loading="lazy" draggable={false} /> : null
}

export function AskOptions({ ask }: { ask: Ask }) {
  return (
    <ol className={`askopts askopts--${ask.options.length}`}>
      {ask.options.map((o, i) => (
        <li key={o} className={i === ask.answer ? 'is-answer' : undefined}>
          <span aria-hidden="true">{i + 1}</span>
          {o}
          {i === ask.answer && <b>정답</b>}
        </li>
      ))}
    </ol>
  )
}

export function DotSet({ dots }: { dots: Dots[] }) {
  return (
    <div className={`sdots ${dots.length > 1 ? 'sdots--two' : ''}`}>
      {dots.map((d) => (
        <DotGrid key={d.label} {...d} />
      ))}
    </div>
  )
}

export function Subs({ items }: { items?: React.ReactNode[] }) {
  return (
    <>
      {items?.map((t, i) => (
        <p key={i} className="ssub">
          {t}
        </p>
      ))}
    </>
  )
}

// 퀴즈에 나온 두 화면을 나란히 두고 고른 사람 수를 적습니다.
export function Picks({ card }: { card: PickCard }) {
  return (
    <div className={`picks ${card.options.length > 1 ? 'picks--two' : ''}`}>
      {card.options.map((o) => (
        <figure key={o.name} className="pick">
          <div className="pick__tile">
            <b>{o.name}</b>
            <img src={url(o.src)} width={o.size[0]} height={o.size[1]} alt={o.alt} loading="lazy" draggable={false} />
          </div>
          <figcaption>
            <strong>{o.count}</strong>/ {card.total}명
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function ResultText({ card }: { card: ResultCard | PickCard }) {
  return (
    <>
      <p className="sline">{card.line}</p>
      <Subs items={card.sub} />
      {card.note && <p className="snote">{card.note}</p>}
    </>
  )
}
