import type { ReactNode } from 'react'
import { DotGrid } from '../components/DotGrid'
import { MethodTag } from '../components/Fix'
import { ChapterBand, Closing, Finding, Footnote, Scene, Speaker } from '../components/parts'
import { quiz, surveys } from '../data/numbers'

// 청주 박람회 UX/UI 키오스크 퀴즈 (v2 새 구성, 12/21 Rom): v1에 없던 장이라 새로 썼습니다.
// 문장은 12/22 Rom이 보낸 문구안입니다. %를 뺐고, 해설 세 개와 끝 문장은 응답 자료로 확인되는 내용으로 바꿨습니다(12/22 Rom). 말풍선은 문구안에 없어 처음 쓴 것을 그대로 두었습니다.
// 재료: claude/원자료_퀴즈_청주박람회.md, claude/원자료_퀴즈_교육내용.md (저장소에는 없음)
// 문항은 많이 틀린 순서입니다. 숫자는 src/data/numbers.ts의 quiz에서 옵니다.
// 점의 뜻은 다른 장과 같습니다: 검은 점 = 맞히지 못한 사람.
// 장 제목 '키오스크 교육과 퀴즈'(12/22 Rom). 청주에서는 강사가 따로 강의하지 않았고, 퀴즈 안에 설명(교육 내용)이 들어 있었습니다. '강의를 듣고'라고 쓰지 않습니다.
const TOTAL = surveys.quiz.total

// headline은 '66명 중 OO명이' 뒤에 이어지는 말입니다.
function Missed({ topic, count, headline, children }: { topic: string; count: number; headline: string; children: ReactNode }) {
  const people = `${TOTAL}명 중 ${count}명`
  return (
    <Finding>
      <h4 className="result-topic">{topic}</h4>
      <p>
        <strong>{people}</strong>이 {headline}
      </p>
      <DotGrid survey="quiz" total={TOTAL} on={count} label={`${people}이 ${headline}`} />
      <p className="sub">{children}</p>
    </Finding>
  )
}

// 퀴즈에서 알게 된 점(12/23 Rom): 퀴즈가 화면을 어떻게 바꿀지 알려 준 셈이라, 알게 된 점마다 바꾼 화면을 하나씩 잇습니다.
// 바꾼 화면은 3장 카페의 개선 칸에 나오는 것만 적습니다. 숫자는 위 문항에 이미 있어 다시 쓰지 않습니다.
const INSIGHTS = [
  {
    title: '버튼만 봐서는 누르면 어떻게 되는지 알기 어렵습니다',
    why: '화면 높이 조절과 직원 호출은 기기마다 방식이 달랐습니다.',
    method: '버튼에 이름과 할 일을',
    fix: "카페 키오스크에서 휠체어 그림만 있던 버튼에 '낮은 화면'이라는 이름을 붙였습니다.",
  },
  {
    title: '외래어 이름으로는 컵 크기를 비교하기 어렵습니다',
    why: "'톨'과 '벤티' 가운데 어느 쪽이 큰지 이름에 드러나지 않습니다.",
    method: '쉬운 우리말로',
    fix: "가장 큰 컵의 이름을 '벤티'에서 '특대'로 바꿨습니다.",
  },
  {
    title: '주문할 때 쓰는 낱말은 뜻을 풀어 적어야 합니다',
    why: "'투고'나 '드라이브 스루'처럼 매장에서 자주 쓰는 말도 뜻을 헷갈린 사람이 있었습니다.",
    method: '쉬운 우리말로',
    fix: "장바구니에 고른 옵션을 '따뜻하게 · 크기\u2060-\u2060특대 · 카페인 있음'처럼 풀어서 적었습니다.",
  },
]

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

      <Scene id="quiz-help">
        <h3>도움 기능을 물은 문항</h3>
        <Missed topic="화면 높이 조절" count={quiz.height} headline="높이 조절 방식이 다른 키오스크를 고르지 못했습니다.">
          화면만 내려오는 기기도 있고, 기계 전체가 움직이는 기기도 있습니다.
        </Missed>
        <Missed topic="직원 호출" count={quiz.staff} headline="'직원 호출' 버튼의 쓰임을 다르게 답했습니다.">
          오답 {quiz.staff}명 모두 음성이나 화상으로 직원과 통화하는 버튼이라고 봤습니다. 퀴즈 기준은 직원이 직접 찾아오는 방식입니다.
        </Missed>
      </Scene>

      <Scene id="quiz-words">
        <h3>외래어를 물은 문항</h3>
        <Missed topic="주문 낱말" count={quiz.words} headline="주문 외래어 설명 중 틀린 것을 고르지 못했습니다.">
          틀린 {quiz.words}명 중 {quiz.wordsToGo}명은 맞는 설명인 '투고(포장)'를 골랐습니다. 정답인 '드라이브 스루'는 배달이 아니라 차에 탄 채 주문하고 받는 방식입니다.
        </Missed>
        <Missed topic="컵 크기" count={quiz.cup} headline="가장 큰 컵을 고르지 못했습니다.">
          틀린 {quiz.cup}명 중 {quiz.cupTall}명이 '톨'을 가장 큰 컵으로 골랐습니다. 가장 큰 컵은 '벤티'입니다.
        </Missed>
        <Closing>버튼의 쓰임을 다르게 아는 경우와, 기기와 매장마다 이름과 방식이 달라 알기 어려운 경우가 함께 드러났습니다.</Closing>
      </Scene>

      <Scene id="quiz-insight">
        <h3>퀴즈를 풀며 화면을 어떻게 바꿔야 할지 알게 됐습니다</h3>
        <ol className="insights">
          {INSIGHTS.map((it, i) => (
            <li key={it.title}>
              <h4>
                <b>{'①②③'[i]}</b>
                <span>{it.title}</span>
              </h4>
              <p>{it.why}</p>
              <div className="insights__fix">
                <MethodTag>{it.method}</MethodTag>
                <p>{it.fix}</p>
              </div>
            </li>
          ))}
        </ol>
      </Scene>

      <Scene id="quiz-picks">
        <h3>관람의 시작과 끝에서 만나는 키오스크 두 대를 골랐습니다</h3>
        <ul className="picks">
          <li className="picks__palace">
            <a href="#palace">고궁 키오스크</a>
            <p>관람을 시작하며 입장권을 사는 키오스크입니다.</p>
          </li>
          <li className="picks__cafe">
            <a href="#cafe">카페 키오스크</a>
            <p>관람을 마치고 쉬어 가며 커피를 주문하는 키오스크입니다.</p>
          </li>
        </ul>
      </Scene>
    </article>
  )
}
