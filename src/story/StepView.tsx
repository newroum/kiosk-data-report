import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { StepActive } from '../components/Pinned'
import { useInView } from '../components/useInView'
import { Arrow } from './CardView'
import { AskOptions, AskPhoto, DotSet, labelOf, Picks, ResultText } from './pieces'
import type { Ask, Card, Story } from './types'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Column({ card, title, count, first }: { card: Card; title: string; count: string; first: boolean }) {
  if (card.kind !== 'result' && card.kind !== 'insight' && card.kind !== 'pick') return null
  return (
    <article className={`step ${first ? 'step--first' : ''} ${card.kind === 'pick' ? 'step--pick' : ''}`}>
      <p className="step__count">{count}</p>
      {/* 이름표가 없는 칸도 화면 낭독기에는 문항 이름을 제목으로 읽어 줍니다 */}
      <h4 className={labelOf(card) ? undefined : 'cards__say'}>{labelOf(card) ?? title}</h4>
      {card.kind === 'insight' ? (
        <>
          <p className="step__big">{card.title}</p>
          <p className="sline">{card.why}</p>
          <div className="step__pic step__fix">
            <p className="card__way-to">개선 방향</p>
            <p className="sline">{card.line}</p>
          </div>
        </>
      ) : (
        <>
          <ResultText card={card} />
          <div className="step__pic">
            {card.kind === 'pick' ? <Picks card={card} /> : <DotSet dots={card.dots} />}
          </div>
        </>
      )}
    </article>
  )
}

// 결과 앞에 두는 문항 칸
function AskColumn({ ask, count }: { ask: Ask; count: string }) {
  return (
    <article className="step step--first step--ask">
      <p className="step__count">{count}</p>
      <h4>퀴즈 문항</h4>
      <p className="sline">{ask.line}</p>
      <div className="step__pic">
        <AskPhoto ask={ask} />
        <AskOptions ask={ask} />
      </div>
    </article>
  )
}

// 컴퓨터의 퀴즈. 왼쪽 제목은 그대로 있고, 문항이 가는 세로선으로 나뉘어 왼쪽에서 오른쪽으로 이어집니다.
export function StepView({ story }: { story: Story }) {
  const row = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const [now, setNow] = useState(0)
  const [end, setEnd] = useState(false)
  // 숫자는 칸마다 따로가 아니라 이 구역이 보일 때 함께 올라갑니다. 오른쪽 끝에 걸친 칸이 0으로 남지 않게 합니다.
  const { ref: section, seen } = useInView<HTMLElement>(0.3)
  const total = story.topics.filter((t) => !t.poll && t.cards.every((c) => c.kind === 'result')).length
  const firsts = () => Array.from(row.current?.querySelectorAll<HTMLElement>('.step--first') ?? [])

  useEffect(() => {
    const el = row.current
    if (!el) return
    const update = () => {
      const last = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      setEnd(last)
      const starts = firsts().map((f) => f.offsetLeft - el.offsetLeft)
      let i = 0
      starts.forEach((s, k) => {
        if (s <= el.scrollLeft + el.clientWidth * 0.2) i = k
      })
      setNow(last ? starts.length - 1 : i)
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame.current)
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // 천천히 출발해 천천히 멈춥니다. 멀리 갈수록 조금 더 오래 걸립니다.
  // 움직이는 동안에는 칸에 달라붙는 기능(scroll-snap)을 꺼야 중간에 튀지 않습니다.
  const glide = (to: number) => {
    const el = row.current
    if (!el) return
    cancelAnimationFrame(frame.current)
    const from = el.scrollLeft
    const goal = Math.min(Math.max(to, 0), el.scrollWidth - el.clientWidth)
    if (still()) {
      el.scrollLeft = goal
      return
    }
    const time = Math.min(1100, 600 + Math.abs(goal - from) * 0.25)
    const begin = performance.now()
    el.style.scrollSnapType = 'none'
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - begin) / time))
      el.scrollLeft = from + (goal - from) * (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2)
      if (p < 1) frame.current = requestAnimationFrame(tick)
      else el.style.scrollSnapType = ''
    }
    frame.current = requestAnimationFrame(tick)
  }
  // 손으로 넘기기 시작하면 움직임을 바로 멈춥니다.
  const stop = () => {
    cancelAnimationFrame(frame.current)
    if (row.current) row.current.style.scrollSnapType = ''
  }
  const go = (i: number) => {
    const el = row.current
    const f = firsts()[Math.min(Math.max(i, 0), story.topics.length - 1)]
    if (el && f) glide(f.offsetLeft - el.offsetLeft)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    go(now + (e.key === 'ArrowRight' ? 1 : -1))
  }

  return (
    <section ref={section} className="steps2" aria-label={`${story.title}. 왼쪽에서 오른쪽으로 이어집니다`}>
      <div className="steps2__side">
        <h3>{story.title}</h3>
        <ol>
          {story.topics.map((t, i) => (
            <li key={t.title}>
              <button type="button" aria-current={i === now || undefined} onClick={() => go(i)}>
                {t.title}
              </button>
            </li>
          ))}
        </ol>
        {story.closing && <p className="steps2__note">{story.closing}</p>}
      </div>
      <div className="steps2__row" ref={row} tabIndex={0} onKeyDown={onKey} onWheel={stop} onPointerDown={stop} role="group" aria-label="좌우 화살표 키로 넘길 수 있습니다">
        <StepActive.Provider value={seen}>
          {story.topics.flatMap((t, i) =>
            t.cards.flatMap((c, k) => {
              const count = t.poll ? `정답이 없는 ${story.unit} · ${t.title}` : i < total ? `${total}${story.unit} 중 ${i + 1}번째 · ${t.title}` : '\u00a0'
              const ask = c.kind === 'result' ? c.ask : undefined
              return [
                ...(ask ? [<AskColumn key={`${i}-${k}-ask`} ask={ask} count={count} />] : []),
                <Column key={`${i}-${k}`} card={c} title={t.title} first={k === 0 && !ask} count={count} />,
              ]
            }),
          )}
        </StepActive.Provider>
      </div>
      <div className="steps2__nav">
        <button type="button" onClick={() => go(now - 1)} disabled={now === 0} aria-label="앞 문항">
          <Arrow back />
        </button>
        <button type="button" onClick={() => go(now + 1)} disabled={end} aria-label="다음 문항">
          <Arrow />
        </button>
      </div>
    </section>
  )
}
