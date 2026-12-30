import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { surveys, type Survey } from '../data/numbers'
import { Senior, type SeniorMood, type SeniorPerson } from './Senior'
import { useInView } from './useInView'

// 장 시작마다 띄우는 세 칸 진행 표시. 지금 장만 진하게 칠합니다.
// 4장은 세 단계를 모두 거친 뒤라 세 칸을 모두 칠합니다(current="all").
const STEPS = ['불편 모으기', '잘게 나누기', '효과 확인']
export function ProgressSteps({ current }: { current: 1 | 2 | 3 | 'all' }) {
  const all = current === 'all'
  const label = all ? `세 단계를 모두 거쳤어요: ${STEPS.join(', ')}` : `세 단계 중 ${current}단계: ${STEPS[current - 1]}`
  return (
    <ol className="steps" aria-label={label}>
      {STEPS.map((name, i) => (
        <li
          key={name}
          className={all || i + 1 === current ? 'is-current' : ''}
          aria-current={!all && i + 1 === current ? 'step' : undefined}
        >
          <span className="steps__num">{'①②③'[i]}</span>
          {name}
        </li>
      ))}
    </ol>
  )
}

// 숫자마다 붙이는 출처 꼬리표
export function SourceTag({ survey, prototype, extra }: { survey: Survey; prototype?: boolean; extra?: string }) {
  const { label, total } = surveys[survey]
  return (
    <p className={`tag tag--${survey}`}>
      {label}
      {total > 0 && ` · ${total}명`}
      {extra && `, ${extra}`}
      {prototype && <span className="tag__proto">시제품 화면</span>}
    </p>
  )
}

// 말풍선 네 종류. 모양과 꼬리표로 구분합니다.
// observed = 관찰에서 실제로 나온 말(검은 풍선, 꼬리표 없음 — 12/16 Rom)
// reader = 지어낸 시니어 인물의 목소리(인물 옆에서는 노란색을 깐 풍선)
// written = 참여자가 설문 빈칸에 직접 쓴 글(실선 풍선 + '설문에 쓴 글'). 원문 그대로, 띄어쓰기도 고치지 않습니다.
// answer = 설문에서 고른 보기 원문(생각 풍선 + 'OO명 중 OO명이 고른 답'). 본문에 이미 있는 숫자에만 붙입니다.
export type BubbleKind = 'observed' | 'reader' | 'written' | 'answer'

export function bubbleCaption(kind: BubbleKind, tag?: string) {
  if (kind === 'written') return '설문에 쓴 글'
  if (kind === 'answer') return tag
  return undefined
}

export function Bubble({ kind, tag, children }: { kind: BubbleKind; tag?: string; children: ReactNode }) {
  const cap = bubbleCaption(kind, tag)
  return (
    <figure className={`bubble bubble--${kind}`}>
      <blockquote>{children}</blockquote>
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  )
}

// 2장에서 본 고친 화면을 작게 다시 보여 주는 그림
export function ScreenThumb({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="thumb">
      <img src={`${import.meta.env.BASE_URL}img/${src}`} alt={alt} loading="lazy" width={540} height={960} />
      <figcaption>시제품 화면</figcaption>
    </figure>
  )
}

// 2·3장 방법 안에서 고궁과 카페를 나누는 묶음(12/16 Rom, 안 1). 순서는 늘 고궁 → 카페(1장과 같음).
// thumb를 주면 그 키오스크의 고친 화면을 묶음 끝에(넓은 화면에서는 옆에) 둡니다.
// source: 이 묶음 숫자의 출처. 출처가 바뀌는 곳에서 한 번만 밝힙니다(12/17 Rom 결정).
export function KioskPart({
  kind,
  thumb,
  source,
  prototype,
  children,
}: {
  kind: 'palace' | 'cafe' | 'both'
  thumb?: { src: string; alt: string }
  source?: Survey
  prototype?: boolean
  children: ReactNode
}) {
  const name = kind === 'palace' ? '고궁 키오스크' : kind === 'cafe' ? '카페 키오스크' : '두 키오스크 모두'
  const src = source ? surveys[source] : undefined
  return (
    <div className={`kpart kpart--${kind}${thumb ? ' kpart--split' : ''}`}>
      <p className="kpart__name">
        {name}
        {src && (
          <span className="kpart__src">
            {src.label}
            {src.total > 0 && ` · ${src.total}명`}
            {prototype && ' · 시제품 화면'}
          </span>
        )}
      </p>
      <div className="kpart__body">{children}</div>
      {thumb && (
        <div className="kpart__aside">
          <ScreenThumb src={thumb.src} alt={thumb.alt} />
        </div>
      )}
    </div>
  )
}

