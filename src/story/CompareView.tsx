import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Call, Compare, Cut, Pair, Screen, Side, Total } from './compare'

// 컴퓨터(1280px 이상)의 고궁·카페. 카드는 한 줄에 하나, 카드 안은 왼쪽이 개선 전, 오른쪽이 개선 후입니다(12/23 Rom).
// 간격은 KRDS 값을 따릅니다: 두 칸 사이 24, 칸 안쪽 40, 제목과 칸 24, 카드와 카드 80.
// 휴대폰과 태블릿은 넘기는 카드(CardView)를 씁니다.
const url = (src: string) => `${import.meta.env.BASE_URL}img/${src}`

function Num({ side, kind, showTotal, dots }: { side: Side; kind: 'before' | 'after'; showTotal: boolean; dots: boolean }) {
  const { count, total, none = 0, what } = side
  return (
    <div className={`cnum cnum--${kind}`}>
      <p className="cnum__big">
        {showTotal && <span>{total}명 중 </span>}
        <strong>{count}</strong>
        <small>명</small>
      </p>
      {dots && (
        <div className="cnum__dots" role="img" aria-label={`${total}명 중 ${count}명${none ? `, 무응답 ${none}명` : ''}`}>
          {Array.from({ length: total }, (_, i) => (
            <i key={i} className={i < count ? 'is-on' : i >= total - none ? 'is-none' : undefined} />
          ))}
        </div>
      )}
      <p className="cnum__what">{what}</p>
    </div>
  )
}

const cutStyle = ({ ratio, rect }: Cut) => {
  const [x, y, w, h] = rect.map((v) => v / 100)
  return { '--x': x, '--y': y, '--w': w, '--h': h, '--ar': w / (h * ratio) } as CSSProperties
}

// 바뀐 곳만 크게 자른 그림. 옆의 작은 그림은 화면 전체에서 어디인지 알려 줍니다.
function Shot({ cut }: { cut: Cut }) {
  const { src, alt, cap } = cut
  return (
    <figure className={`cshot ${src ? '' : 'cshot--empty'}`} style={cutStyle(cut)}>
      {cap && <figcaption>{cap}</figcaption>}
      <div className="cshot__crop">{src ? <img src={url(src)} alt={alt} loading="lazy" draggable={false} /> : <span>{alt}</span>}</div>
      {src && (
        <div className="cshot__map" aria-hidden="true">
          <img src={url(src)} alt="" loading="lazy" draggable={false} />
          <i />
        </div>
      )}
    </figure>
  )
}

// 연출 1. 바뀐 부분을 키오스크 화면 앞으로 크게 띄웁니다.
function PopStage({ cut }: { cut: Cut }) {
  return (
    <figure className="cstage cstage--pop">
      <figcaption>{cut.cap}</figcaption>
      <div className="cstage__room">
        <div className="ckiosk" aria-hidden="true">
          <img src={url(cut.src!)} alt="" loading="lazy" draggable={false} />
        </div>
        <div className="cshot__crop cstage__tile" style={cutStyle(cut)}>
          <img src={url(cut.src!)} alt={cut.alt} loading="lazy" draggable={false} />
        </div>
      </div>
    </figure>
  )
}

// 연출 2. 누르는 버튼과 다음 화면을 점선으로 잇습니다.
function LinkStage({ cut, next }: { cut: Cut; next: Cut }) {
  return (
    <figure className="cstage cstage--link">
      <figcaption>{cut.cap}</figcaption>
      <div className="cstage__room">
        <div className="ckiosk" aria-hidden="true">
          <img src={url(cut.src!)} alt="" loading="lazy" draggable={false} />
        </div>
        <div className="cshot__crop cstage__tile" style={cutStyle(cut)}>
          <img src={url(cut.src!)} alt={cut.alt} loading="lazy" draggable={false} />
        </div>
        <span className="cstage__line" aria-hidden="true">
          <i />
        </span>
        <div className="ckiosk">
          <img src={url(next.src!)} alt={next.alt} loading="lazy" draggable={false} />
        </div>
      </div>
    </figure>
  )
}

