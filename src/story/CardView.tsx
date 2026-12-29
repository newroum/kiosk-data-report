import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Bubble } from '../components/parts'
import { StepActive } from '../components/Pinned'
import { AskOptions, AskPhoto, Crop, DotSet, labelOf, Picks, ResultText, Subs } from './pieces'
import type { Ask, Card, ResultCard, Story } from './types'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 카드 한 장에는 한 가지만 담습니다(12/23 Rom: 카드가 너무 가득 참).
// 개선 전 카드는 둘로 나눕니다: 화면과 설명 한 장, 응답한 사람 수 한 장.
type Page = Card | (Omit<ResultCard, 'kind'> & { kind: 'count' }) | (Ask & { kind: 'ask' })
// 두 화면 중 고르기는 '가'와 '나'를 한 카드에 나란히 둡니다(12/29 Rom). 그림 아래에는 그림 설명이 아니라 알게 된 것을 적고, 사람 수를 되풀이하는 문장은 뺍니다.
const split = (c: Card): Page[] =>
  c.kind === 'pick'
    ? [{ ...c, sub: c.phoneSub ?? c.sub }]
    :
  c.kind === 'before' && c.dots
    ? [
        { ...c, line: null, dots: undefined, sub: c.sub?.slice(0, 1) },
        { kind: 'count', label: '개선 전', line: c.line, dots: [c.dots], sub: c.sub?.slice(1) },
      ]
    : c.kind === 'result' && c.ask
      ? [{ ...c.ask, kind: 'ask' }, c] // 무엇을 물었는지 먼저 보고, 다음 카드에서 결과를 봅니다
      : [c]

function Face({ card, title }: { card: Page; title: string }) {
  const stage = card.kind === 'count' ? card.label : card.kind === 'ask' ? '퀴즈 문항' : labelOf(card)
  const head = (
    <header className="card__head">
      {stage && <span className="card__stage">{stage}</span>}
      <h4 className={labelOf(card as Card) === title ? 'cards__say' : undefined}>{title}</h4>
    </header>
  )
  if (card.kind === 'ask')
    return (
      <>
        {head}
        <AskPhoto ask={card} />
        <div className="card__text">
          <p className="sline">{card.line}</p>
          <AskOptions ask={card} />
        </div>
      </>
    )
  if (card.kind === 'insight')
    return (
      <>
        {head}
        <p className="card__big">{card.title}</p>
        <p className="sline">{card.why}</p>
        <div className="card__fix">
          <p className="card__way-to">개선 방향</p>
          <p className="sline">{card.line}</p>
        </div>
      </>
    )
  if (card.kind === 'pick')
    return (
      <>
        {head}
        <Picks card={card} />
        <div className="card__text">
          <ResultText card={card} />
        </div>
      </>
    )
  if (card.kind === 'result' || card.kind === 'count')
    return (
      <>
        {head}
        <DotSet dots={card.dots} />
        <div className="card__text">
          <ResultText card={{ ...card, kind: 'result' }} />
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
        {card.line && <p className="sline">{card.line}</p>}
        <Subs items={card.sub} />
      </div>
    </>
  )
}

// 휴대폰과 태블릿. 카드 더미에서 맨 위 카드를 옆으로 밀면 아래 카드가 나옵니다.
// 다음 카드들은 sticky로 지금 카드 밑에 붙어 있어서, 손가락으로 밀 때 떨리지 않습니다.
export function CardView({ story }: { story: Story }) {
  const cards = story.topics.flatMap((t, topic) =>
    t.cards.flatMap(split).map((card) => ({ kind: card.kind, topic, title: t.title, face: <Face card={card} title={t.title} /> })),
  )
  return <CardDeck title={story.title} cards={cards} tabs={story.topics.map((t) => t.title)} />
}

export type DeckCard = { kind: string; topic: number; title: string; face: ReactNode }