// 아직 재료가 없는 자리
export function Placeholder({ children }: { children: ReactNode }) {
  return <div className="placeholder">{children}</div>
}

// 장면 하나: 왼쪽(또는 위)에 글과 점 그림, 오른쪽(또는 아래)에 화면 그림
// id: 다른 장의 근거 표시가 이 장면으로 이어질 때 씁니다.
export function Scene({ children, aside, id }: { children: ReactNode; aside?: ReactNode; id?: string }) {
  return (
    <section id={id} className={`scene ${aside ? 'scene--split' : ''}`}>
      <div className="scene__body">{children}</div>
      {aside && <div className="scene__aside">{aside}</div>}
    </section>
  )
}

// 큰 숫자 하나와 문장, 그 밖의 덧붙임
export function Finding({ children, stacked }: { children: ReactNode; stacked?: boolean }) {
  // stacked: 겹친 카드. 장마다 가장 강조할 숫자 하나에만 씁니다.
  return <div className={`finding ${stacked ? 'finding--stacked' : ''}`}>{children}</div>
}

// 리포트의 장 목록. 목차판이 씁니다.
export const CHAPTERS = [
  { id: 'opening', num: '', title: '시작' },
  { id: 'quiz', num: '1', title: '키오스크 교육과 퀴즈' },
  { id: 'palace', num: '2', title: '고궁 키오스크' },
  { id: 'cafe', num: '3', title: '카페 키오스크' },
  { id: 'gather', num: '4', title: '개선 방법' },
  { id: 'homework', num: '5', title: '앞으로의 계획' },
  { id: 'method', num: '', title: '조사 안내 · 만든 사람들' },
]

// 장 표지(12/17 Rom 결정): 화면 끝까지 연한 회색 면을 깔아 장의 입구를 만듭니다. 상자에 가두지 않습니다.
// 장 번호는 제목과 같은 크기로 제목 앞에 붙입니다. note: 이 장의 출처를 한 번만 밝히는 문장(합니다체).
export function ChapterBand({
  num,
  title,
  note,
  children,
}: {
  num: string
  title: string
  note?: string
  children?: ReactNode
}) {
  return (
    <header className="band">
      <div className="band__in">
        <h2>
          {num && <span className="band__num">{num}</span>}
          {title}
        </h2>
        {note && <p className="band__note">{note}</p>}
        {children && <div className="band__top">{children}</div>}
      </div>
    </header>
  )
}

// 위쪽 메뉴(12/24 Rom): 화면 위에 고정합니다. 왼쪽에 '목차'와 지금 읽는 장, 오른쪽에 '맨 위로'.
// 자기 자리를 따로 차지하므로 첫 화면의 글을 가리지 않습니다. 지금 읽는 장과 '맨 위로'는 아래로 내려왔을 때만 나옵니다.
// 목차판에는 장 번호, 장 제목, 지금 읽는 장만 보여 줍니다.
function useCurrentChapter() {
  const [now, setNow] = useState(CHAPTERS[0].id)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setNow((e.target as HTMLElement).id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return now
}

function useScrolled() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const check = () => setOn(window.scrollY > 240)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])
  return on
}

const LineIcon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

