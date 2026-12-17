import { Chapter0 } from './chapters/Chapter0'
import { Chapter1 } from './chapters/Chapter1'
import { Chapter2 } from './chapters/Chapter2'
import { Chapter3 } from './chapters/Chapter3'
import { Chapter4 } from './chapters/Chapter4'
import { Ending } from './chapters/Ending'
import { Method } from './chapters/Method'
import { DraftBanner, Toc } from './components/parts'

export default function App() {
  return (
    <>
      <DraftBanner />
      <div className="frame">
      <Toc />
      <main>
        <Chapter0 />
        <Chapter1 />
        <Chapter2 />
        <Chapter3 />
        <Chapter4 />
        <Ending />
        <Method />
      </main>
      </div>
      {/* 큰 글씨·고대비 버튼 줄(HelpBar)은 12/17 Rom 결정으로 일단 뺌. 되살리려면 parts의 HelpBar를 여기 다시 넣습니다. */}
    </>
  )
}
