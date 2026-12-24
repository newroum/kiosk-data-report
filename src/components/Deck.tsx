import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { StepActive } from './Pinned'
import { type BubbleKind } from './parts'

// 넘겨 보는 카드 묶음(12/21 Rom): 앱 온보딩처럼 화면 전체가 한 장씩 나오고, 옆으로 넘깁니다.
// 문제 칸과 고친 화면 칸이 각각 한 묶음이고, 두 묶음의 카드 순서가 같습니다(문제 2번 ↔ 고친 화면 2번).
// - 화면은 자르지 않고 전체를 보여 주고, 해당 자리에만 테두리를 칩니다.
// - 카드 한 장에 한 가지: 화면 → 말 → 제목 → 한두 문장.
// - 상자 안에 상자를 두지 않습니다(12/21 Rom): 테두리는 키오스크 화면에만. 카드·말풍선에는 테두리가 없습니다.
// - 글자는 크기 둘(본문·작은 글), 굵기 둘(보통·굵게)만 씁니다.
// - 넘길 때만 움직입니다. 점 표시는 카드 아래 가운데, 양옆에 '이전·다음'. 다음 카드가 옆에 살짝 보입니다.
// - 카드에는 화면 한 장과 한두 문장만. 숫자 그림과 덧붙이는 설명은 카드 밖 세로 영역(detail)에 둡니다.
type Voice = { kind: BubbleKind; text: string; tag?: string }
export type DeckCard = {
  title: string
  // 어느 화면인지 (예: '첫 화면', '입장권 고르기'). 제목 위에 작게 붙습니다.
  where?: string
  shot: { src: string; ratio: number; alt: string }
  // 화면에서 표시할 자리 (왼쪽, 위, 너비, 높이. 0~100, 화면 전체에 대한 비율)
  rect?: [number, number, number, number]
  // 한 화면에서 두 자리를 함께 표시할 때 (예: 카페 장바구니의 버튼 두 개)
  rects?: [number, number, number, number][]
  says?: Voice[]
  children: ReactNode
  // 카드 밖(점 표시 아래) 세로 영역에 나오는 근거: 숫자 그림과 덧붙이는 설명. 지금 카드의 것만 보입니다.
  detail?: ReactNode
}

const NUM = '①②③④⑤⑥⑦⑧⑨'

export function Deck({ tone, label, cards }: { tone: 'problem' | 'fixed'; label: string; cards: DeckCard[] }) {
  const track = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)

  // 가운데에 가장 많이 보이는 카드를 지금 카드로 봅니다.
  useEffect(() => {
    const root = track.current
    if (!root || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.6) setActive(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { root, threshold: [0.6] },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [cards.length])

  const go = (i: number) => {
    const el = items.current[Math.max(0, Math.min(cards.length - 1, i))]
    const root = track.current
    if (!el || !root) return
    root.scrollTo({ left: el.offsetLeft - (root.clientWidth - el.clientWidth) / 2, behavior: 'smooth' })
  }

  return (
    <section className={`deck deck--${tone}`} aria-label={label}>
      <div
        className="deck__track"
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(active + 1)
          if (e.key === 'ArrowLeft') go(active - 1)
        }}
      >
        {cards.map((c, i) => (
          <article
            key={c.title}
            className={`deck__card ${i === active ? 'is-active' : ''}`}
            data-i={i}
            ref={(el) => {
              items.current[i] = el
            }}
            aria-label={`${cards.length}장 중 ${i + 1}번째: ${c.title}`}
          >
            <div className="deck__screen" style={{ '--ratio': c.shot.ratio } as CSSProperties}>
              <img src={`${import.meta.env.BASE_URL}img/${c.shot.src}`} alt={c.shot.alt} loading="lazy" draggable={false} />
              {(c.rects ?? (c.rect ? [c.rect] : [])).map((r, k, all) => (
                <span
                  key={k}
                  className={`deck__mark ${all.length > 1 ? 'deck__mark--multi' : ''}`}
                  style={{ left: `${r[0]}%`, top: `${r[1]}%`, width: `${r[2]}%`, height: `${r[3]}%` }}
                />
              ))}
            </div>
            <div className="deck__text">
              {c.says && (
                <div className="deck__say">
                  {c.says.map((v) => (
                    <p key={v.text} className="deck__quote">
                      “{v.text}”
                    </p>
                  ))}
                </div>
              )}
              <h4>
                <b>{NUM[i]}</b>
                <span>
                  {c.where && <small>{c.where}</small>}
                  {c.title}
                </span>
              </h4>
              {c.children}
            </div>
          </article>
        ))}
      </div>
      <div className="deck__nav">
        <button type="button" onClick={() => go(active - 1)} disabled={active === 0}>
          이전
        </button>
        <ol className="deck__dots" aria-hidden="true">
          {cards.map((c, i) => (
            <li key={c.title} className={i === active ? 'is-on' : ''} />
          ))}
        </ol>
        <button type="button" className="deck__next" onClick={() => go(active + 1)} disabled={active === cards.length - 1}>
          다음
        </button>
      </div>
      {cards[active]?.detail && (
        <div className="deck__detail" key={active}>
          <StepActive.Provider value={true}>{cards[active].detail}</StepActive.Provider>
        </div>
      )}
    </section>
  )
}
