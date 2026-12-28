import { Fragment, type CSSProperties } from 'react'
import { WHO_IMG } from './charts'
import { useInView } from './useInView'

// 시니어와 다른 관람약자에게 함께 필요한 기능(12/28 Rom: 초록 방울 그림을 다시 디자인).
// 왼쪽 시니어 → 가운데 기능 다섯 가지 → 오른쪽 관람약자를 곧은 선으로 잇습니다(12/28 Rom: 곡선 말고 직선).
// - 여섯 그림은 같은 배율로 줄여서 선 굵기가 같습니다. 따로 키우거나 흐리게 하지 마세요.
// - 노랑은 시니어에만 씁니다. 선은 모두 같은 굵기와 색입니다.

type Who = 'senior' | 'sight' | 'hearing' | 'wheel' | 'child' | 'foreign'
// w, h: 원본 그림의 크기(px)
const PEOPLE: { key: Who; name: string; img: string; w: number; h: number }[] = [
  { key: 'senior', name: '시니어', img: 'who-senior-yellow.webp', w: 227, h: 305 },
  { key: 'sight', name: '시각약자', img: WHO_IMG['시각약자'].src, w: 192, h: 323 },
  { key: 'hearing', name: '청각 장애', img: WHO_IMG['청각 장애'].src, w: 135, h: 318 },
  { key: 'wheel', name: '휠체어 사용자', img: WHO_IMG['휠체어 사용자'].src, w: 206, h: 286 },
  { key: 'child', name: '어린이', img: WHO_IMG['어린이'].src, w: 136, h: 267 },
  { key: 'foreign', name: '외국인', img: WHO_IMG['외국인'].src, w: 177, h: 331 },
]
const at = (k: Who) => PEOPLE.findIndex((p) => p.key === k)
const nameOf = (k: Who) => PEOPLE[at(k)].name

// some: 시니어 모두가 아니라 일부(휠체어 사용자, 키가 작은 분)에게만 필요한 기능
const NEEDS: { name: string; br?: string[]; to: Who[]; some?: boolean }[] = [
  { name: '큰 글씨와 고대비', br: ['큰 글씨와', '고대비'], to: ['sight'] },
  { name: '음성 안내', to: ['sight'] },
  { name: '글로 보는 안내', br: ['글로 보는', '안내'], to: ['hearing'] },
  { name: '낮은 화면', to: ['wheel', 'child'], some: true },
  { name: '쉬운 말', to: ['child', 'foreign'] },
]

// 그림의 자리(그림 단위). 기능을 그 기능이 필요한 사람들의 가운데 높이에 두어 선이 짧고 서로 엇갈리지 않습니다.
const W = 358
const H = 640
const WHO_Y = [300, 106, 236, 350, 462, 580] // PEOPLE 순서
const NEED_Y = [62, 150, 236, 406, 521] // NEEDS 순서
const SENIOR_X = 72
const TRUNK_X = 96
const FEAT_L = 124
const FEAT_R = 206
const WHO_X = 282
const pct = (y: number) => `${(y / H) * 100}%`

const css = (o: Record<string, string | number>) => o as CSSProperties
const LABEL =
  '시니어와 다른 관람약자에게 함께 필요한 기능. ' +
  NEEDS.map((n) => `${n.name}: ${n.some ? '시니어 일부' : '시니어'}, ${n.to.map(nameOf).join(', ')}.`).join(' ')

export function SharedNeeds() {
  const { ref, seen } = useInView<HTMLDivElement>(0.25)
  return (
    <figure className="needs">
      <figcaption className="needs__title">시니어와 다른 관람약자에게 함께 필요한 기능</figcaption>
      <div ref={ref} className={`needs__chart ${seen ? 'is-seen' : ''}`} role="img" aria-label={LABEL}>
        <svg viewBox={`0 0 ${W} ${H}`}>
          {/* 시니어에서 나온 선 하나가 세로선에서 다섯 기능으로 나뉩니다 */}
          <line x1={SENIOR_X} y1={WHO_Y[0]} x2={TRUNK_X} y2={WHO_Y[0]} pathLength={1} className="needs__line" />
          <line x1={TRUNK_X} y1={NEED_Y[0]} x2={TRUNK_X} y2={NEED_Y[4]} pathLength={1} className="needs__line" />
          {NEEDS.map((n, i) => (
            <Fragment key={n.name}>
              <line x1={TRUNK_X} y1={NEED_Y[i]} x2={FEAT_L} y2={NEED_Y[i]} pathLength={1} className="needs__line" />
              {n.to.map((t) => (
                <line
                  key={t}
                  x1={FEAT_R}
                  y1={NEED_Y[i]}
                  x2={WHO_X}
                  y2={WHO_Y[at(t)]}
                  pathLength={1}
                  className="needs__line is-next"
                />
              ))}
            </Fragment>
          ))}
        </svg>
        {PEOPLE.map((p, i) => (
          <span
            key={p.key}
            className={`needs__who ${p.key === 'senior' ? 'is-senior' : ''}`}
            style={css({ top: pct(WHO_Y[i]) })}
          >
            <img
              src={`${import.meta.env.BASE_URL}img/${p.img}`}
              alt=""
              width={p.w}
              height={p.h}
              style={css({ '--w': p.w })}
              loading="lazy"
            />
            <span>{p.name}</span>
          </span>
        ))}
        {NEEDS.map((n, i) => (
          <b key={n.name} className="needs__name" style={css({ top: pct(NEED_Y[i]) })}>
            {(n.br ?? [n.name]).map((t) => (
              <span key={t}>{t} </span>
            ))}
            {n.some && <sup>*</sup>}
          </b>
        ))}
      </div>
      <p className="needs__key">
        <span>*</span> 낮은 화면은 시니어 가운데 휠체어 사용자나 키가 작은 분에게 필요합니다.
      </p>
    </figure>
  )
}
