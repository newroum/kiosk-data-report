import type { ReactNode } from 'react'
import { DotGrid } from '../components/DotGrid'
import { ChapterBand, NewCopy, Placeholder, Scene, SourceTag, Speaker } from '../components/parts'
import type { Survey } from '../data/numbers'
import { ending as n } from '../data/numbers'

// 결말 '남은 숙제'
// 문장은 구성안 문서 '5. 결말 · 조사 방법' 탭의 장면별 전문에서 확정된 것만 옮깁니다.
// 4장 끝 말풍선 "그럼 아직 남은 건 뭘까?"를 받아, 숙제를 두 묶음으로 답합니다.
// 숙제마다 굵은 첫 문장이 숙제 이름입니다. (디자인을 다시 볼 때 빈 네모 칸 목록으로 바꾸는 안을 검토)

type Evidence = { label: string; href: string }

function Homework({
  title,
  children,
  survey,
  evidence,
}: {
  title: string
  children: ReactNode
  survey?: Survey
  evidence?: Evidence
}) {
  return (
    <div className="hw">
      <div className="hw__head">
        {survey && <SourceTag survey={survey} />}
        <h4 className="hw__title">{title}</h4>
      </div>
      <div className="hw__body">
      {children}
      {evidence && (
        <p className="evidence">
          <span className="evidence__label">근거</span>
          <a className="evidence__chip" href={evidence.href}>
            {evidence.label}
          </a>
        </p>
      )}
      </div>
    </div>
  )
}