export function CardDeck({ title, cards, tabs: names }: { title: string; cards: DeckCard[]; tabs?: string[] }) {
  const n = cards.length
  const view = useRef<HTMLDivElement>(null)
  const faces = useRef<(HTMLDivElement | null)[]>([])
  const tabs = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState(0)
  const topic = cards[now].topic
  const start = cards.findIndex((c) => c.topic === topic)
  const count = cards.filter((c) => c.topic === topic).length
  // 점은 지금 주제의 카드 수만큼. 카드가 모두 12장 이하면(퀴즈) 전체를 셉니다
  const dots = n <= 12 ? { start: 0, count: n } : { start, count }
  const drawNow = useRef(() => {})
  const moving = useRef<{ anim: Animation; ghost: HTMLElement } | null>(null)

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
        f.style.transform = flat ? '' : d < 0 ? `rotate(${Math.max(d, -1) * 7}deg)` : `translateY(${deep * 0.5}rem) scale(${1 - deep * 0.045})`
        f.style.visibility = d > 3 || d < -1.2 ? 'hidden' : ''
      })
    }
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    drawNow.current = draw
    draw()
    el.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      moving.current?.anim.cancel()
      moving.current?.ghost.remove()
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

  // 버튼으로 넘길 때는 몇 장을 건너뛰든 카드 한 장만 천천히 움직입니다(12/23 Rom: 여러 장이 한꺼번에 넘어가 급해 보임).
  //  앞으로: 지금 카드의 사본이 옆으로 빠지면서, 밑에 있던 새 카드가 드러납니다.
  //  뒤로: 돌아갈 카드가 옆에서 들어와 지금 카드 위에 얹힙니다.
  const go = (to: number) => {
    const el = view.current
    const i = Math.min(n - 1, Math.max(0, to))
    if (!el || i === now) return
    moving.current?.anim.finish()
    const old = faces.current[now]
    const next = faces.current[i]
    const ghost = old?.cloneNode(true) as HTMLElement | undefined
    el.scrollTo({ left: i * el.clientWidth, behavior: 'instant' })
    drawNow.current()
    if (still() || !next || !ghost) return
    const forward = i > now
    ghost.classList.add('card--ghost')
    ghost.setAttribute('aria-hidden', 'true')
    ghost.style.transform = ''
    ghost.style.visibility = ''
    if (forward) next.after(ghost)
    else next.before(ghost)
    const away = { transform: 'translateX(-112%) rotate(-7deg)' }
    const rest = { transform: 'none' }
    const anim = (forward ? ghost : next).animate(forward ? [rest, away] : [away, rest], {
      duration: 850,
      easing: 'cubic-bezier(.45, .05, .2, 1)', // 천천히 출발해 천천히 멈춥니다
    })
    const clean = () => {
      ghost.remove()
      if (moving.current?.anim === anim) moving.current = null
    }
    anim.onfinish = clean
    anim.oncancel = clean
    moving.current = { anim, ghost }
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    go(now + (e.key === 'ArrowRight' ? 1 : -1))
  }

  return (
    <section className="cards" aria-label={`${title}. 카드 ${n}장`}>
      {names && (
        <div className="cards__tabs" ref={tabs}>
          {names.map((name, i) => (
            <button key={name} type="button" aria-current={i === topic || undefined} onClick={() => go(cards.findIndex((c) => c.topic === i))}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div className="cards__view" ref={view} tabIndex={0} onKeyDown={onKey} role="group" aria-label="좌우 화살표 키로 넘길 수 있습니다">
        <div className="cards__track" style={{ width: `${n * 100}%` }}>
          {cards.map(({ kind, face }, i) => (
            <div key={i} className="cards__slot" style={{ zIndex: n - i, width: `${100 / n}%` }}>
              <div
                ref={(el) => {
                  faces.current[i] = el
                }}
                className={`card card--${kind}`}
              >
                <StepActive.Provider value={i === now}>{face}</StepActive.Provider>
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
          <Chevron back />
        </button>
        <span className="cards__dots" aria-hidden="true">
          {Array.from({ length: dots.count }, (_, i) => (
            <i key={i} className={i === now - dots.start ? 'is-now' : undefined} />
          ))}
        </span>
        <p className="cards__say" aria-live="polite">
          {cards[now].title}, {count}장 중 {now - start + 1}번째
        </p>
        <button type="button" onClick={() => go(now + 1)} disabled={now === n - 1} aria-label="다음 카드">
          <Chevron />
        </button>
      </div>
    </section>
  )
}

// 휴대폰의 넘기기 버튼은 꺾쇠 그림만 두고 누르는 자리는 48px로 넓게 둡니다(12/24 Rom: 버튼이 부담스러움)
function Chevron({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

export function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M3 12h18M14 5l7 7-7 7" />
    </svg>
  )
}