// 크게 띄운 글자와 버튼. 캡처를 키우면 흐려져서, 시제품과 같은 모양으로 다시 그린 것입니다.
function Drawn({ shape, text }: Pick<Call, 'shape' | 'text'>) {
  return (
    <span className={`cdraw cdraw--${shape}`}>
      {shape === 'size' && (
        <>
          <span className="cdraw__ask">
            <b aria-hidden="true">2</b>어떤 크기로 드릴까요?
          </span>
          <span className="cdraw__cup">
            <svg width="30" height="38" viewBox="0 0 36 46" fill="currentColor" aria-hidden="true">
              <path d="M6 0h24l2 6H4zM1 8h34v5H1zM4 15h28l-3.4 29a2 2 0 0 1-2 2H9.4a2 2 0 0 1-2-2z" />
            </svg>
            {text}
          </span>
        </>
      )}
      {shape === 'wheel' && (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="휠체어 그림">
          <circle cx="12" cy="4" r="2" />
          <path d="M19 13v-2c-1.54.02-3.09-.75-4.07-1.83l-1.29-1.43c-.17-.19-.38-.34-.61-.45-.01 0-.01-.01-.02-.01H13c-.35-.2-.75-.3-1.19-.26C10.76 7.11 10 8.04 10 9.09V15c0 1.1.9 2 2 2h5v5h2v-5.5c0-1.1-.9-2-2-2h-3v-3.45c1.29 1.07 3.25 1.94 5 1.95zm-6.17 5c-.41 1.16-1.52 2-2.83 2-1.66 0-3-1.34-3-3 0-1.31.84-2.41 2-2.83V12.1c-2.28.46-4 2.48-4 4.9 0 2.76 2.24 5 5 5 2.42 0 4.44-1.72 4.9-4h-2.07z" />
        </svg>
      )}
      {shape === 'dark' && (
        <svg width="28" height="26" viewBox="0 0 28 26" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="24" height="22" rx="3" />
          <path d="M2 16h24v8H2z" fill="currentColor" />
          <path d="M14 5v7m-3.5-3L14 12.5 17.5 9" strokeLinecap="round" />
        </svg>
      )}
      {shape !== 'size' && text}
      {shape === 'pill' && (
        <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 2l6 6-6 6" />
        </svg>
      )}
    </span>
  )
}

// 연출 3. 화면에서 바뀐 곳을 선으로 짚어 옆에 크게 띄웁니다. start: 이 화면의 첫 번호
function CallStage({ screen: { src, alt, ratio = 1, view = [0, 0, 100, 100], items }, start }: { screen: Screen; start: number }) {
  const room = useRef<HTMLDivElement>(null)
  const [lines, setLines] = useState<{ d: string; x: number; y: number }[]>([])
  useEffect(() => {
    const el = room.current
    if (!el || !src) return
    const draw = () => {
      const o = el.getBoundingClientRect()
      const edge = el.querySelector('.ckiosk')!.getBoundingClientRect().right - o.left
      const pops = el.querySelectorAll('.ccall__pop')
      setLines(
        Array.from(el.querySelectorAll('.cspot'), (spot, i) => {
          const a = spot.getBoundingClientRect()
          const b = pops[i].getBoundingClientRect()
          const x = b.left - o.left
          const y = b.top + b.height / 2 - o.top
          // under: 옆 버튼의 글자를 가리지 않게 표시한 자리 아래로 내려와 지나갑니다
          const from = items[i].under ? `M${a.left + a.width / 2 - o.left} ${a.bottom - o.top}v7` : `M${a.right - o.left} ${a.top + a.height / 2 - o.top}`
          return { d: `${from}H${edge + [14, 26][i % 2]}V${y}H${x}`, x, y }
        }),
      )
    }
    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(el)
    // 그림이 늦게 뜨면 표시한 자리도 그때 정해지므로 화면도 함께 지켜봅니다
    ro.observe(el.querySelector('.ckiosk__screen')!)
    return () => ro.disconnect()
  }, [items, src])
  const [vx, vy, vw, vh] = view
  return (
    <div className={`ccalls ${src ? '' : 'ccalls--only'}`} ref={room}>
      {src && (
        <div className={`ckiosk ckiosk--view ${vy > 0 ? 'is-cut-top' : ''} ${vy + vh < 100 ? 'is-cut-end' : ''}`} style={{ '--ar': vw / (vh * ratio) } as CSSProperties}>
          <div className="ckiosk__screen" style={{ width: `${10000 / vw}%`, transform: `translate(${-vx}%, ${-vy}%)` }}>
            <img src={url(src)} alt={alt} loading="lazy" draggable={false} />
            {items.map(({ rect: [x, y, w, h] = [0, 0, 0, 0] }, i) => (
              <span key={i} className="cspot" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }} />
            ))}
          </div>
        </div>
      )}
      <ol className="ccalls__list" start={start}>
        {items.map((c, i) => (
          <li key={c.title} className="ccall">
            <h5>
              <b className="cno" aria-hidden="true">
                {start + i}
              </b>
              {c.title}
            </h5>
            <div className="ccall__pop">
              {c.cut ? (
                <div className="cshot__crop" style={cutStyle(c.cut)}>
                  <img src={url(c.cut.src!)} alt={c.cut.alt} loading="lazy" draggable={false} />
                </div>
              ) : (
                <Drawn shape={c.shape} text={c.text} />
              )}
            </div>
          </li>
        ))}
      </ol>
      <svg className="ccalls__lines" aria-hidden="true">
        {lines.map((l, i) => (
          <g key={i}>
            <path d={l.d} />
            <circle cx={l.x} cy={l.y} r="7" />
          </g>
        ))}
      </svg>
    </div>
  )
}

