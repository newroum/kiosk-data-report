import type { CSSProperties } from 'react'
import { useInView } from './useInView'

// 0장 6번: 시니어와 다른 관람약자가 '함께 필요한 것'을 잇는 연결 그림 (Figma '안 G · 올블랙'을 옮김)
// 큰 원은 사람, 작은 원은 함께 필요한 것. 이음새는 원에서 둥글게 퍼져 나와 가운데에서 가늘어집니다.
// 화면에 들어오면 시니어 → 함께 필요한 것 → 다른 관람약자 순서로 이음새가 뻗고, 글이 뒤따라 나타납니다.

type Node = { x: number; y: number; r: number; label: string[]; person?: boolean }

const N: Record<string, Node> = {
  senior: { x: 360, y: 390, r: 100, label: ['시니어'], person: true },
  sight: { x: 128, y: 140, r: 70, label: ['시각약자'], person: true },
  hearing: { x: 594, y: 140, r: 70, label: ['청각 장애'], person: true },
  wheel: { x: 124, y: 660, r: 70, label: ['하반신', '장애'], person: true },
  child: { x: 598, y: 660, r: 70, label: ['어린이'], person: true },
  voice: { x: 336, y: 165, r: 56, label: ['소리', '안내'] },
  big: { x: 175, y: 345, r: 56, label: ['큰 글씨'] },
  text: { x: 540, y: 300, r: 60, label: ['글로 보는', '안내'] },
  easy: { x: 530, y: 515, r: 56, label: ['쉬운 말'] },
  low: { x: 360, y: 672, r: 58, label: ['낮은 화면'] },
}

// 1단계: 시니어에서 함께 필요한 것으로. 2단계: 함께 필요한 것에서 다른 관람약자로.
const STEP1: [string, string, boolean?][] = [
  ['senior', 'voice'],
  ['senior', 'big'],
  ['senior', 'text'],
  ['senior', 'easy'],
  ['senior', 'low', true], // 일부(휠체어를 쓰는 시니어): 가는 이음새
]
const STEP2: [string, string][] = [
  ['voice', 'sight'],
  ['big', 'sight'],
  ['text', 'hearing'],
  ['easy', 'child'],
  ['low', 'child'],
  ['low', 'wheel'],
]

const f = (v: number) => v.toFixed(1)

// 두 원 사이의 둥근 이음새. 원과 만나는 곳은 넓게 퍼지고 가운데는 가늘어집니다.
// 양 끝은 원 테두리를 따라 닫아서, 원이 나타나기 전에도 뾰족한 조각이 보이지 않게 합니다.
function neck(a: Node, b: Node, thin = false) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const d = Math.hypot(dx, dy)
  const ux = dx / d
  const uy = dy / d
  const nx = -uy
  const ny = ux
  const ang = Math.atan2(uy, ux)
  const h = thin ? 1.8 : 5
  const spread = (r: number) => (thin ? 0.3 : Math.min(0.75, (0.55 * 48) / r + 0.25))
  const a1 = spread(a.r)
  const a2 = spread(b.r)
  const pt = (n: Node, t: number): [number, number] => [n.x + n.r * Math.cos(t), n.y + n.r * Math.sin(t)]
  const tangent = (t: number, dir: [number, number]): [number, number] => {
    const v: [number, number] = [-Math.sin(t), Math.cos(t)]
    const s = v[0] * dir[0] + v[1] * dir[1] >= 0 ? 1 : -1
    return [v[0] * s, v[1] * s]
  }
  const move = (p: [number, number], v: [number, number], s: number): [number, number] => [p[0] + v[0] * s, p[1] + v[1] * s]
  const gap = d - a.r - b.r
  const k = Math.max(gap * 0.45, 14)
  const ta = [ang + a1, ang - a1]
  const tb = [ang + Math.PI - a2, ang + Math.PI + a2]
  const Ap = pt(a, ta[0])
  const Am = pt(a, ta[1])
  const Bp = pt(b, tb[0])
  const Bm = pt(b, tb[1])
  const mx = (a.x + ux * a.r + b.x - ux * b.r) / 2
  const my = (a.y + uy * a.r + b.y - uy * b.r) / 2
  const Mp: [number, number] = [mx + nx * h, my + ny * h]
  const Mm: [number, number] = [mx - nx * h, my - ny * h]
  const fw: [number, number] = [ux, uy]
  const bw: [number, number] = [-ux, -uy]
  const A1 = move(Ap, tangent(ta[0], fw), k * 0.9)
  const A2 = move(Am, tangent(ta[1], fw), k * 0.9)
  const B1 = move(Bp, tangent(tb[0], bw), k * 0.9)
  const B2 = move(Bm, tangent(tb[1], bw), k * 0.9)
  const M1a = move(Mp, bw, k * 0.6)
  const M1b = move(Mp, fw, k * 0.6)
  const M2a = move(Mm, bw, k * 0.6)
  const M2b = move(Mm, fw, k * 0.6)
  const P = (p: [number, number]) => `${f(p[0])} ${f(p[1])}`
  return [
    `M ${P(Ap)}`,
    `C ${P(A1)} ${P(M1a)} ${P(Mp)}`,
    `C ${P(M1b)} ${P(B1)} ${P(Bp)}`,
    `A ${f(b.r)} ${f(b.r)} 0 0 1 ${P(Bm)}`,
    `C ${P(B2)} ${P(M2b)} ${P(Mm)}`,
    `C ${P(M2a)} ${P(A2)} ${P(Am)}`,
    `A ${f(a.r)} ${f(a.r)} 0 0 1 ${P(Ap)} Z`,
  ].join(' ')
}

