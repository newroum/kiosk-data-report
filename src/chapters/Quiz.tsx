import { Bridge, ChapterBand, Footnote, Scene, Speaker } from '../components/parts'
import { LearnIcon } from '../components/LearnIcon'
import { surveys } from '../data/numbers'
import { quizFindings, quizStory } from '../story/data'
import { CardDeck } from '../story/CardView'
import { StoryView, useWide } from '../story/StoryView'

// 청주 박람회 UX/UI 키오스크 퀴즈 (v2 새 구성, 12/21 Rom): v1에 없던 장이라 새로 썼습니다.
// 문장은 12/22 Rom이 보낸 문구안입니다. %를 뺐고, 해설 세 개와 끝 문장은 응답 자료로 확인되는 내용으로 바꿨습니다(12/22 Rom). 말풍선은 문구안에 없어 처음 쓴 것을 그대로 두었습니다.
// 재료: claude/원자료_퀴즈_청주박람회.md, claude/원자료_퀴즈_교육내용.md (저장소에는 없음)
// 문항은 많이 틀린 순서입니다. 숫자는 src/data/numbers.ts의 quiz에서 옵니다.
// 점의 뜻은 다른 장과 같습니다: 검은 점 = 맞히지 못한 사람.
// 장 제목 '키오스크 교육과 퀴즈'(12/22 Rom). 청주에서는 강사가 따로 강의하지 않았고, 퀴즈 안에 설명(교육 내용)이 들어 있었습니다. '강의를 듣고'라고 쓰지 않습니다.
const TOTAL = surveys.quiz.total

// 퀴즈를 풀기 전에 보여 준 설명(12/29 Rom). 그림은 선 아이콘이고(components/LearnIcon.tsx, 12/30 Rom), 글은 원문을 한 문장으로 줄였습니다.
const LEARN = [
  { name: '고대비', text: '배경과 글자의 색을 뚜렷하게 구분해 보여 줍니다.' },
  { name: '확대 보기', text: '화면의 글자와 그림을 부분 확대합니다.' },
  { name: '가+', text: '글자 크기 자체를 키웁니다.' },
  { name: '높낮이 조절', text: '기기의 높낮이나 화면의 배치를 조절합니다.' },
  { name: '직원 호출', text: '누르면 직원이 직접 찾아옵니다.' },
]

// 퀴즈에서 찾은 개선점(2027-01-02 Rom: 카드로). 휴대폰과 태블릿은 퀴즈 결과처럼 넘기는 카드, 컴퓨터는 네 장을 나란히 둡니다.
function FindBody({ f, n }: { f: (typeof quizFindings)[number]; n: number }) {
  return (
    <>
      <span className="find__no" aria-hidden="true">{n}</span>
      <h4 className="find__title">{f.title}</h4>
      <p className="find__why">{f.why}</p>
      <div className="find__fix">
        <p>개선 방향</p>
        <p>{f.line}</p>
      </div>
    </>
  )
}

function Findings() {
  const wide = useWide()
  return (
    <section className="story finds" id="quiz-findings">
      <h3 className="story__title">퀴즈에서 찾은 개선점</h3>
      {wide ? (
        <ol className="finds__row">
          {quizFindings.map((f, i) => (
            <li key={f.title} className="find">
              <FindBody f={f} n={i + 1} />
            </li>
          ))}
        </ol>
      ) : (
        <CardDeck title="퀴즈에서 찾은 개선점" cards={quizFindings.map((f, i) => ({ kind: 'find', topic: 0, title: f.title, face: <FindBody f={f} n={i + 1} /> }))} />
      )}
    </section>
  )
}

export function Quiz() {
  return (
    <article className="chapter" id="quiz">
      <ChapterBand num="1" title="키오스크 교육과 퀴즈" />

      <Scene>
        <Speaker kind="reader" who="할아버지 (고개를 갸웃하는 모습)" senior={{ person: 'grandpa', mood: 'puzzled' }}>
          이 버튼은 누르면 어떻게 되는 거지?
        </Speaker>
        <p className="lead">키오스크의 도움 기능과 주문 외래어를 시니어가 얼마나 알고 있는지 퀴즈로 살펴봤습니다.</p>
        <Footnote>2026년 8월 청주 박람회에서 50~70대 {TOTAL}명이 답했습니다.</Footnote>
      </Scene>

      <Scene id="learn">
        <h3 className="learn__title">퀴즈를 풀기 전에 배리어프리 키오스크를 먼저 설명했습니다</h3>
        <p className="learn__what">
          <span><strong>배리어프리 키오스크</strong>는 나이가 많거나 장애가 있어도 누구나 어려움 없이 사용할 수 있게 만든 키오스크입니다.</span>{' '}
          <span>배리어프리(barrier-free)는 '장벽이 없다'는 뜻입니다. 아래의 도움 기능 다섯 가지가 대표적인 예입니다.</span>
        </p>
        <ul className="learn">
          {LEARN.map((l, i) => (
            <li key={l.name}>
              <LearnIcon n={i} />
              <div>
                <h4>{l.name}</h4>
                <p>{l.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Scene>

      <StoryView story={quizStory} />
      <Findings />

      <Bridge>실제 키오스크에서는 어디에서 멈췄을까요?</Bridge>
      <p className="bridge__sub">
        관람을 시작하며 만나는 입장권 발권 키오스크, 그리고 관람을 마치고 이야기 나누며 쉬어 가는 카페 키오스크, 이렇게 두 가지를 골랐습니다. 먼저 고궁 키오스크를 살펴봤습니다.
      </p>
    </article>
  )
}
