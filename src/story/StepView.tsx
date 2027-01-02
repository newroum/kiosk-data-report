import { useState, type KeyboardEvent } from 'react'
import { StepActive } from '../components/Pinned'
import { useInView } from '../components/useInView'
import { Arrow } from './CardView'
import { AskOptions, AskPhoto, DotSet, Picks, ResultText } from './pieces'
import type { Card, Story } from './types'

// 문항 하나. 문제가 있으면 왼쪽에 문제, 오른쪽에 결과를 둡니다. 두 화면 중 고르는 문항은 왼쪽이 두 화면입니다.
function Body({ card }: { card: Card }) {
  if (card.kind === 'pick')
    return (
      <div className="qstep__cols qstep__cols--pick">
        <Picks card={card} />
        <div className="qstep__text">
          <ResultText card={card} />
        </div>
      </div>
    )
  if (card.kind !== 'result') return null
  return (
    <div className="qstep__cols">
      {card.ask && (
        <div className="qstep__ask">
          <p className="qstep__label">퀴즈 문항</p>
          <p className="sline">{card.ask.line}</p>
          <AskPhoto ask={card.ask} />
          <AskOptions ask={card.ask} />
        </div>
      )}
      <div className="qstep__text">
        <DotSet dots={card.dots} />
        <ResultText card={card} />
      </div>
    </div>
  )
}

// 컴퓨터의 퀴즈(2027-01-02 Rom: 내용이 잘리고 한 화면에 너무 많음). 왼쪽에서 문항을 고르면 오른쪽에 그 문항 하나만 보입니다.
// 일곱 문항을 같은 자리에 겹쳐 두고 하나만 보이게 해서, 문항을 바꿔도 상자 높이가 그대로입니다.
export function StepView({ story }: { story: Story }) {
  const [now, setNow] = useState(0)
  const { ref: section, seen } = useInView<HTMLElement>(0.3)
  const last = story.topics.length - 1
  const total = story.topics.filter((t) => !t.poll).length
  const go = (i: number) => setNow(Math.min(Math.max(i, 0), last))
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    go(now + (e.key === 'ArrowRight' ? 1 : -1))
  }

  return (
    <>
      <section ref={section} className="steps2" aria-label={story.title} onKeyDown={onKey}>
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
          <div className="steps2__nav">
            <button type="button" onClick={() => go(now - 1)} disabled={now === 0} aria-label="앞 문항">
              <Arrow back />
            </button>
            <button type="button" onClick={() => go(now + 1)} disabled={now === last} aria-label="다음 문항">
              <Arrow />
            </button>
          </div>
        </div>
        <div className="steps2__stage" aria-live="polite">
          {story.topics.map((t, i) => (
            <StepActive.Provider key={t.title} value={seen && i === now}>
              <article className={`qstep ${i === now ? 'is-now' : ''}`}>
                <p className="step__count">{t.poll ? `정답이 없는 ${story.unit} · 선호도` : `${total}${story.unit} 중 ${i + 1}번째`}</p>
                <h4>{t.title}</h4>
                {t.cards.map((c, k) => (
                  <Body key={k} card={c} />
                ))}
              </article>
            </StepActive.Provider>
          ))}
        </div>
      </section>
      {story.closing && <p className="steps2__after">{story.closing}</p>}
    </>
  )
}
