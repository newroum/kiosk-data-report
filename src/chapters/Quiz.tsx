import type { ReactNode } from 'react'
import { DotGrid } from '../components/DotGrid'
import { ChapterBand, Closing, Finding, Footnote, Scene, Speaker } from '../components/parts'
import { quiz, surveys } from '../data/numbers'

// 청주 박람회 UX/UI 키오스크 퀴즈 (v2 새 구성, 12/21 Rom): v1에 없던 장이라 새로 썼습니다.
// 문장은 12/22 Rom이 보낸 문구안 그대로입니다. 말풍선은 문구안에 없어 처음 쓴 것을 그대로 두었습니다.
// 이 장의 네 숫자에는 문구안대로 %를 함께 적습니다(다른 장의 우리 설문 숫자에는 쓰지 않음).
// 재료: claude/원자료_퀴즈_청주박람회.md, claude/원자료_퀴즈_교육내용.md (저장소에는 없음)
// 문항은 많이 틀린 순서입니다. 숫자는 src/data/numbers.ts의 quiz에서 옵니다.
// 점의 뜻은 다른 장과 같습니다: 검은 점 = 맞히지 못한 사람.
// 장 제목 '키오스크 교육과 퀴즈'(12/22 Rom). 청주에서는 강사가 따로 강의하지 않았고, 퀴즈 안에 설명(교육 내용)이 들어 있었습니다. '강의를 듣고'라고 쓰지 않습니다.
const TOTAL = surveys.quiz.total

// headline은 '66명 중 OO명(OO%)이' 뒤에 이어지는 말입니다.
function Missed({ topic, count, headline, children }: { topic: string; count: number; headline: string; children: ReactNode }) {
  const people = `${TOTAL}명 중 ${count}명(${Math.round((count / TOTAL) * 100)}%)`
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

export function Quiz() {
  return (
    <article className="chapter" id="quiz">
      <ChapterBand num="1" title="키오스크 교육과 퀴즈">
        <p className="band__lead">
          키오스크의 도움 기능과 주문 외래어를 시니어가 얼마나 알고 있는지 퀴즈로 살펴봤습니다.
        </p>
      </ChapterBand>

      <Scene>
        <Speaker kind="reader" who="시니어 인물 (고개를 갸웃하는 모습)">
          이 버튼은 누르면 어떻게 되는 거지?
        </Speaker>
        <p className="lead">별도 강의 없이, 퀴즈 안에 도움 기능과 외래어 설명을 넣어 바로 확인했습니다.</p>
        <Footnote>2026년 8월 청주 박람회에서 50~70대 {TOTAL}명이 답했습니다.</Footnote>
      </Scene>

      <Scene id="quiz-help">
        <h3>도움 기능을 물은 문항</h3>
        <Missed topic="화면 높이 조절" count={quiz.height} headline="높이 조절 방식이 다른 키오스크를 고르지 못했습니다.">
          화면만 내려오는 기기와 기계 전체가 움직이는 기기가 섞여 있어 헷갈렸습니다.
        </Missed>
        <Missed topic="직원 호출" count={quiz.staff} headline="'직원 호출' 버튼의 쓰임을 다르게 답했습니다.">
          오답 {quiz.staff}명 모두 음성이나 화상으로 직원과 통화하는 버튼이라고 봤습니다. 퀴즈 기준은 직원이 직접 찾아오는 방식입니다.
        </Missed>
      </Scene>

      <Scene id="quiz-words">
        <h3>외래어를 물은 문항</h3>
        <Missed topic="주문 낱말" count={quiz.words} headline="주문 외래어 설명 중 틀린 것을 고르지 못했습니다.">
          '드라이브 스루'를 배달로 여긴 경우가 있었고, 차에 탄 채 주문·수령하는 방식임을 짚었습니다.
        </Missed>
        <Missed topic="컵 크기" count={quiz.cup} headline="가장 큰 컵을 고르지 못했습니다.">
          컵 이름만으로는 크기를 가늠하기 어려워, 가장 큰 사이즈가 '벤티'라는 점을 안내했습니다.
        </Missed>
        <Closing>안내 문구만 바꿔도 줄일 수 있는 오해와, 기기·매장마다 다른 기준이 함께 드러났습니다.</Closing>
      </Scene>
    </article>
  )
}
