import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Call, Compare, Cut, Pair, Screen, Side, Total } from './compare'

// 컴퓨터(1280px 이상)의 고궁·카페. 대표 카드 하나를 크게, 나머지는 같은 틀의 작은 카드로 둡니다(12/23 Rom).
// 휴대폰과 태블릿은 넘기는 카드(CardView)를 씁니다.
const url = (src: string) => `${import.meta.env.BASE_URL}img/${src}`

function Num({ side, kind, showTotal }: { side: Side; kind: 'before' | 'after'; showTotal: boolean }) {
  const { count, total, none = 0, what } = side
  return (
    <div className={`cnum cnum--${kind}`}>
      <span className="cnum__tag">{kind === 'before' ? '개선 전' : '개선 후'}</span>
      <p className="cnum__big">
        {showTotal && <span>{total}명 중 </span>}
        <strong>{count}</strong>
        <small>명</small>
      </p>
      <div className="cnum__dots" role="img" aria-label={`${total}명 중 ${count}명${none ? `, 무응답 ${none}명` : ''}`}>
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < count ? 'is-on' : i >= total - none ? 'is-none' : undefined} />
        ))}
      </div>
      <p className="cnum__what">{what}</p>
    </div>
  )
}

function Numbers({ pair: { before, after } }: { pair: Pair }) {
  if (!after)
    return (
      <div className="cpair cpair--none">
        <Num side={before} kind="before" showTotal />
        <div className="cnum cnum--after">
          <span className="cnum__tag">개선 후</span>
          <p className="cnum__none">개선 후 설문에서 묻지 않음</p>
        </div>
      </div>
    )
  const differ = before.total !== after.total
  return (
    <div className={`cpair ${differ ? 'cpair--differ' : ''}`}>
      <Num side={before} kind="before" showTotal={differ} />
      <svg className="cpair__arrow" viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 16h43M32 3l13 13-13 13" />
      </svg>
      <Num side={after} kind="after" showTotal={differ} />
    </div>
  )
}

const cutStyle = ({ ratio, rect }: Cut) => {
  const [x, y, w, h] = rect.map((v) => v / 100)
  return { '--x': x, '--y': y, '--w': w, '--h': h, '--ar': w / (h * ratio) } as CSSProperties
}

// 바뀐 곳만 크게 자른 그림. 옆의 작은 그림은 화면 전체에서 어디인지 알려 줍니다.
function Shot({ cut, label }: { cut: Cut; label: string }) {
  const { src, alt, cap } = cut
  return (
    <figure className={`cshot ${src ? '' : 'cshot--empty'}`} style={cutStyle(cut)}>
      <figcaption>
        {label}
        {cap && `: ${cap}`}
      </figcaption>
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
      <figcaption>개선 후 화면{cut.cap && `: ${cut.cap}`}</figcaption>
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
      <figcaption>개선 후 화면{cut.cap && `: ${cut.cap}`}</figcaption>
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
      {shape === 'ask' && <b aria-hidden="true">2</b>}
      {shape === 'cup' && (
        <svg width="36" height="46" viewBox="0 0 36 46" fill="currentColor" aria-hidden="true">
          <path d="M6 0h24l2 6H4zM1 8h34v5H1zM4 15h28l-3.4 29a2 2 0 0 1-2 2H9.400a2 2 0 0 1-2-2z" />
        </svg>
      )}
      {shape === 'dark' && (
        <svg width="28" height="26" viewBox="0 0 28 26" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="24" height="22" rx="3" />
          <path d="M2 16h24v8H2z" fill="currentColor" />
          <path d="M14 5v7m-3.500-3L14 12.500 17.500 9" strokeLinecap="round" />
        </svg>
      )}
      {text}
      {shape === 'pill' && (
        <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 2l6 6-6 6" />
        </svg>
      )}
    </span>
  )
}

// 연출 3. 화면에서 바뀐 곳을 선으로 짚어 옆에 크게 띄웁니다. start: 이 화면의 첫 번호
function CallStage({ screen: { src, alt, view, items }, start }: { screen: Screen; start: number }) {
  const room = useRef<HTMLDivElement>(null)
  const [lines, setLines] = useState<{ d: string; x: number; y: number }[]>([])
  useEffect(() => {
    const el = room.current
    if (!el) return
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
          return { d: `${from}H${edge + [40, 68][i % 2]}V${y}H${x}`, x, y }
        }),
      )
    }
    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(el)
    // 그림이 늦게 뜨면 표시한 자리도 그때 정해지므로 화면도 함께 지켜봅니다
    ro.observe(el.querySelector('.ckiosk__screen')!)
    return () => ro.disconnect()
  }, [items])
  const [top, height] = view
  return (
    <div className="ccalls" ref={room}>
      <div className={`ckiosk ckiosk--view ${top > 0 ? 'is-cut-top' : ''} ${top + height < 100 ? 'is-cut-end' : ''}`} style={{ '--top': top / 100, '--show': height / 100 } as CSSProperties}>
        <div className="ckiosk__screen">
          <img src={url(src)} alt={alt} loading="lazy" draggable={false} />
          {items.map(({ rect: [x, y, w, h] }, i) => (
            <span key={i} className="cspot" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}>
              <b className="cno">{start + i}</b>
            </span>
          ))}
        </div>
      </div>
      <ol className="ccalls__list" start={start}>
        {items.map((c, i) => (
          <li key={c.title} className="ccall">
            <h5>
              <b className="cno" aria-hidden="true">
                {start + i}
              </b>
              {c.title}
            </h5>
            {c.was && (
              <div className="ccall__was">
                개선 전
                {typeof c.was === 'string' ? (
                  <span className="ccall__word">{c.was}</span>
                ) : (
                  <div className="cshot__crop" style={{ ...cutStyle(c.was), height: '2.75rem' }}>
                    <img src={url(c.was.src!)} alt={c.was.alt} loading="lazy" draggable={false} />
                  </div>
                )}
              </div>
            )}
            <div className="ccall__pop">
              <Drawn shape={c.shape} text={c.text} />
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
  return now.map((c) => <Shot key={c.src} cut={c} label="개선 후 화면" />)
}

function CompareCard({ pair }: { pair: Pair }) {
  return (
    <article className={`ccard ${pair.hero ? 'ccard--hero' : ''} ${pair.screens ? 'ccard--calls' : ''}`}>
      <Numbers pair={pair} />
      <div className="ccard__text">
        <p className="ccard__label">{pair.title}</p>
        <h4>{pair.head}</h4>
        <div>
          {pair.lines.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
          {pair.note && <p className="ccard__note">{pair.note}</p>}
        </div>
      </div>
      {pair.screens ? (
        <div className="ccard__screens">
          {pair.screens.map((s, i, all) => (
            <CallStage key={s.src} screen={s} start={all.slice(0, i).reduce((n, x) => n + x.items.length, 1)} />
          ))}
        </div>
      ) : (
        <div className="ccard__shots">
          {pair.was && <Shot cut={pair.was} label="개선 전 화면" />}
          <After pair={pair} />
        </div>
      )}
    </article>
  )
}

function Totals({ items }: { items: Total[] }) {
  return (
    <article className="ccard ccard--total">
      <h4>전체 평가</h4>
      {items.map((t) => (
        <div key={t.what}>
          <p className="cnum__big">
            <span>{t.total}명 중 </span>
            <strong>{t.count}</strong>
            <small>명</small>
          </p>
          <p className="cnum__what">{t.what}</p>
          {t.line && <p className="ccard__note">{t.line}</p>}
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
