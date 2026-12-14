import type { CSSProperties } from 'react'
import { useInView } from './useInView'

// 0장 6번: 시니어와 다른 관람약자가 '함께 필요한 것'을 잇는 연결 그림 (Figma '안 G · 올블랙'을 옮김)
// 큰 원은 사람, 작은 원은 함께 필요한 것.
// 액체처럼 보이게: 원과 선을 한 묶음으로 흐리게 한 뒤 다시 또렷하게 잘라(goo 필터) 맞닿는 곳이 둥글게 녹아 붙습니다.
// 화면에 들어오면 함께 필요한 것이 먼저 맺히고, 가운데로 흘러들어 시니어가 되고,
// 다시 바깥으로 뻗어 다른 관람약자와 이어집니다. 글은 방울이 자리를 잡은 뒤에 서서히 나타납니다.

type Node = { x: number; y: number; r: number; label: string[]; person?: boolean }

const N: Record<string, Node> = {
  senior: { x: 360, y: 390, r: 100, label: ['시니어'], person: true },
  sight: { x: 128, y: 140, r: 70, label: ['시각약자'], person: true },
  hearing: { x: 594, y: 140, r: 70, label: ['청각 장애'], person: true },
  wheel: { x: 124, y: 660, r: 70, label: ['하반신', '장애'], person: true },
  child: { x: 598, y: 660, r: 70, label: ['어린이'], person: true },
  voice: { x: 336, y: 165, r: 56, label: ['음성', '안내'] },
  big: { x: 175, y: 345, r: 56, label: ['큰 글씨'] },
  text: { x: 540, y: 300, r: 60, label: ['글로 보는', '안내'] },
  easy: { x: 530, y: 515, r: 56, label: ['쉬운 말'] },
  low: { x: 360, y: 672, r: 58, label: ['낮은 화면'] },
}

// 나타나는 차례 (Rom 결정 12/14, 세 번째): 불편한 점 → 시니어 → 다른 관람약자.
// 1단계: 함께 필요한 것(큰 글씨·쉬운 말·낮은 화면·음성 안내·글로 보는 안내)이 하나씩 맺힙니다.
// 2단계: 그 방울들에서 가운데로 이음새가 흘러들고, 시니어가 맺히며 하나로 모입니다.
// 3단계: 함께 필요한 것에서 바깥으로 이음새가 뻗고, 다른 관람약자가 하나씩 맺힙니다.
const NEEDS: { key: string; to: string[]; senior: 'full' | 'thin' }[] = [
  { key: 'big', to: ['sight'], senior: 'full' },
  { key: 'easy', to: ['child'], senior: 'full' },
  { key: 'low', to: ['wheel', 'child'], senior: 'thin' }, // 시니어와는 일부만: 가는 이음새
  { key: 'voice', to: ['sight'], senior: 'full' },
  { key: 'text', to: ['hearing'], senior: 'full' },
]
const PEOPLE = ['child', 'sight', 'hearing', 'wheel']
// 사람마다 먼저 이어지는 함께 필요한 것 (그 이음새가 닿을 즈음 맺힘)
const FIRST_LINK: Record<string, string> = { child: 'easy', sight: 'big', hearing: 'text', wheel: 'low' }

// 차례 (밀리초). 천천히, 한꺼번에 많이 움직이지 않게.
const GROW = 1300 // 방울이 맺히고 이음새가 뻗는 시간
const START1 = 500
const GAP1 = 320
const START2 = START1 + (NEEDS.length - 1) * GAP1 + GROW - 100 // 가운데로 흘러들기 시작
const SENIOR = START2 + 450
const START3 = SENIOR + 1800 // 바깥으로 뻗기 시작
const GAP3 = 380

const css = (o: Record<string, string | number>) => o as CSSProperties

export function SharedNeeds() {
  const { ref, seen } = useInView<HTMLDivElement>(0.4)

  // 원마다 나타나는 때
  const start: Record<string, number> = { senior: SENIOR }
  NEEDS.forEach((n, i) => (start[n.key] = START1 + i * GAP1))
  const out = PEOPLE.map((p, i) => ({ p, at: START3 + i * GAP3 }))
  out.forEach(({ p, at }) => (start[p] = at + GROW * 0.55))
  const arrive = (k: string) => start[k] + GROW * 0.7

  // 이음새는 모두 함께 필요한 것에서 뻗습니다: 먼저 가운데(시니어) 쪽으로, 그다음 바깥(다른 관람약자) 쪽으로
  const outAt = Object.fromEntries(out.map(({ p, at }) => [p, at]))
  const lines = [
    ...NEEDS.map((n, i) => ({ a: n.key, b: 'senior', thin: n.senior === 'thin', at: START2 + i * 80 })),
    ...NEEDS.flatMap((n) =>
      n.to.map((t) => ({ a: n.key, b: t, thin: false, at: FIRST_LINK[t] === n.key ? outAt[t] : outAt[t] + GROW * 0.6 })),
    ),
  ]

  const line = ({ a: ka, b: kb, thin, at }: { a: string; b: string; thin: boolean; at: number }) => {
    const a = N[ka]
    const b = N[kb]
    return (
      <path
        key={`l-${ka}-${kb}`}
        className="needsmap__line"
        d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
        pathLength={1}
        strokeWidth={thin ? 15 : 24}
        style={css({ '--d': `${at}ms`, '--len': `${GROW}ms` })}
      />
    )
  }

  const dot = (key: string) => {
    const n = N[key]
    return (
      <circle
        key={`c-${key}`}
        className={`needsmap__dot ${key === 'senior' ? 'needsmap__dot--senior' : ''}`}
        cx={n.x}
        cy={n.y}
        r={n.r}
        style={css({ '--d': `${start[key]}ms` })}
      />
    )
  }

  const label = (key: string) => {
    const n = N[key]
    const size = key === 'senior' ? 40 : n.person ? 27 : 25
    const lh = size * 1.2
    const top = n.y - ((n.label.length - 1) * lh) / 2
    return (
      <text
        key={`t-${key}`}
        className="needsmap__label"
        style={css({ '--d': `${arrive(key) + (key === 'senior' ? 400 : 0)}ms` })}
        fontSize={size}
        fontWeight={key === 'senior' ? 700 : n.person ? 600 : 500}
        textAnchor="middle"
        dominantBaseline="central"
      >
        {n.label.map((text, i) => (
          <tspan key={text} x={n.x} y={top + i * lh}>
            {text}
          </tspan>
        ))}
      </text>
    )
  }

  return (
    <figure ref={ref} className={`needsmap ${seen ? 'is-seen' : ''}`}>
      <svg viewBox="0 0 720 760" role="img" aria-labelledby="needsmap-title">
        <title id="needsmap-title">
          시니어와 다른 관람약자가 함께 필요한 것. 큰 글씨와 음성 안내는 시각약자와, 글로 보는 안내는 청각 장애와,
          쉬운 말은 어린이와 함께 필요해요. 낮은 화면은 하반신 장애와 어린이에게 필요하고, 시니어 가운데 휠체어를 쓰는
          분에게도 필요해요.
        </title>
        <defs>
          <filter id="needsmap-goo" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" result="goo" />
          </filter>
        </defs>
        <g aria-hidden="true">
          <g className="needsmap__liquid" filter="url(#needsmap-goo)">
            {lines.map(line)}
            {Object.keys(N).map(dot)}
          </g>
          {Object.keys(N).map(label)}
        </g>
      </svg>
    </figure>
  )
}
