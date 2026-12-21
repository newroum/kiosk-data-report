import { useState, type ReactNode } from 'react'

// 전·후 비교 '버튼 판'(12/21 시험용): '고치기 전 | 고친 뒤' 버튼을 누를 때만 화면이 바뀝니다.
// 고치기 전 화면은 회색조, 고친 뒤 화면은 원래 색. 글은 화면 위에 따로 두고 움직이지 않습니다.
// v1의 밀기 방식(FixRow swipe)과 휴대폰에서 견줘 보려고 한 자리에만 씁니다.
type Side = { text: string; img: string; alt: string }

export function Compare({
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
  const [show, setShow] = useState<'before' | 'after'>('before')
  const side = show === 'before' ? before : after
  return (
    <article className={`compare compare--${show}`}>
      <header className="fix__tag">
        {tag}
        {prototype && <span>시제품 화면</span>}
      </header>
      {children && <p className="compare__note">{children}</p>}
      <div className="compare__tabs" role="group" aria-label="고치기 전과 고친 뒤 화면 바꿔 보기">
        <button type="button" aria-pressed={show === 'before'} onClick={() => setShow('before')}>
          고치기 전
        </button>
        <button type="button" aria-pressed={show === 'after'} onClick={() => setShow('after')}>
          고친 뒤
        </button>
      </div>
      <figure className="compare__view">
        <img src={`${import.meta.env.BASE_URL}img/${side.img}`} alt={side.alt} />
        <figcaption>{side.text}</figcaption>
      </figure>
    </article>
  )
}
