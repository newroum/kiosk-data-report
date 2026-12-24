import { Bridge, ChapterBand, Footnote, Scene, Speaker } from '../components/parts'
import { surveys } from '../data/numbers'
import { quizStory } from '../story/data'
import { StoryView } from '../story/StoryView'

// 청주 박람회 UX/UI 키오스크 퀴즈 (v2 새 구성, 12/21 Rom): v1에 없던 장이라 새로 썼습니다.
// 문장은 12/22 Rom이 보낸 문구안입니다. %를 뺐고, 해설 세 개와 끝 문장은 응답 자료로 확인되는 내용으로 바꿨습니다(12/22 Rom). 말풍선은 문구안에 없어 처음 쓴 것을 그대로 두었습니다.
// 재료: claude/원자료_퀴즈_청주박람회.md, claude/원자료_퀴즈_교육내용.md (저장소에는 없음)
// 문항은 많이 틀린 순서입니다. 숫자는 src/data/numbers.ts의 quiz에서 옵니다.
// 점의 뜻은 다른 장과 같습니다: 검은 점 = 맞히지 못한 사람.
// 장 제목 '키오스크 교육과 퀴즈'(12/22 Rom). 청주에서는 강사가 따로 강의하지 않았고, 퀴즈 안에 설명(교육 내용)이 들어 있었습니다. '강의를 듣고'라고 쓰지 않습니다.
const TOTAL = surveys.quiz.total

export function Quiz() {
  return (
    <article className="chapter" id="quiz">
      <ChapterBand num="1" title="키오스크 교육과 퀴즈">
        <p className="band__lead">
          키오스크의 도움 기능과 주문 외래어를 시니어가 얼마나 알고 있는지 퀴즈로 살펴봤습니다.
        </p>
      </ChapterBand>

      <Scene>
        <Speaker kind="reader" who="할아버지 (고개를 갸웃하는 모습)" senior={{ person: 'grandpa', mood: 'puzzled' }}>
          이 버튼은 누르면 어떻게 되는 거지?
        </Speaker>
        <p className="lead">별도 강의 없이, 퀴즈 안에 도움 기능과 외래어 설명을 넣어 바로 확인했습니다.</p>
        <Footnote>2026년 8월 청주 박람회에서 50~70대 {TOTAL}명이 답했습니다.</Footnote>
      </Scene>

      <StoryView story={quizStory} />

      <Bridge>실제 키오스크에서는 어디에서 멈췄을까요?</Bridge>
      <p className="bridge__sub">
        관람을 시작하며 만나는 입장권 발권 키오스크, 그리고 관람을 마치고 이야기 나누며 쉬어 가는 카페 키오스크, 이렇게 두 가지를 골랐습니다. 먼저 고궁 키오스크를 살펴봤습니다.
      </p>
    </article>
  )
}
