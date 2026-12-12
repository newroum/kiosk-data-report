import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

// 키오스크 화면을 위쪽에 고정해 두고, 스크롤할 때마다 문제 번호가 하나씩 켜지는 장면.
// 번호가 켜지면 화면의 해당 자리에 빨간 테두리가 생기고, 화면이 그 자리로 움직입니다.
export type Problem = {
  title: string
  // 화면에서 문제가 있는 자리 (왼쪽, 위, 너비, 높이. 모두 0~100, 화면 전체에 대한 비율)
  rect?: [number, number, number, number]
  // 관찰에서 실제로 나온 말. 화면의 문제 자리 옆에서 말풍선으로 떠오릅니다(말한 사람은 밝히지 않음).
  says?: string
  children: ReactNode
}

const NUM = '①②③④⑤⑥⑦⑧⑨'
const STAGE = 1 // 고정 창의 세로/가로 비율 (정사각형: 휴대폰 화면의 위쪽 절반쯤)
const SCREEN = 16 / 9 // 키오스크 화면의 세로/가로 비율

export function Pinned({
  image,
  alt,
  placeholder,
  problems,
}: {
  image?: string
  alt: string
  placeholder?: string
  problems: Problem[]
}) {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
        })
      },
      { rootMargin: '-60% 0px -35% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const rect = problems[active].rect
  // 문제 자리가 고정 창 가운데에 오도록 화면을 위아래로 움직입니다.
  const centre = rect ? rect[1] + rect[3] / 2 : 50
  const shift = Math.min(Math.max(centre - (STAGE / SCREEN) * 50, 0), 100 - (STAGE / SCREEN) * 100)

  return (
    <div className="pinned">
      <div className="pinned__stage">
        <div className="pinned__window">
          {image ? (
            <div className="pinned__screen" style={{ transform: `translateY(-${shift}%)` }}>
              <img src={`${import.meta.env.BASE_URL}img/${image}`} alt={alt} width={720} height={1280} />
              {rect && (
                <span
                  className="pinned__mark"
                  style={
                    { left: `${rect[0]}%`, top: `${rect[1]}%`, width: `${rect[2]}%`, height: `${rect[3]}%` } as CSSProperties
                  }
                >
                  <b>{NUM[active]}</b>
                </span>
              )}
            </div>
          ) : (
            <div className="pinned__empty" role="img" aria-label={alt}>
              <b>{NUM[active]}</b>
              <span>{placeholder}</span>
            </div>
          )}
        </div>
        {problems.map(
          (p, i) =>
            p.says && (
              <div key={p.title} className={`pinned__say ${i === active ? 'is-on' : ''}`} aria-hidden={i !== active}>
                <span className="pinned__who">Rom이 그릴 그림: 키오스크 앞에 선 시니어 인물</span>
                <figure className="bubble bubble--observed">
                  <blockquote>{p.says}</blockquote>
                  <figcaption>관찰</figcaption>
                </figure>
              </div>
            ),
        )}
        <ol className="pinned__dots" aria-hidden="true">
          {problems.map((p, i) => (
            <li key={p.title} className={i === active ? 'is-on' : ''}>
              {NUM[i]}
            </li>
          ))}
        </ol>
      </div>
      <div className="pinned__steps">
        {problems.map((p, i) => (
          <div
            key={p.title}
            ref={(el) => {
              refs.current[i] = el
            }}
            data-step={i}
            className={`pinned__step ${i === active ? 'is-active' : ''}`}
          >
            <h4>
              <b>{NUM[i]}</b> {p.title}
            </h4>
            {p.children}
          </div>
        ))}
      </div>
    </div>
  )
}