function After({ pair: { now = [], stage, next } }: { pair: Pair }) {
  if (stage === 'pop') return <PopStage cut={now[0]} />
  if (stage === 'link' && next) return <LinkStage cut={now[0]} next={next} />
  return now.map((c) => <Shot key={c.src} cut={c} />)
}

function CompareCard({ pair }: { pair: Pair }) {
  const { before, after, screens } = pair
  const differ = !after || before.total !== after.total
  const starts = screens?.map((_, i) => screens.slice(0, i).reduce((n, [s]) => n + s.items.length, 1))
  return (
    <article className="ccard">
      <header className="ccard__head">
        <div>
          <p className="ccard__label">{pair.title}</p>
          <h4>{pair.head}</h4>
        </div>
        <div className="ccard__lines">
          {pair.lines.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
          {pair.note && <p>{pair.note}</p>}
        </div>
      </header>
      <div className="ccols" style={{ '--rows': 2 + (screens?.length ?? 1) } as CSSProperties}>
        <section className="ccol ccol--before">
          <h5 className="ccol__tag">개선 전</h5>
          <Num side={before} kind="before" showTotal={differ} dots={!!after} />
          {screens ? screens.map(([s], i) => <CallStage key={i} screen={s} start={starts![i]} />) : pair.was && <Shot cut={pair.was} />}
        </section>
        <span className="ccols__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h16M13 5l7 7-7 7" />
          </svg>
        </span>
        <section className="ccol ccol--after">
          <h5 className="ccol__tag">개선 후</h5>
          {after ? <Num side={after} kind="after" showTotal={differ} dots /> : <p className="cnum__none">개선 후 설문에서 묻지 않음</p>}
          {screens ? screens.map(([, s], i) => <CallStage key={i} screen={s} start={starts![i]} />) : <After pair={pair} />}
        </section>
      </div>
    </article>
  )
}

function Totals({ items }: { items: Total[] }) {
  return (
    <article className="ctotal">
      <h4>전체 평가</h4>
      {items.map((t) => (
        <div key={t.what}>
          <p className="cnum__big">
            <span>{t.total}명 중 </span>
            <strong>{t.count}</strong>
            <small>명</small>
          </p>
          <p className="cnum__what">{t.what}</p>
          {t.line && <p>{t.line}</p>}
        </div>
      ))}
    </article>
  )
}

export function CompareView({ data }: { data: Compare }) {
  return (
    <>
      <ul className="ckey">
        <li>
          <strong>점 하나당 한 명</strong>
        </li>
        <li>
          <i className="is-on" />
          <i className="is-now" />
          {data.good}
        </li>
        <li>
          <i />그 밖의 사람
        </li>
        {data.pairs.some((p) => p.before.none || p.after?.none) && (
          <li>
            <i className="is-none" />
            무응답
          </li>
        )}
      </ul>
      <div className="ccards">
        {data.pairs.map((p) => (
          <CompareCard key={p.title} pair={p} />
        ))}
        <Totals items={data.totals} />
      </div>
    </>
  )
}
