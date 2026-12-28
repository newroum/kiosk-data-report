import { Fragment, type CSSProperties } from 'react'
import { WHO_IMG } from './charts'
import { useInView } from './useInView'

// 시니어와 다른 관람약자에게 함께 필요한 기능(12/28 Rom: 초록 방울 그림을 다시 디자인).
// 위에는 여섯 사람, 아래에는 기능마다 한 줄. 그 기능이 필요한 사람 아래에 점을 찍고 선으로 잇습니다.
// - 여섯 그림은 같은 배율로 줄여서 선 굵기가 같습니다. 따로 키우거나 흐리게 하지 마세요.
// - 노랑은 시니어에만 씁니다. 다른 관람약자는 짙은 초록 점입니다.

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
const NEEDS: { name: string; to: Who[]; some?: boolean }[] = [
  { name: '큰 글씨와 고대비', to: ['sight'] },
  { name: '음성 안내', to: ['sight'] },
  { name: '글로 보는 안내', to: ['hearing'] },
  { name: '낮은 화면', to: ['wheel', 'child'], some: true },
  { name: '쉬운 말', to: ['child', 'foreign'] },
]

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
        <div className="needs__people">
          {PEOPLE.map((p) => (
            <span key={p.key} className={`needs__who ${p.key === 'senior' ? 'is-senior' : ''}`}>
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
        </div>
        {NEEDS.map((n, i) => (
          <div key={n.name} className="needs__row" style={css({ '--d': `${i * 220}ms` })}>
            <p className="needs__name">
              <b>{n.name}</b>
              <span>{n.to.map(nameOf).join(', ')}</span>
            </p>
            <div className="needs__track">
              <i className="needs__line" style={css({ '--to': at(n.to[n.to.length - 1]) + 1 })} />
              {PEOPLE.map((p, c) => (
                <Fragment key={p.key}>
                  {(p.key === 'senior' || n.to.includes(p.key)) && (
                    <i
                      className={`needs__dot ${p.key === 'senior' ? 'is-senior' : ''} ${p.key === 'senior' && n.some ? 'is-some' : ''}`}
                      style={css({ gridColumn: c + 1 })}
                    />
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="needs__key">
        <i className="needs__dot is-senior is-some" aria-hidden="true" />
        시니어 가운데 휠체어 사용자나 키가 작은 분에게 필요합니다.
      </p>
    </figure>
  )
}