export function Ending() {
  return (
    <article className="chapter" id="homework">
      <ChapterBand num="5" title="다음에 고칠 것">
        <p className="band__lead">
          <NewCopy>고친 뒤에도 남은 숙제와, 앞으로 더 고칠 계획이에요.</NewCopy>
        </p>
      </ChapterBand>

      {/* 결말-1 들어가기 */}
      <Scene>
        <p className="lead">
          남은 숙제는 두 가지예요. 기관이 운영으로 풀어야 할 일, 그리고 실제 기기에서 다시 확인해야 할 일이에요.
        </p>
      </Scene>

      {/* 결말-2 기관이 운영으로 풀어야 할 일 */}
      <Scene id="hw-operation">
        <h3>기관이 운영으로 풀어야 할 일</h3>
        <p className="lead">키오스크를 쉽게 만들어도, 운영이 그대로면 불편해요. 결제 방법, 영수증, 무료 입장권처럼요.</p>

        <Homework title="현금 결제도 필요해요." survey="tour">
          <p>
            함께투어 18명 중 7명이 고궁 키오스크에서 가장 불편했던 점으로 '결제를 카드로만 할 수 있었다'를 골랐어요.
            그중 3명은 현금도 받아 달라고 직접 적었어요.
          </p>
          <DotGrid
            survey="tour"
            total={n.tourCardOnly.total}
            on={n.tourCardOnly.count}
            label="함께투어 18명 중 7명이 고궁 키오스크에서 가장 불편했던 점으로 카드로만 결제할 수 있었던 것을 골랐어요."
          />
          <Speaker kind="reader" who="시니어 인물 (지갑을 든 모습)">
            카드 없는 사람도 많은데, 현금은 안 되나?
          </Speaker>
        </Homework>

        <Homework title="영수증이 필요해요." survey="palace">
          <p>고친 화면을 사용한 뒤에도 18명 중 11명은 '영수증 발권 기능'이 여전히 필요하다고 골랐어요.</p>
          <DotGrid
            survey="palace"
            total={n.palaceReceipt.total}
            on={n.palaceReceipt.count}
            none={n.palaceReceipt.none}
            label="고친 화면을 사용한 뒤에도 18명 중 11명이 영수증 발권 기능이 여전히 필요하다고 골랐어요. 1명은 답하지 않았어요."
          />
          <p className="sub">회색으로 칠한 사람은 답하지 않은 분이에요.</p>
          <Speaker kind="reader" side="right" who="시니어 인물 (두리번거리는 표정)">
            영수증은 어디서 받지?
          </Speaker>
        </Homework>

        <Homework title="무료 입장권도 키오스크에서 받을 수 있어야 해요." evidence={{ label: '고궁 키오스크 · 무료 대상 안내', href: '#ch1-palace' }}>
          <p>지금은 무료 입장권을 고른 뒤에야 매표소로 가라는 알림이 떠요.</p>
        </Homework>

        <Homework title="도움 기능이 실제로 작동하는지 살펴야 해요." evidence={{ label: '카페 키오스크 · 휠체어 버튼', href: '#ch1-cafe' }}>
          <p>
            현장에서는 화면 높이 조절 버튼을 눌러도 화면이 내려오지 않았어요. 도움 기능은 달아 두는 것만큼 꾸준히
            점검하는 일도 중요하죠.
          </p>
        </Homework>

        <Homework title="'직원 부르기'를 누르면 어떤 방식으로 도움을 받는지 미리 알려야 해요." survey="cafe">
          <p>
            카페 키오스크를 사용해 본 11명 중 6명은 직원이 자리로 온다고 생각했지만, 5명은 기계에서 직원 목소리가
            나온다고 여겼거든요. 도와주는 방식은 기관 사정에 맞게 정하면 돼요.
          </p>
          <DotGrid
            survey="cafe"
            total={n.cafeStaffComes.total}
            on={n.cafeStaffComes.count}
            label="카페 키오스크 11명 중 6명은 직원 부르기를 누르면 직원이 자리로 온다고 답했어요. 나머지 5명은 기계에서 직원 목소리가 나온다고 답했어요."
          />
          <Speaker kind="reader" who="시니어 인물 (편안한 표정)">
            직원이 꼭 안 와도 돼. 목소리로만 알려 줘도 괜찮아.
          </Speaker>
        </Homework>
      </Scene>

      {/* 결말-3 실제 기기에서 다시 확인해야 할 일 */}
      <Scene id="hw-device">
        <h3>실제 기기에서 다시 확인해야 할 일</h3>

        <Homework title="글자가 잘 보이는지 실제 크기 화면에서 다시 봐야 해요." survey="cafe">
          <p>
            카페 키오스크 11명은 고친 화면을 실제 기기가 아니라 휴대폰이나 컴퓨터로
            사용했어요. 이때 화면의 글자가 잘
            보였다는 사람은 11명 중 4명이었고, 3명은 잘 보이지 않았다고 답했죠.
          </p>
          <DotGrid
            survey="cafe"
            total={n.cafeTextSeen.total}
            on={n.cafeTextSeen.count}
            label="휴대폰이나 컴퓨터로 사용한 카페 키오스크 11명 중 4명이 화면의 글자가 잘 보였다고 답했어요."
          />
        </Homework>

        <Homework title="남은 시간을 알려 주는 창은 실제 사용 환경에서 다시 살펴봐야 해요." survey="cafe">
          <p>
            화면 사진만 본 11명 중 6명은 재촉받는 느낌이 든다고 답했거든요. 시간을 안내하면서도 심리적 부담은 덜
            주도록 표현과 방식을 더 다듬어야 해요.
          </p>
          <DotGrid
            survey="cafe"
            total={n.cafeTimerRushed.total}
            on={n.cafeTimerRushed.count}
            label="남은 시간을 알려 주는 창의 사진을 본 11명 중 6명이 재촉받는 느낌이 든다고 답했어요."
          />
          <Speaker kind="reader" side="right" who="시니어 인물 (당황한 표정)">
            벌써 시간이 다 됐다고? 괜히 마음이 급해져.
          </Speaker>
        </Homework>
      </Scene>

      {/* 결말-4 맺기: Rom이 고민 중 */}
      <Scene id="hw-closing">
        <h3>앞으로 더 고칠 계획</h3>
        <Placeholder>전문가 자문 요약과 자문 파일 내려받기가 들어갈 자리예요.</Placeholder>
        <Placeholder>GA4로 무엇을 모을지 적을 자리예요.</Placeholder>
      </Scene>
    </article>
  )
}
