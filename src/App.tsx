import { Cafe } from './chapters/Cafe'
import { Ending } from './chapters/Ending'
import { Gather } from './chapters/Gather'
import { Method } from './chapters/Method'
import { Opening } from './chapters/Opening'
import { Palace } from './chapters/Palace'
import { Quiz } from './chapters/Quiz'
import { DraftBanner, Toc } from './components/parts'

// v2 새 구성(12/21 Rom): 장소로 묶습니다.
// 시작 → 1 청주 퀴즈 → 2 고궁 키오스크 → 3 카페 키오스크 → 4 모아 보기 → 5 다음에 고칠 것 → 조사 안내·만든 사람들
// v1의 Chapter0~4 파일은 재료로 남겨 두었고, 여기서는 쓰지 않습니다(v1 브랜치가 고정본).
export default function App() {
  return (
    <>
      <DraftBanner />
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
    </>
  )
}
