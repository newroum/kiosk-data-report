import { ChapterBand, Placeholder, Scene } from '../components/parts'

// 청주 박람회 UX/UI 키오스크 퀴즈 (v2 새 구성, 12/21 Rom): v1에 없던 장이라 새로 써야 합니다.
// 재료: claude/원자료_퀴즈_청주박람회.md, claude/원자료_퀴즈_교육내용.md
// 넣을 것: 많이 틀린 문항(66명 중 Q4 30명이 가장 많음). '개발에 반영한 것'은 고친 화면 쪽 근거로.
// 각주(Rom 12/19): "2026년 8월 청주 박람회에서 50~70대 66명이 답했습니다."
// 장 제목 '키오스크 교육과 퀴즈'(12/22 Rom). 청주에서는 강사가 따로 강의하지 않았고, 퀴즈 안에 설명(교육 내용)이 들어 있었습니다. 표지 글을 쓸 때 '강의를 듣고'라고 쓰지 않습니다.
export function Quiz() {
  return (
    <article className="chapter" id="quiz">
      <ChapterBand num="1" title="키오스크 교육과 퀴즈">
        <p className="band__lead">
          키오스크에 이미 있는 도움 기능을 시니어가 얼마나 알고 있는지 퀴즈로 확인했습니다.
        </p>
      </ChapterBand>
      <Scene>
        <Placeholder>청주 박람회 퀴즈 내용이 들어갈 자리예요. 새로 써야 하는 장이에요.</Placeholder>
      </Scene>
    </article>
  )
}
