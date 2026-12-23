import type { ReactNode } from 'react'
import type { Survey } from '../data/numbers'

export type Rect = [number, number, number, number] // 왼쪽, 위, 너비, 높이 (화면 전체에 대한 %)
export type Shot = { src: string; ratio: number; alt: string } // ratio는 세로/가로
export type Dots = { survey: Survey; total: number; on: number; none?: number; got?: boolean; stuck?: boolean; label: string; caption?: string }

export type ScreenCard = {
  kind: 'before' | 'after'
  shot: Shot
  rect: Rect // 표시할 자리
  focus: Rect // 크게 볼 자리
  says?: string
  method?: string
  line: ReactNode
  dots?: Dots
  sub?: ReactNode[]
}
export type ResultCard = { kind: 'result'; label?: string; line: ReactNode; dots: Dots[]; sub?: ReactNode[]; note?: string }
export type InsightCard = { kind: 'insight'; title: string; why: string; method: string; line: string }
export type Card = ScreenCard | ResultCard | InsightCard

// head: 한 페이지 보기에서 쓰는 큰 제목. 개선 칸의 문장을 줄인 것입니다.
// more: 큰 제목에 다 담지 못한 개선 내용
export type Topic = { title: string; head?: ReactNode; more?: ReactNode[]; noResult?: string; cards: Card[] }
export type Story = { id: string; title: string; unit: string; closing?: string; topics: Topic[] }