// 나타나는 차례 (밀리초)
const T_NECK1 = 500
const GAP1 = 180
const T_NECK2 = T_NECK1 + STEP1.length * GAP1 + 700
const GAP2 = 150

const at = (ms: number, x: number, y: number) => ({ '--d': `${ms}ms`, transformOrigin: `${x}px ${y}px` }) as CSSProperties

export function SharedNeeds() {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)

  // 각 원이 처음 나타나는 때: 그 원으로 이어지는 첫 이음새가 다 뻗은 뒤
  const appear: Record<string, number> = { senior: 0 }
  STEP1.forEach(([, to], i) => (appear[to] ??= T_NECK1 + i * GAP1 + 350))
  STEP2.forEach(([, to], i) => (appear[to] ??= T_NECK2 + i * GAP2 + 350))

  // 이음새는 출발하는 원 쪽에서부터 둥글게 차오르듯 드러납니다 (크기를 키우면 모서리가 뾰족해 보여서)
  const links = [
    ...STEP2.map(([a, b], i) => ({ a, b, thin: false, ms: T_NECK2 + i * GAP2 })),
    ...STEP1.map(([a, b, thin], i) => ({ a, b, thin: !!thin, ms: T_NECK1 + i * GAP1 })),
  ]

  const label = (key: string) => {
    const n = N[key]
    const size = key === 'senior' ? 40 : n.person ? 27 : 25
    const lh = size * 1.2
    const top = n.y - ((n.label.length - 1) * lh) / 2
    return (
      <text
        key={`t-${key}`}
        className="needsmap__label"
        style={at(appear[key] + 250, n.x, n.y)}
        fontSize={size}
        fontWeight={key === 'senior' ? 700 : n.person ? 600 : 500}
        textAnchor="middle"
        dominantBaseline="central"
      >
        {n.label.map((line, i) => (
          <tspan key={line} x={n.x} y={top + i * lh}>
            {line}
          </tspan>
        ))}
      </text>
    )
  }

  return (
    <figure ref={ref} className={`needsmap ${seen ? 'is-seen' : ''}`}>
      <svg viewBox="0 0 720 760" role="img" aria-labelledby="needsmap-title">
        <title id="needsmap-title">
          시니어와 다른 관람약자가 함께 필요한 것. 큰 글씨와 소리 안내는 시각약자와, 글로 보는 안내는 청각 장애와,
          쉬운 말은 어린이와 함께 필요해요. 낮은 화면은 하반신 장애와 어린이에게 필요하고, 시니어 가운데 휠체어를 쓰는
          분에게도 필요해요.
        </title>
        <defs>
          {links.map(({ a, b, ms }) => (
            <clipPath key={`c-${a}-${b}`} id={`nm-${a}-${b}`}>
              <circle
                className="needsmap__grow"
                cx={N[a].x}
                cy={N[a].y}
                r={Math.hypot(N[b].x - N[a].x, N[b].y - N[a].y) + N[b].r}
                style={at(ms, N[a].x, N[a].y)}
              />
            </clipPath>
          ))}
        </defs>
        <g aria-hidden="true">
          {links.map(({ a, b, thin }) => (
            <path key={`${a}-${b}`} className="needsmap__neck" d={neck(N[a], N[b], thin)} clipPath={`url(#nm-${a}-${b})`} />
          ))}
          {Object.entries(N).map(([key, n]) => (
            <circle key={key} className="needsmap__dot" cx={n.x} cy={n.y} r={n.r} style={at(appear[key], n.x, n.y)} />
          ))}
          {Object.keys(N).map(label)}
        </g>
      </svg>
      <figcaption className="needsmap__note">
        큰 원은 사람, 작은 원은 함께 필요한 것이에요. 가는 이음새는 일부(휠체어를 쓰는 시니어)예요.
      </figcaption>
    </figure>
  )
}
