import type { ReactNode } from 'react'

// 고친 자리만 확대해서 보여 주는 전·후 카드.
// 카드마다 '1장 카페 ③' 같은 표시를 달아 1장의 어느 문제를 고친 것인지 알려 줍니다.
// quote: 관찰에서 실제로 나온 말(확인된 것만)
// say: 시니어 인물의 말(reader, 점선 풍선) 또는 속마음(answer, 생각 풍선). 설문 글·답을 말투로 옮긴 것
type Side = {
  text: string
  img?: string
  alt?: string
  slot?: string
  small?: string
  quote?: string
  say?: { kind: 'reader' | 'answer'; text: string }
}

function Half({ kind, side }: { kind: 'before' | 'after'; side: Side }) {
  return (
    <div className={`fix__half fix__half--${kind}`}>
      <span className="fix__label">{kind === 'before' ? '고치기 전' : '고친 뒤'}</span>
      <p>{side.text}</p>
      {side.small && <p className="fix__small">{side.small}</p>}
      {side.img ? (
        <img src={`${import.meta.env.BASE_URL}img/${side.img}`} alt={side.alt ?? ''} loading="lazy" />
      ) : side.slot ? (
        <div className="fix__slot">{side.slot} 들어갈 곳</div>
      ) : null}
      {side.say && (
        <figure className={`bubble bubble--${side.say.kind} fix__quote`}>
          <blockquote>{side.say.text}</blockquote>
        </figure>
      )}
      {side.quote && (
        <figure className="bubble bubble--observed fix__quote">
          <blockquote>{side.quote}</blockquote>
        </figure>
      )}
    </div>
  )
}

export function Fix({
  tag,
  prototype,
  before,
  after,
  children,
}: {
  tag: string
  prototype?: boolean
  before: Side
  after: Side
  children?: ReactNode
}) {
  return (
    <article className="fix">
      <header className="fix__tag">
        {tag}
        {prototype && <span>시제품 화면</span>}
      </header>
      {children && <p className="fix__note">{children}</p>}
      <Half kind="before" side={before} />
      <div className="fix__arrow" aria-hidden="true">
        ↓
      </div>
      <Half kind="after" side={after} />
    </article>
  )
}

// 카드가 세 장 이상이면 옆으로 넘기고(swipe), 두 장 이하면 세로로 둡니다.
export function FixRow({ swipe, children }: { swipe?: boolean; children: ReactNode }) {
  return (
    <div className="fixrow-wrap">
      <div className={`fixrow ${swipe ? 'fixrow--swipe' : ''}`}>{children}</div>
      {swipe && <p className="fixrow__hint">옆으로 넘겨 보세요 →</p>}
    </div>
  )
}

// 고친 화면 칸(전체 화면을 순서대로 걷는 장면)에서, 그 자리의 고치기 전 모습을 작게 곁들이는 조각.
// 회색조로 보여 줘서 고친 화면(원래 색)과 한눈에 구분됩니다.
export function BeforeInset({ text, img, alt }: { text: string; img?: string; alt?: string }) {
  return (
    <figure className="before-inset">
      <figcaption>
        <span className="fix__label">고치기 전</span>
        {text}
      </figcaption>
      {img && <img src={`${import.meta.env.BASE_URL}img/${img}`} alt={alt ?? ''} loading="lazy" />}
    </figure>
  )
}

// 고친 방법 이름표: 어느 방법으로 고쳤는지 작게 붙입니다. 끝의 '모아 보기'에서 다시 만납니다.
export function MethodTag({ children }: { children: ReactNode }) {
  return <p className="method-tag">{children}</p>
}
