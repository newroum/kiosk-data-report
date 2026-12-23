import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Bubble } from '../components/parts'
import { StepActive } from '../components/Pinned'
import { Crop, DotSet, labelOf, ResultText, Subs } from './pieces'
import type { Card, Story } from './types'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Face({ card, title, noResult }: { card: Card; title: string; noResult?: string }) {
  const head = (
    <header className="card__head">
      <span className="card__stage">{labelOf(card)}</span>
      <h4>{title}</h4>
    </header>
  )
  if (card.kind === 'insight')
    return (
      <>
        {head}
        <p className="card__big">{card.title}</p>
        <p className="sline">{card.why}</p>
        <div className="card__fix">
          <p className="smethod">{card.method}</p>
          <p className="sline">{card.line}</p>
        </div>
      </>
    )
  if (card.kind === 'result')
    return (
      <>
        {head}
        <DotSet dots={card.dots} />
        <div className="card__text">
          <ResultText card={card} />
        </div>
      </>
    )
  return (
    <>
      {head}
      <Crop card={card} map />
      <div className="card__text">
        {card.says && <Bubble kind="reader">{card.says}</Bubble>}
        {card.method && <p className="smethod">{card.method}</p>}
        <p className="sline">{card.line}</p>
        {card.dots && <DotSet dots={[card.dots]} />}
        <Subs items={card.sub} />
        {card.kind === 'after' && noResult && <p className="snote">{noResult}</p>}
      </div>
    </>
  )
}

// 안 1. 카드 더미에서 맨 위 카드를 옆으로 밀면 아래 카드가 나옵니다.
// 다음 카드들은 sticky로 지금 카드 밑에 붙어 있어서, 손가락으로 밀 때 떨리지 않습니다.
export function CardView({ story }: { story: Story }) {
  const cards = story.topics.flatMap((t, topic) => t.cards.map((card) => ({ card, topic, title: t.title, noResult: t.noResult })))
  const n = cards.length
  const view = useRef<HTMLDivElement>(null)
  const faces = useRef<(HTMLDivElement | null)[]>([])
  const tabs = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState(0)
  const topic = cards[now].topic

  useEffect(() => {
    const el = view.current
    if (!el) return
    let frame = 0
    const flat = still()
    const draw = () => {
      frame = 0
      const pos = el.scrollLeft / el.clientWidth
      setNow(Math.min(n - 1, Math.max(0, Math.round(pos))))
      faces.current.forEach((f, i) => {
        if (!f) return
        const d = i - pos
        const deep = Math.min(Math.max(d, 0), 3)
        f.style.transform = flat ? '' : d < 0 ? `rotate(${Math.max(d, -1) * 7}deg)` : `translateY(${deep * 0.75}rem) scale(${1 - deep * 0.045})`
        f.style.visibility = d > 3 || d < -1.2 ? 'hidden' : ''
      })
    }
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    draw()
    el.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [n])

  // 지금 주제의 이름표가 늘 보이게 이름표 줄도 같이 움직입니다.
  useEffect(() => {
    const row = tabs.current
    const b = row?.children[topic] as HTMLElement | undefined
    if (row && b) row.scrollTo({ left: b.offsetLeft - 16, behavior: still() ? 'auto' : 'smooth' })
  }, [topic])

  const go = (i: number) => {
    const el = view.current
    if (el) el.scrollTo({ left: Math.min(n - 1, Math.max(0, i)) * el.clientWidth, behavior: still() ? 'auto' : 'smooth' })
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    go(now + (e.key === 'ArrowRight' ? 1 : -1))
  }

  return (
    <section className="cards" aria-label={`${story.title}. 카드 ${n}장`}>
      <div className="cards__tabs" ref={tabs}>
        {story.topics.map((t, i) => (
          <button key={t.title} type="button" aria-current={i === topic || undefined} onClick={() => go(cards.findIndex((c) => c.topic === i))}>
            {t.title}
          </button>
        ))}
      </div>
      <div className="cards__view" ref={view} tabIndex={0} onKeyDown={onKey} role="group" aria-label="좌우 화살표 키로 넘길 수 있습니다">
        <div className="cards__track" style={{ width: `${n * 100}%` }}>
          {cards.map(({ card, title, noResult }, i) => (
            <div key={i} className="cards__slot" style={{ zIndex: n - i, width: `${100 / n}%` }}>
              <div
                ref={(el) => {
                  faces.current[i] = el
                }}
                className={`card card--${card.kind}`}
              >
                <StepActive.Provider value={i === now}>
                  <Face card={card} title={title} noResult={noResult} />
                </StepActive.Provider>
              </div>
            </div>
          ))}
          {cards.map((_, i) => (
            <i key={i} className="cards__snap" style={{ left: `${(100 * i) / n}%`, width: `${100 / n}%` }} />
          ))}
        </div>
      </div>
      <div className="cards__nav">
        <button type="button" onClick={() => go(now - 1)} disabled={now === 0} aria-label="앞 카드">
          <Arrow back />
        </button>
        <p aria-live="polite">
          <strong>{now + 1}</strong> / {n}
        </p>
        <button type="button" onClick={() => go(now + 1)} disabled={now === n - 1} aria-label="다음 카드">
          <Arrow />
        </button>
      </div>
    </section>
  )
}

export function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M3 12h18M14 5l7 7-7 7" />
    </svg>
  )
}