export function TopBar() {
  const now = useCurrentChapter()
  const scrolled = useScrolled()
  const ref = useRef<HTMLDialogElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  const open = () => {
    const d = ref.current
    if (!d) return
    if (typeof d.showModal === 'function') d.showModal()
    else d.setAttribute('open', '')
  }
  const close = () => {
    const d = ref.current
    if (!d) return
    if (typeof d.close === 'function') d.close()
    else d.removeAttribute('open')
  }
  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    close()
    const el = document.getElementById(id)
    if (!el) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }
  const toTop = () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    menu.current?.focus({ preventScroll: true }) // '맨 위로'는 맨 위에서 사라지므로 초점을 목차 버튼으로 옮깁니다
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })
    history.replaceState(null, '', location.pathname + location.search)
  }
  const at = CHAPTERS.find((c) => c.id === now)
  return (
    <>
      <nav className="topbar" aria-label="리포트 메뉴">
        <button type="button" className="topbar__btn" ref={menu} onClick={open} aria-haspopup="dialog">
          <LineIcon d="M4 7h16M4 12h16M4 17h16" />
          목차
        </button>
        {scrolled && at && (
          <p className="topbar__now">
            {at.num && `${at.num}장 `}
            {at.title}
          </p>
        )}
        {scrolled && (
          <button type="button" className="topbar__btn topbar__top" onClick={toTop}>
            맨 위로
            <LineIcon d="M12 20V5M5 12l7-7 7 7" />
          </button>
        )}
      </nav>
      <dialog
        ref={ref}
        className="tocsheet"
        aria-labelledby="tocsheet-title"
        onClick={(e) => {
          // 판 바깥(어두운 바탕)을 누르면 닫습니다.
          if (e.target === e.currentTarget) close()
        }}
      >
        <div className="tocsheet__in">
          <div className="tocsheet__head">
            <p id="tocsheet-title">목차</p>
            <button type="button" onClick={close}>
              닫기
            </button>
          </div>
          <ol>
            {CHAPTERS.map((c) => (
              <li key={c.id} className={c.id === now ? 'is-now' : ''}>
                <a href={`#${c.id}`} onClick={go(c.id)} aria-current={c.id === now ? 'location' : undefined}>
                  <span className="tocsheet__num">{c.num}</span>
                  <span className="tocsheet__title">{c.title}</span>
                  {c.id === now && <span className="tocsheet__here">지금 읽는 장</span>}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </dialog>
    </>
  )
}

// 방법 머리: 네 묶음의 이름. 왼쪽에 작은 그림 자리가 있습니다.
// 4장에서는 같은 네 묶음을 '권고'라고 부릅니다(label="권고").
export function MethodHead({
  num,
  title,
  drawing,
  label = '방법',
}: {
  num: number
  title: string
  drawing: string
  label?: string
}) {
  return (
    <div className="method-head">
      <IllustrationSlot small>{drawing}</IllustrationSlot>
      <h3>
        <span className="method">
          {label} {num}
        </span>
        {title}
      </h3>
    </div>
  )
}

// Rom이 그려서 채울 그림 자리. 무엇을 그릴지 한 줄로 적어 둡니다.
export function IllustrationSlot({ children, small }: { children: ReactNode; small?: boolean }) {
  return (
    <div className={`draw ${small ? 'draw--small' : ''}`} role="img" aria-label={`그림 자리: ${children}`}>
      <span className="draw__who">Rom이 그릴 그림</span>
      <span className="draw__what">{children}</span>
    </div>
  )
}

// 리포트의 도움 버튼 줄. 키오스크에 권하는 것을 리포트가 먼저 합니다.
function usePref(key: string) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    try {
      setOn(localStorage.getItem(key) === '1')
    } catch {
      /* 저장소를 못 쓰는 환경에서는 기억하지 않습니다 */
    }
  }, [key])
  useEffect(() => {
    document.documentElement.toggleAttribute(`data-${key}`, on)
    try {
      localStorage.setItem(key, on ? '1' : '0')
    } catch {
      /* 위와 같음 */
    }
  }, [key, on])
  return [on, () => setOn((v) => !v)] as const
}

export function HelpBar() {
  const [big, toggleBig] = usePref('big-text')
  const [contrast, toggleContrast] = usePref('high-contrast')
  return (
    <nav className="helpbar" aria-label="도움 기능">
      <button type="button" aria-pressed={big} onClick={toggleBig}>
        <span className="helpbar__icon" aria-hidden="true">
          가
        </span>
        큰 글씨
      </button>
      <button type="button" aria-pressed={contrast} onClick={toggleContrast}>
        <span className="helpbar__icon helpbar__icon--contrast" aria-hidden="true" />
        고대비
      </button>
    </nav>
  )
}

