import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { DotGrid } from '../components/DotGrid'
import type { Card, Dots, Rect, ResultCard, ScreenCard } from './types'

const url = (src: string) => `${import.meta.env.BASE_URL}img/${src}`
const place = ([x, y, w, h]: Rect) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }) as CSSProperties

export const LABEL = { before: '개선 전', after: '개선 후', result: '결과', insight: '알게 된 점' } as const
export const labelOf = (c: Card) => (c.kind === 'result' && c.label) || LABEL[c.kind]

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
  const { shot, rect, focus, kind } = card
  const f = fit(box, shot.ratio, focus, true)
  return (
    <div className={`crop crop--${kind} ${map && shot.ratio > 1 ? 'crop--map' : ''}`}>
      {map && shot.ratio > 1 && (
        <div className="crop__map" aria-hidden="true">
          <img src={url(shot.src)} alt="" loading="lazy" draggable={false} />
          <span style={place(rect)} />
        </div>
      )}
      <div className="crop__win" ref={ref}>
        <div className="crop__img" style={{ width: f.dw, height: f.dh, transform: `translate(${f.tx}px, ${f.ty}px)` }}>
          <img src={url(shot.src)} alt={shot.alt} draggable={false} />
          <span className="crop__mark" style={place(rect)} />
        </div>
      </div>
    </div>
  )
}

// 키오스크 화면 하나와, 그 위에 떠 있는 확대 조각. 같은 화면을 쓰는 카드가 둘이면 조각도 둘입니다.
export function Phone({ cards }: { cards: ScreenCard[] }) {
  const { ref, box } = useBox()
  const { shot, kind } = cards[0]
  // 확대 조각들이 모두 창 안에 들어오게, 조각들의 가운데를 봅니다.
  const top = Math.min(...cards.map((c) => c.focus[1]))
  const end = Math.max(...cards.map((c) => c.focus[1] + c.focus[3]))
  const f = fit(box, shot.ratio, [cards[0].focus[0], top, cards[0].focus[2], end - top], false)
  const photo = shot.ratio < 1
  const tileW = box.w * 1.16
  return (
    <figure className={`phone phone--${kind}`}>
      <figcaption>{LABEL[kind]}</figcaption>
      <div className="phone__body" ref={ref}>
        <div className="phone__win">
          <div className="crop__img" style={{ width: f.dw, height: f.dh, transform: `translate(${f.tx}px, ${f.ty}px)` }}>
            <img src={url(shot.src)} alt={shot.alt} draggable={false} />
            {photo && <span className="crop__mark" style={place(cards[0].rect)} />}
          </div>
        </div>
        {!photo &&
          cards.map((c) => {
            const [fx, fy, fw, fh] = c.focus
            const iw = tileW / (fw / 100)
            const h = (fh / 100) * iw * shot.ratio
            const y = f.ty + ((fy + fh / 2) / 100) * f.dh - h / 2
            return (
              <div key={fy} className="phone__tile" aria-hidden="true" style={{ width: tileW, height: h, left: box.w * -0.08, top: Math.min(Math.max(y, 12), box.h - h - 28) }}>
                <div className="crop__img" style={{ width: iw, height: iw * shot.ratio, transform: `translate(${(-fx / 100) * iw}px, ${(-fy / 100) * iw * shot.ratio}px)` }}>
                  <img src={url(shot.src)} alt="" draggable={false} />
                  <span className="crop__mark" style={place(c.rect)} />
                </div>
              </div>
            )
          })}
      </div>
    </figure>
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

export function ResultText({ card }: { card: ResultCard }) {
  return (
    <>
      <p className="sline">{card.line}</p>
      <Subs items={card.sub} />
      {card.note && <p className="snote">{card.note}</p>}
    </>
  )
}
