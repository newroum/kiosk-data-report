import { Chapter3 } from './chapters/Chapter3'
import { DraftBanner, HelpBar, IllustrationSlot, Placeholder } from './components/parts'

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
        <header className="cover">
          <p className="cover__kicker">모두의 키오스크 데이터 리포트</p>
          <h1>제1편 · 공공 문화예술 공간의 시니어</h1>
          <p className="cover__by">Code for Korea</p>
          <IllustrationSlot>표지 그림 (발표 자료 표지의 겹친 카드와 그림)</IllustrationSlot>
        </header>

        <ComingSoon title="0. 배경" status="글 확정 · 화면 준비 중" />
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
