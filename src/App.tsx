import { Chapter0 } from './chapters/Chapter0'
import { Chapter1 } from './chapters/Chapter1'
import { Chapter2 } from './chapters/Chapter2'
import { Chapter3 } from './chapters/Chapter3'
import { DraftBanner, HelpBar, Placeholder } from './components/parts'

// 아직 화면으로 옮기지 않은 장. 글은 구성안 문서에 있습니다.
function ComingSoon({ title, status }: { title: string; status: string }) {
  return (
    <article className="chapter chapter--soon">
      <h2>{title}</h2>
      <Placeholder>{status}</Placeholder>
    </article>
  )
}

export default function App() {
  return (
    <>
      <DraftBanner />
      <main>
        <Chapter0 />
        <Chapter1 />
        <Chapter2 />
        <Chapter3 />
        <ComingSoon title="4. 권고안" status="글 쓰는 중" />
        <ComingSoon title="남은 숙제" status="글 쓰는 중" />
        <ComingSoon title="조사 방법 · 만든 사람들" status="글 쓰는 중" />
      </main>
      <HelpBar />
    </>
  )
}
