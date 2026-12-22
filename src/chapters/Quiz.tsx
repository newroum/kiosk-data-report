import type { ReactNode } from 'react'
import { DotGrid } from '../components/DotGrid'
import { ChapterBand, Finding, Footnote, NewCopy, Placeholder, Scene, Speaker } from '../components/parts'
import { quiz, surveys } from '../data/numbers'

// 청주 박람회 UX/UI 키오스크 퀴즈 (v2 새 구성, 12/21 Rom): v1에 없던 장이라 새로 썼습니다. 새로 쓴 문장에는 '새 문장' 표시가 있습니다.
// 재료: claude/원자료_퀴즈_청주박람회.md, claude/원자료_퀴즈_교육내용.md (저장소에는 없음)
// 숫자는 src/data/numbers.ts의 quiz에서 옵니다. count가 null이면 'OO명'과 빈 자리로 보이고, 숫자를 적으면 점 그림으로 바뀝니다.
// 점의 뜻은 다른 장과 같습니다: 검은 점 = 맞히지 못한 사람.
// 화면에 어떻게 반영했는지는 고친 화면 쪽 근거로 쓰기로 해서, 여기서는 되풀이하지 않습니다.
// 장 제목 '키오스크 교육과 퀴즈'(12/22 Rom). 청주에서는 강사가 따로 강의하지 않았고, 퀴즈 안에 설명(교육 내용)이 들어 있었습니다. '강의를 듣고'라고 쓰지 않습니다.
const TOTAL = surveys.quiz.total

function Missed({ topic, ask, item, children }: { topic: string; ask: string; item: { count: number | null; checked: boolean }; children: ReactNode }) {
  const { count, checked } = item
  return (
    <Finding>
      <h4 className="result-topic">{topic}</h4>
      <p>
        {ask}{' '}
        <strong>
          {TOTAL}명 중 {count ?? 'OO'}명
        </strong>
        이 맞히지 못했습니다.
        {!checked && <i className="newcopy__mark">{count === null ? '숫자 필요' : '숫자 확인 필요'}</i>}
      </p>
      {count === null ? (
        <Placeholder>맞히지 못한 사람 수를 넣으면 점 그림이 나오는 자리예요.</Placeholder>
      ) : (
        <DotGrid survey="quiz" total={TOTAL} on={count} label={`${ask} ${TOTAL}명 중 ${count}명이 맞히지 못했습니다.`} />
      )}
      <p className="sub">
        <NewCopy>{children}</NewCopy>
      </p>
    </Finding>
  )
}

export function Quiz() {
  return (
    <article className="chapter" id="quiz">
      <ChapterBand num="1" title="키오스크 교육과 퀴즈">
        <p className="band__lead">
          키오스크에 이미 있는 도움 기능을 시니어가 얼마나 알고 있는지 퀴즈로 확인했습니다.
        </p>
      </ChapterBand>

      <Scene>
        <Speaker kind="reader" who="시니어 인물 (고개를 갸웃하는 모습)">
          이 버튼은 누르면 어떻게 되는 거지?
        </Speaker>
        <p className="lead">
          <NewCopy>강사가 따로 강의하지 않고, 도움 기능과 외래어에 대한 설명을 퀴즈 안에 넣었습니다.</NewCopy>
        </p>
        <Footnote>2026년 8월 청주 박람회에서 50~70대 {TOTAL}명이 답했습니다.</Footnote>
      </Scene>

      <Scene id="quiz-help">
        <h3>도움 기능을 물은 문항</h3>
        <Missed topic="화면 높이 조절" ask="높이를 조절하는 방식이 다른 키오스크 하나를 고르는 문항에서" item={quiz.height}>
          버튼을 누르면 화면 내용만 아래로 내려오는 키오스크가 있고, 기계가 통째로 위아래로 움직이는 키오스크도 있습니다.
        </Missed>
        <Missed topic="직원 호출" ask="'직원 호출' 버튼을 누르면 어떤 일이 생기는지 묻는 문항에서" item={quiz.staff}>
          퀴즈의 정답은 '키오스크 쪽으로 직원이 찾아온다'였습니다.
        </Missed>
      </Scene>

      <Scene id="quiz-words">
        <h3>외래어를 물은 문항</h3>
        <Missed topic="컵 크기" ask="스몰, 미디엄, 벤티, 톨 가운데 가장 큰 컵을 고르는 문항에서" item={quiz.cup}>
          가장 큰 컵은 '벤티'입니다.
        </Missed>
        <Missed topic="주문 낱말" ask="테이크 아웃, 드라이브 스루 같은 낱말 가운데 뜻이 틀린 것을 고르는 문항에서" item={quiz.words}>
          '드라이브 스루'는 배달이 아니라 차에 탄 채로 주문하고 받는 방식입니다.
        </Missed>
      </Scene>
    </article>
  )
}
