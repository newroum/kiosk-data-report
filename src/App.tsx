import { Chapter0 } from './chapters/Chapter0'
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
        <ComingSoon title="1. 시니어 사용자 문제 발견" status="글 확정 · 화면 준비 중" />
        <ComingSoon title="2. 시니어 사용자를 위한 개선" status="글 확정 · 화면 준비 중" />
        <Chapter3 />
        <ComingSoon title="4. 권고안" status="글 쓰는 중" />
        <ComingSoon title="남은 숙제" status="글 쓰는 중" />
        <ComingSoon title="조사 방법 · 만든 사람들" status="글 쓰는 중" />
      </main>
      <HelpBar />
    </>
  )
}
