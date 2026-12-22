import type { ReactNode } from 'react'
import { ChapterBand, Placeholder, Scene } from '../components/parts'

// 결말 '남은 숙제'
// 문장은 구성안 문서 '5. 결말 · 조사 방법' 탭의 장면별 전문에서 확정된 것만 옮깁니다.
// 4장 끝 말풍선 "그럼 아직 남은 건 뭘까?"를 받아, 숙제를 두 묶음으로 답합니다.
// 숙제마다 굵은 첫 문장이 숙제 이름입니다. (디자인을 다시 볼 때 빈 네모 칸 목록으로 바꾸는 안을 검토)

// 숙제는 '제목 + 숫자 한 줄' 목록입니다(12/22 Rom). 말풍선·점 그림·근거 꼬리표는 뺐습니다.
// 출처 꼬리표가 없으므로 한 줄 안에서 누가 답했는지 밝힙니다.
function HomeworkList({ items }: { items: { title: string; line: ReactNode }[] }) {
  return (
    <ol className="hwlist">
      {items.map((it) => (
        <li key={it.title}>
          <h4>{it.title}</h4>
          <p>{it.line}</p>
        </li>
      ))}
    </ol>
  )
}

export function Ending() {
  return (
    <article className="chapter" id="homework">
      <ChapterBand num="5" title="다음에 개선할 것">
      </ChapterBand>

      {/* 결말-1 들어가기 */}
      <Scene>
        <p className="lead">
          개선 후에도 남은 숙제는 두 가지입니다. 기관이 운영으로 풀어야 할 일과, 실제 기기에서 다시 확인해야 할 일입니다.
        </p>
      </Scene>

      {/* 결말-2 기관이 운영으로 풀어야 할 일 */}
      <Scene id="hw-operation">
        <h3>기관이 운영으로 풀어야 할 일</h3>
        <p className="lead">화면을 쉽게 바꿔도 운영이 그대로면 불편은 남습니다. 결제 방법, 영수증, 무료 입장권이 그렇습니다.</p>

        <HomeworkList
          items={[
            {
              title: '현금 결제도 필요합니다.',
              line: "개선 전 고궁 키오스크를 사용한 18명 중 7명이 가장 불편했던 점으로 '결제를 카드로만 할 수 있었다'를 골랐습니다. 그중 3명은 현금도 받아 달라고 직접 적었습니다.",
            },
            {
              title: '영수증이 필요합니다.',
              line: "고궁 키오스크의 개선 후 화면을 사용한 뒤에도 18명 중 11명이 '영수증 발권 기능'이 필요하다고 답했습니다.",
            },
            {
              title: '무료 입장권도 키오스크에서 발권할 수 있어야 합니다.',
              line: '지금은 무료 입장권을 고른 뒤에야 매표소로 가라는 알림 창이 뜹니다.',
            },
            {
              title: '도움 기능이 실제로 작동하는지 점검해야 합니다.',
              line: '카페 키오스크 현장 기기에서는 휠체어 그림 버튼을 눌러도 화면이 내려오지 않았습니다.',
            },
            {
              title: "'직원 부르기'를 누르면 어떻게 도움을 받는지 미리 알려야 합니다.",
              line: '카페 키오스크의 개선 후 화면을 사용한 11명 중 6명은 직원이 자리로 온다고 생각했고, 5명은 기계에서 직원 목소리가 나온다고 생각했습니다.',
            },
          ]}
        />
      </Scene>

      {/* 결말-3 실제 기기에서 다시 확인해야 할 일 */}
      <Scene id="hw-device">
        <h3>실제 기기에서 다시 확인해야 할 일</h3>

        <HomeworkList
          items={[
            {
              title: '글자가 잘 보이는지 실제 크기의 화면에서 다시 확인해야 합니다.',
              line: '카페 키오스크의 개선 후 화면을 휴대폰이나 컴퓨터로 사용한 11명 중 글자가 잘 보였다고 답한 사람은 4명이었습니다.',
            },
            {
              title: '남은 시간을 알려 주는 창은 실제 사용 환경에서 다시 확인해야 합니다.',
              line: '화면 사진만 본 11명 중 6명이 재촉받는 느낌이 든다고 답했습니다.',
            },
          ]}
        />
      </Scene>

      {/* 결말-4 맺기: Rom이 고민 중 */}
      <Scene id="hw-closing">
        <h3>앞으로의 개선 계획</h3>
        <Placeholder>전문가 자문 요약과 자문 파일 내려받기가 들어갈 자리예요.</Placeholder>
        <Placeholder>GA4로 무엇을 모을지 적을 자리예요.</Placeholder>
      </Scene>
    </article>
  )
}