// 사람이 말하는 장면: 인물 그림 옆에서 말풍선이 떠오릅니다.
// 말풍선 종류는 Bubble 설명을 봅니다. 관찰·설문 말풍선의 인물은 누구인지 알 수 없는 그림으로 그리고, 이름이나 나이를 붙이지 않습니다.
// senior: 지어낸 시니어 목소리(reader)에 붙이는 인물과 표정. 주지 않으면 예전처럼 그림 자리가 보입니다.
export function Speaker({
  kind,
  who,
  senior,
  tag,
  side = 'left',
  children,
}: {
  kind: BubbleKind
  who: string
  senior?: { person: SeniorPerson; mood: SeniorMood }
  tag?: string
  side?: 'left' | 'right'
  children: ReactNode
}) {
  const { ref, seen } = useInView<HTMLDivElement>(0.6)
  return (
    <div ref={ref} className={`speaker speaker--${side} ${seen ? 'is-seen' : ''}`}>
      {senior ? <Senior {...senior} label={who} /> : <IllustrationSlot small>{who}</IllustrationSlot>}
      <figure className={`bubble bubble--${kind} bubble--tail`}>
        <blockquote>{children}</blockquote>
        {bubbleCaption(kind, tag) && <figcaption>{bubbleCaption(kind, tag)}</figcaption>}
      </figure>
    </div>
  )
}

// ── v2 새 구성(12/21 Rom): 장소로 묶고, 고궁·카페는 같은 세 칸(문제 → 개선 → 결과) ──

// 세 칸 표시: 고궁·카페 덩어리 안에서 지금 어느 칸인지 늘 같은 자리에 보여 줍니다.
const STAGES = ['문제', '개선', '결과']
export function StageHead({ current, title, id }: { current: 1 | 2 | 3; title: string; id?: string }) {
  return (
    <header className="stage" id={id}>
      <ol className="stage__steps" aria-label={`세 칸 중 ${current}번째: ${STAGES[current - 1]}`}>
        {STAGES.map((name, i) => (
          <li key={name} className={i + 1 === current ? 'is-current' : ''} aria-current={i + 1 === current ? 'step' : undefined}>
            {name}
          </li>
        ))}
      </ol>
      <h3 className="stage__title">{title}</h3>
    </header>
  )
}

// 새 구성에서 새로 쓴 문장 표시. Rom이 확인하면 이 표시를 뗍니다.
export function NewCopy({ children }: { children: ReactNode }) {
  return (
    <span className="newcopy">
      {children}
      <i className="newcopy__mark">새 문장</i>
    </span>
  )
}

// 출처 각주(12/28 Rom): 번호는 리포트 전체에서 이어집니다. 본문의 작은 번호를 누르면 각주로 갑니다.
// 표기는 국내 논문의 방식입니다. 법령은 「이름」(고시 번호, 시행일), 조항. 보고서는 저자, 『제목』(연도), 쪽. 기사는 기자, “제목”, 매체, 날짜.
// 누른 번호를 기억해 두었다가, 출처의 '본문으로'를 누르면 읽던 자리로 돌아갑니다.
const lastRef = new Map<number, Element>()

// 리포트가 길어서 미끄러지지 않고 바로 옮겨 갑니다.
function jump(e: MouseEvent, el: Element | null | undefined) {
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: 'instant', block: 'center' })
  ;(el as HTMLElement).focus({ preventScroll: true })
}

export function Ref({ n }: { n: number }) {
  return (
    <sup className="ref">
      <a href={`#note-${n}`} data-ref={n} aria-label={`각주 ${n}, 출처 보기`} onClick={(e) => { lastRef.set(n, e.currentTarget); jump(e, document.getElementById(`note-${n}`)) }}>{n}</a>
    </sup>
  )
}

// 출처 모음: 리포트 맨 아래(Method)에 한 번만 씁니다.
export function Notes({ items }: { items: ReactNode[] }) {
  const back = (n: number) => (e: MouseEvent) => {
    const kept = lastRef.get(n)
    jump(e, kept?.isConnected ? kept : document.querySelector(`[data-ref="${n}"]`))
  }
  return (
    <ol className="notes" aria-label="출처">
      {items.map((item, i) => (
        <li key={i} id={`note-${i + 1}`} tabIndex={-1}>
          {item}{' '}
          <a className="notes__back" href="#opening" aria-label={`각주 ${i + 1}이 있는 본문으로`} onClick={back(i + 1)}>본문으로</a>
        </li>
      ))}
    </ol>
  )
}

// 조사 안내: 조사가 처음 나오는 자리에 붙이는 작은 회색 글(합니다체). 결론만 씁니다.
export function Footnote({ children }: { children: ReactNode }) {
  return <p className="footnote">{children}</p>
}

// 장 끝을 닫는 한 문장
// 장의 마지막 줄: 다음 장으로 이어 주는 문장(12/23 Rom)
export function Bridge({ children }: { children: ReactNode }) {
  return <p className="bridge">{children}</p>
}

export function Closing({ children }: { children: ReactNode }) {
  return <p className="closing">{children}</p>
}
