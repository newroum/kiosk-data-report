import { Chapter0 } from './chapters/Chapter0'
import { Chapter1 } from './chapters/Chapter1'
import { Chapter2 } from './chapters/Chapter2'
import { Chapter3 } from './chapters/Chapter3'
import { Chapter4 } from './chapters/Chapter4'
import { DraftBanner, HelpBar, Placeholder } from './components/parts'

// 아직 화면으로 옮기지 않은 장. 글은 구성안 문서에 있습니다.
function ComingSoon({ title, status, id }: { title: string; status: string; id?: string }) {
  return (
    <article className="chapter chapter--soon" id={id}>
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
        <Chapter4 />
        <ComingSoon id="homework" title="남은 숙제" status="글 쓰는 중" />
        {/* 4장 근거 표시 'NIA 자문'이 이곳으로 이어집니다. */}
        <ComingSoon id="method" title="조사 방법 · 만든 사람들" status="글 쓰는 중" />
      </main>
      <HelpBar />
    </>
  )
}
