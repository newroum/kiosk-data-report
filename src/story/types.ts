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
  draw?: ReactNode // 캡처를 키워도 글자가 작으면 다시 그린 그림을 대신 둡니다
  says?: string // 시니어의 속마음
  aloud?: boolean // 속마음이 아니라 소리 내어 한 말
  method?: string
  line: ReactNode
  dots?: Dots
  sub?: ReactNode[]
}
export type ResultCard = { kind: 'result'; label?: string | null; /* null이면 이름표 없음 */ line: ReactNode; dots: Dots[]; sub?: ReactNode[]; note?: string; ask?: Ask }
// 퀴즈 문항을 질문과 보기까지 실제 문항처럼 보여 줍니다(12/29 Rom). 결과 앞에 카드(컴퓨터는 칸) 하나로 둡니다. answer는 정답인 보기의 번호(0부터)
export type Ask = { photo?: { src: string; size: [number, number]; alt: string }; line: string; options: string[]; answer: number }
export type InsightCard = { kind: 'insight'; title: string; why: string; line: string } // line은 개선 방향
// 정답 없이 두 화면 중 하나를 고른 문항. 화면 밑에 고른 사람 수를 적습니다.
export type PickOption = { name: string; count: number; src: string; size: [number, number]; alt: string }
export type PickCard = { kind: 'pick'; label: string; line: ReactNode; options: PickOption[]; sub?: ReactNode[]; phoneSub?: ReactNode[]; note?: string; total: number }
export type Card = ScreenCard | ResultCard | InsightCard | PickCard

export type Topic = { title: string; cards: Card[]; poll?: boolean } // poll: 정답이 없는 문항. 문항 번호를 세지 않습니다
export type Story = { id: string; title: string; unit: string; closing?: string; topics: Topic[] }
