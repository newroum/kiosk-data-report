import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Bubble } from '../components/parts'
import { Arrow } from './CardView'
import { Crop, DotSet, labelOf, ResultText, Subs } from './pieces'
import type { Card, Story } from './types'

function Column({ card, count, title, first, noResult }: { card: Card; count: string; title: string; first: boolean; noResult?: string }) {
  return (
    <article className={`step step--${card.kind} ${first ? 'step--first' : ''}`}>
      <p className="step__count">
        {count && `${count} · `}
        {card.kind === 'insight' ? '\u00a0' : title}
      </p>
      <h4>{labelOf(card)}</h4>
      {card.kind === 'insight' ? (
        <>
          <p className="step__big">{card.title}</p>
          <p className="sline">{card.why}</p>
          <div className="step__pic step__fix">
            <p className="smethod">{card.method}</p>
            <p className="sline">{card.line}</p>
          </div>
        </>
      ) : card.kind === 'result' ? (
        <>
          <ResultText card={card} />
          <div className="step__pic">
            <DotSet dots={card.dots} />
          </div>
        </>
      ) : (
        <>
          {card.says && (
            <div className="step__say">
              <Bubble kind="reader">{card.says}</Bubble>
            </div>
          )}
          {card.method && <p className="smethod">{card.method}</p>}
          <p className="sline">{card.line}</p>
          <Subs items={card.sub} />
          {card.kind === 'after' && noResult && <p className="snote">{noResult}</p>}
          <div className="step__pic">
            {card.dots && <DotSet dots={[card.dots]} />}
            <Crop card={card} />
          </div>
        </>
      )}
    </article>
  )
}

// 안 2. 왼쪽 제목은 그대로 있고, 단계가 가는 세로선으로 나뉘어 왼쪽에서 오른쪽으로 이어집니다.
export function StepView({ story }: { story: Story }) {
  const row = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState(0)
  const [end, setEnd] = useState(false)
  // 번호를 세는 주제: '전체 평가'와 '알게 된 점'은 빼고 셉니다.
  const total = story.topics.filter((t) => t.title !== '전체 평가' && t.title !== '알게 된 점').length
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
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const go = (i: number) => {
    const el = row.current
    const f = firsts()[Math.min(Math.max(i, 0), story.topics.length - 1)]
    if (!el || !f) return
    el.scrollTo({ left: f.offsetLeft - el.offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const el = row.current
    const w = el?.querySelector<HTMLElement>('.step')?.offsetWidth ?? 300
    el?.scrollBy({ left: e.key === 'ArrowRight' ? w : -w, behavior: 'smooth' })
  }
  const says = story.topics[now].cards.flatMap((c) => (c.kind === 'before' && c.says ? [c.says] : []))
  const notes = says.length > 0 ? says : story.closing ? [story.closing] : []

  return (
    <section className="steps2" aria-label={`${story.title}. 왼쪽에서 오른쪽으로 이어집니다`}>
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
        {notes.length > 0 && (
          <div className="steps2__note" key={says.length > 0 ? now : 0}>
            {notes.map((s) => (
              <p key={s}>{s}</p>
            ))}
          </div>
        )}
      </div>
      <div className="steps2__row" ref={row} tabIndex={0} onKeyDown={onKey} role="group" aria-label="좌우 화살표 키로 넘길 수 있습니다">
        {story.topics.map((t, i) => (
          <Fragment key={t.title}>
            {t.cards.map((c, k) => (
              <Column key={k} card={c} first={k === 0} title={t.title} noResult={t.noResult} count={i < total ? `${total}${story.unit} 중 ${i + 1}번째` : ''} />
            ))}
          </Fragment>
        ))}
      </div>
      <div className="steps2__nav">
        <button type="button" onClick={() => go(now - 1)} disabled={now === 0} aria-label="앞 주제">
          <Arrow back />
        </button>
        <button type="button" onClick={() => go(now + 1)} disabled={end} aria-label="다음 주제">
          <Arrow />
        </button>
      </div>
    </section>
  )
}
