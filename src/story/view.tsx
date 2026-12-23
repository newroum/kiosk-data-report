import { createContext, useContext, useEffect, useState } from 'react'

// 보기 방식. mix는 추천안입니다: 휴대폰은 카드, 컴퓨터는 퀴즈가 단계, 고궁과 카페가 한 페이지.
// 맨 위 '보기' 막대는 세 안을 비교하려고 둔 시안용입니다. 안을 정하면 막대와 고르지 않은 보기를 지웁니다.
export type View = 'mix' | 'card' | 'step' | 'page'
const NAMES: [View, string, string][] = [
  ['mix', '추천', '추천: 섞은 안'],
  ['card', '1 카드', '1번: 한 장씩 넘기는 카드'],
  ['step', '2 단계', '2번: 왼쪽에서 오른쪽으로 이어지는 단계'],
  ['page', '3 한 페이지', '3번: 편집한 한 페이지'],
]
export const ViewContext = createContext<View>('mix')
export const useView = () => useContext(ViewContext)

export function useWide() {
  const q = '(min-width: 80rem)'
  const [wide, setWide] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setWide(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return wide
}

export function ViewBar({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  return (
    <nav className="viewbar" aria-label="보기 방식">
      {NAMES.map(([id, name, full]) => (
        <button key={id} type="button" aria-pressed={view === id} aria-label={full} onClick={() => onChange(id)}>
          {name}
        </button>
      ))}
    </nav>
  )
}
