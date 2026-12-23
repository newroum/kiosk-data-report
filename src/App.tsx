import { useLayoutEffect, useRef, useState } from 'react'
import { Cafe } from './chapters/Cafe'
import { Ending } from './chapters/Ending'
import { Gather } from './chapters/Gather'
import { Method } from './chapters/Method'
import { Opening } from './chapters/Opening'
import { Palace } from './chapters/Palace'
import { Quiz } from './chapters/Quiz'
import { Toc } from './components/parts'
import { ViewBar, ViewContext, type View } from './story/view'

// v2 새 구성(12/21 Rom): 장소로 묶습니다.
// 시작 → 1 청주 퀴즈 → 2 고궁 키오스크 → 3 카페 키오스크 → 4 모아 보기 → 5 다음에 고칠 것 → 조사 안내·만든 사람들
// v1의 Chapter0~4 파일은 재료로 남겨 두었고, 여기서는 쓰지 않습니다(v1 브랜치가 고정본).
export default function App() {
  const [view, setView] = useState<View>(() => {
    const h = window.location.hash.slice(1)
    return h === 'card' || h === 'step' || h === 'page' ? h : 'mix'
  })
  // 보기를 바꿔도 읽던 자리를 잃지 않게, 읽고 있던 내용의 맨 위로 돌아갑니다.
  const stay = useRef<string | null>(null)
  const change = (v: View) => {
    const at = Array.from(document.querySelectorAll<HTMLElement>('.story')).find((el) => {
      const r = el.getBoundingClientRect()
      return r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.2
    })
    stay.current = at?.id ?? null
    setView(v)
  }
  useLayoutEffect(() => {
    if (stay.current) document.getElementById(stay.current)?.scrollIntoView({ block: 'start' })
    stay.current = null
  }, [view])
  return (
    <ViewContext.Provider value={view}>
      <ViewBar view={view} onChange={change} />
      <main>
        <Opening />
        <Quiz />
        <Palace />
        <Cafe />
        <Gather />
        <Ending />
        <Method />
      </main>
      <Toc />
    </ViewContext.Provider>
  )
}
