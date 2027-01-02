import type { ReactNode } from 'react'
import { cafeCompare, palaceCompare, type Compare, type Pair, type Side, type Total } from './compare'
import { cafeStory, palaceStory } from './data'
import type { Rect, ScreenCard, Shot, Story } from './types'

// 고궁·카페를 스크롤로 읽는 자료(12/24 Rom, 휴대폰과 컴퓨터가 함께 씀): 왼쪽(휴대폰은 아래)은 우리의 설명, 오른쪽(휴대폰은 위)은 시니어가 보고 있는 키오스크 화면.
// 주제마다 개선 전 → 개선 후 → 결과 순서로 걷습니다. 문장, 숫자, 화면은 data.tsx와 compare.tsx의 것을 그대로 씁니다.
// 여기에만 있는 것: 말풍선 세 개(카페의 도움 기능 버튼, 옵션 낱말, 고궁의 전체 평가)와 무료 입장의 '버튼을 누른 뒤' 한 칸.
export type ScreenStep = {
  kind: 'before' | 'after'
  topic: string
  first: boolean // 주제의 첫 칸
  shot: Shot
  pre?: Shot // 다가가기 전에 먼저 보여 줄 화면. 알림 창이 뜨는 자리에 씁니다
  rect: Rect
  focus: Rect
  says?: string
  aloud?: boolean
  method?: string
  line: ReactNode
  sub?: ReactNode[]
}
export type ResultStep = { kind: 'result'; topic: string; first: boolean; sides: { tag?: '개선 전' | '개선 후'; side: Side }[]; says?: string; head: string; lines: ReactNode[] }
export type ScrollStep = ScreenStep | ResultStep

const shotOf = (story: Story, topic: string, kind: 'before' | 'after') =>
  (story.topics.find((t) => t.title === topic)!.cards.find((c) => c.kind === kind) as ScreenCard).shot

// 개선 전 화면과 견준 결과. 숫자는 오른쪽 점 그림에만 두고, 왼쪽에는 숫자가 뜻하는 바를 한 문장으로 적습니다
const result = (pair: Pair, head: string, lines: ReactNode[]): ResultStep => ({
  kind: 'result',
  topic: pair.title,
  first: false,
  sides: [
    { tag: '개선 전', side: pair.before },
    { tag: '개선 후', side: pair.after },
  ],
  head,
  lines: pair.note ? [...lines, pair.note] : lines,
})

// found: 결과 문장, lines: 결과 칸의 덧붙임(비우면 compare.tsx의 lines 그대로. 앞 칸에서 이미 말한 문장은 뺍니다)
type Extra = { found: string; says?: string; pre?: Shot; more?: Omit<ScreenStep, 'topic' | 'first'>; lines?: (all: ReactNode[]) => ReactNode[] }

type Overall = { head: string; says?: string; lines?: ReactNode[] }

function build(story: Story, { pairs, totals }: Compare, extra: Record<string, Extra>, overall: Overall): ScrollStep[] {
  return story.topics.flatMap(({ title, cards }): ScrollStep[] => {
    const pair = pairs.find((p) => p.title === title)
    if (!pair) return [total(title, totals, overall)]
    const { found, says, pre, more, lines = (all) => all } = extra[title]
    const screens = cards.filter((c): c is ScreenCard => c.kind === 'before' || c.kind === 'after')
    const single = screens.filter((c) => c.kind === 'after').length === 1
    const steps: ScrollStep[] = screens.map((c, i) => ({
      kind: c.kind,
      topic: title,
      first: i === 0,
      shot: c.shot,
      pre: i === 0 ? pre : undefined,
      rect: c.rect,
      focus: c.focus,
      says: c.says ?? (i === 0 ? says : undefined),
      aloud: c.aloud,
      method: c.method,
      line: c.kind === 'after' && single ? pair.head : c.line,
      sub: c.sub,
    }))
    if (more) steps.push({ ...more, topic: title, first: false })
    return [...steps, result(pair, found, lines(pair.lines))]
  })
}

const total = (topic: string, totals: Total[], { head, says, lines = [] }: Overall): ResultStep => ({
  kind: 'result',
  topic,
  first: true,
  sides: totals.map(({ count, total: all, what }) => ({ side: { count, total: all, what } })),
  says,
  head,
  lines,
})

export const palaceSteps = build(
  palaceStory,
  palaceCompare,
  {
    '야간관람 안내': { found: '설명을 들은 사람은 대부분 야간관람 이용 방법을 맞혔습니다.' },
    '무료 입장 대상 안내': {
      found: '절반이 무료 입장 조건을 명확히 이해하게 됐다고 답했습니다.',
      lines: () => [],
      pre: shotOf(palaceStory, '글자', 'before'),
      more: {
        kind: 'after',
        pre: shotOf(palaceStory, '무료 입장 대상 안내', 'after'),
        shot: { src: 'palace-after-free.webp', ratio: 960 / 540, alt: "버튼을 누른 뒤의 화면. '무료 입장 대상자이신가요?'라는 제목 아래에 조건을 고르는 버튼이 있다." },
        rect: [12.5, 14.5, 75, 76.5],
        focus: [10, 13, 80, 80],
        line: '버튼을 누르면 무료 입장 대상자인지 확인할 수 있습니다.',
      },
    },
    글자: { found: '글자가 작다고 답한 사람이 크게 줄었습니다.', lines: () => [] },
    '단체 요금': { found: '거의 모두 단체 요금이 10명부터인 것을 맞혔습니다.' },
  },
  { head: '대부분 개선 전보다 편해졌다고 답했습니다.', says: '이번엔 어디에 뭐가 있는지 한눈에 보여.' },
)

export const cafeSteps = build(
  cafeStory,
  cafeCompare,
  {
    '도움 기능 버튼': {
      found: "절반이 넘는 사람이 '낮은 화면' 버튼의 기능을 맞혔습니다.",
      says: '이 그림을 누르면 뭐가 되는 거지?',
      lines: () => ['설문에서는 도움 기능 버튼 가운데 화면을 낮추는 버튼의 뜻을 물었습니다.'],
    },
    '옵션 낱말': { found: '풀어서 적은 옵션은 절반이 넘는 사람이 뜻을 맞혔습니다.', says: '뭐가 보통이라는 거지?', lines: (all) => all.slice(1) },
    '장바구니 버튼': { found: "절반이 넘는 사람이 '메뉴 더 고르기'를 골랐습니다.", lines: () => ["개선 전에는 '닫기'를 고른 사람이 절반에 못 미쳤습니다."] },
  },
  { head: '절반이 넘는 사람이 평소 사용하던 키오스크보다 쉬웠다고 답했습니다.', lines: ['더 어려웠다고 답한 사람은 없었습니다.'] },
)
