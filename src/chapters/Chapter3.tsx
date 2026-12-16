import { Crowd } from '../components/Crowd'
import { DotGrid } from '../components/DotGrid'
import {
  ChapterBand,
  Finding,
  IllustrationSlot,
  KioskPart,
  MethodHead,
  ProgressSteps,
  Scene,
  SourceTag,
  Speaker,
} from '../components/parts'
import { ch3 } from '../data/numbers'

// 3장. 시니어 사용자가 확인한 개선 효과
// 문장은 구성안 문서의 '장면별 전문'에서 확정된 것만 옮깁니다. 여기서 고쳐 쓰지 않습니다.
export function Chapter3() {
  return (
    <article className="chapter" id="ch3">
      {/* 3-1 */}
      <ChapterBand num="3" title="시니어 사용자가 확인한 개선 효과">
        <ProgressSteps current={3} />
      </ChapterBand>
      <div className="chapter__head">
        <p className="lead">
          시니어 참여자들이 고친 화면을 직접 사용해 봤어요. 고궁 키오스크는 고치기 전 화면과 고친 화면을 모두 사용해 본 18명이, 카페
          키오스크는 고친 화면을 사용해 본 11명이 답했어요. 카페 11명은 1장의 18명과 다른 분들이에요.
        </p>
        <IllustrationSlot>고친 화면을 다시 사용해 보는 사람들</IllustrationSlot>
      </div>

      <Scene>
        <Crowd
          survey="palace"
          total={18}
          steps={[
            { text: '고궁 키오스크를 사용해 본 18명', groups: [{ label: '고궁 키오스크', count: 18, tone: 'off' }] },
            {
              text: '고궁 키오스크를 사용해 본 18명 중 14명이 전보다 편해졌다고 답했어요.',
              groups: [
                { label: '편해졌다', count: ch3.palaceEasier.count, tone: 'on' },
                { label: '그 밖', count: 18 - ch3.palaceEasier.count, tone: 'off' },
              ],
            },
            {
              text: "좋아진 점으로는 '화면 구성이 더 명확해졌다'를 가장 많이(18명 중 13명) 골랐어요.",
              groups: [
                { label: '화면 구성이 더 명확해졌다', count: ch3.palaceClearerLayout.count, tone: 'on' },
                { label: '고르지 않음', count: 18 - ch3.palaceClearerLayout.count, tone: 'off' },
              ],
            },
          ]}
        />
        <Speaker kind="reader" side="right" who="시니어 인물 (편안한 표정)">
          이번엔 어디에 뭐가 있는지 한눈에 보여.
        </Speaker>
        <Crowd
          survey="cafe"
          total={11}
          steps={[
            { text: '카페 키오스크를 사용해 본 11명', groups: [{ label: '카페 키오스크', count: 11, tone: 'off' }] },
            {
              text: '카페 키오스크를 사용해 본 11명 중 6명이 평소 사용하던 키오스크보다 쉬웠다고 답했어요. 더 어려웠다는 분은 없었어요.',
              groups: [
                { label: '쉬웠다', count: ch3.cafeEasier.count, tone: 'on' },
                { label: '비슷했다', count: ch3.cafeEasier.same, tone: 'mid' },
                { label: '어려웠다', count: ch3.cafeEasier.harder, tone: 'off' },
              ],
            },
          ]}
        />
        <Speaker kind="reader" who="시니어 인물 (아직 어려워하는 표정)">
          그래도 아직은 처음부터 끝까지 다 어려워.
        </Speaker>
        <p className="bridge">무엇이 달라졌는지, 2장의 네 가지 방법을 따라 하나씩 볼게요.</p>
      </Scene>

      {/* 3-2 */}
      <Scene id="s3-2">
        <MethodHead num={1} title="쉬운 우리말로" drawing="어려운 말이 쉬운 말로 바뀌는 모습" />
        <KioskPart kind="palace" thumb={{ src: 'palace-after-ticket-type.webp', alt: "고궁 키오스크 시제품의 첫 화면. 현장 구매와 사전 예매 버튼 아래에 '현장 09:00~18:00 카드결제 가능', '예매 18:00~23:00 예매한 티켓 가능'이 적혀 있다." }}>
          <Finding>
            <SourceTag survey="palace" prototype />
            <p>괄호를 빼고 시간을 문장으로 적은 화면을 본 18명 중 11명이 야간관람 이용 방법을 맞혔어요.</p>
            <DotGrid
              survey="palace"
              total={18}
              on={ch3.palaceNight.count}
              label="고궁 키오스크 18명 중 11명이 야간관람 이용 방법을 맞혔어요."
            />
          </Finding>
        </KioskPart>
        <KioskPart kind="cafe" thumb={{ src: 'cafe-after-size.webp', alt: "카페 키오스크 시제품의 크기 고르기 화면. 기본, 대, 특대 가운데 특대가 골라져 있다." }}>
          <Finding>
            <SourceTag survey="cafe" />
            <p>가장 큰 컵을 '특대'라고 적은 화면에서는 11명 중 7명이 가장 큰 컵을 맞혔어요.</p>
            <DotGrid
              survey="cafe"
              total={11}
              on={ch3.cafeLargestToday.count}
              caption="고친 화면 '특대'"
              label="고친 화면에서 가장 큰 컵 '특대'를 맞힌 사람은 11명 중 7명이에요."
            />
            <DotGrid
              survey="cafe"
              total={11}
              on={ch3.cafeLargestUsual.count}
              caption="평소 키오스크 '벤티'"
              label="같은 11명 중 평소 사용하던 키오스크의 가장 큰 컵 '벤티'를 맞힌 사람은 5명이에요."
            />
            <p className="sub">같은 분들이 평소 사용하던 키오스크의 가장 큰 컵(벤티)을 맞힌 건 5명이었어요.</p>
          </Finding>
        </KioskPart>
      </Scene>

      {/* 3-3 */}
      <Scene id="s3-3">
        <MethodHead num={2} title="버튼에 이름과 할 일을" drawing="이름표가 붙은 버튼" />
        <KioskPart kind="cafe" thumb={{ src: 'cafe-after-cart.webp', alt: "카페 키오스크 시제품의 장바구니 화면. 아래 왼쪽에 '메뉴 더 고르기' 버튼이 있다." }}>
          <Finding>
            <SourceTag survey="cafe" />
            <p>
              '닫기' 대신 '메뉴 더 고르기'라고 적은 화면에서는, 케이크를 더 담으려는 상황에서 11명 중 7명이 이 버튼을
              골랐어요.
            </p>
            <DotGrid
              survey="cafe"
              total={11}
              on={ch3.cafeAddMore.count}
              label="케이크를 더 담으려는 상황에서 11명 중 7명이 '메뉴 더 고르기' 버튼을 골랐어요."
            />
            <p className="sub">
              휠체어 그림 대신 이름을 붙인 '낮은 화면' 버튼도 11명 중 7명이 무슨 일을 하는 버튼인지 맞혔어요.
            </p>
          </Finding>
        </KioskPart>
      </Scene>

      {/* 3-4 */}
      <Scene id="s3-4">
        <MethodHead num={3} title="알아야 할 것은 먼저, 고를 것은 하나씩" drawing="하나씩 차례로 놓인 선택지" />
        <KioskPart kind="palace" thumb={{ src: 'palace-after-group.webp', alt: "고궁 키오스크 시제품의 수량 선택 화면. 10명을 고르자 단체 관람표로 바뀐 화면이다." }}>
          <Finding>
            <SourceTag survey="palace" prototype />
            <p>
              10명이 되면 단체 요금으로 바꿀지 묻는 화면을 사용해 본 18명 중 17명이, 단체 요금은 10명부터라는 걸
              맞혔어요.
            </p>
            <DotGrid
              survey="palace"
              total={18}
              on={ch3.palaceGroupFrom10.count}
              label="고궁 키오스크 18명 중 17명이 단체 요금은 10명부터라는 걸 맞혔어요."
            />
            <p className="sub">화면에 적힌 단체 요금이 얼마인지 맞힌 사람은 18명 중 12명이었어요.</p>
          </Finding>
          <Speaker kind="reader" who="시니어 인물 (고개를 끄덕이는 표정)">
            결제하기 전에 할인된 걸 먼저 보여 주니까 좋다.
          </Speaker>
        </KioskPart>
        <KioskPart kind="cafe" thumb={{ src: 'cafe-after-step.webp', alt: "카페 키오스크 시제품의 옵션 고르기 화면. 위에 단계가 표시되고, 한 화면에서 컵 크기 하나만 묻는다." }}>
          <Finding>
            <SourceTag survey="cafe" />
            <p>한 화면에 한 가지씩 묻자, 11명 모두 다음에 무엇을 고를지 알 수 있었다고 답했어요.</p>
            <DotGrid
              survey="cafe"
              total={11}
              on={ch3.cafeNextStep.count}
              label="카페 키오스크 11명 모두 다음에 무엇을 고를지 알 수 있었다고 답했어요."
            />
            <p className="sub">7명은 바로 알았고, 4명은 조금 헷갈렸지만 알 수 있었어요.</p>
          </Finding>
          <Speaker kind="reader" side="right" who="시니어 인물 (편안한 표정)">
            하나씩 물어봐 주니까 누르기가 편하더라.
          </Speaker>
        </KioskPart>
      </Scene>

      {/* 3-5 */}
      <Scene id="s3-5">
        <MethodHead num={4} title="막히면 바로 도움 기능을" drawing="도움 버튼을 누르는 손" />
        <KioskPart kind="palace" thumb={{ src: 'palace-after-bigtext.webp', alt: "고궁 키오스크 시제품의 수량 선택 화면. 아래 도움 버튼 줄에서 '큰글자'가 켜져 있다." }}>
          <Finding>
            <SourceTag survey="palace" prototype />
            <p>
              고치기 전에는 18명 중 13명이 글자를 키워 달라고 했어요. 글자를 키우고 '큰글자' 버튼을 단 뒤에는, 아직 글자가
              작다고 답한 사람이 18명 중 3명이었어요.
            </p>
            <DotGrid
              survey="palace"
              total={18}
              on={ch3.palaceTextBefore.count}
              none={ch3.palaceTextBefore.noAnswer}
              caption="고치기 전 화면을 사용한 뒤"
              label="고치기 전 화면을 사용한 뒤 18명 중 13명이 글자를 키워 달라고 했어요. 1명은 답하지 않았어요."
            />
            <DotGrid
              survey="palace"
              total={18}
              on={ch3.palaceTextAfter.count}
              none={ch3.palaceTextAfter.noAnswer}
              caption="고친 화면을 사용한 뒤"
              label="글자를 키우고 '큰글자' 버튼을 단 뒤 아직 글자가 작다고 답한 사람은 18명 중 3명이었어요. 1명은 답하지 않았어요."
            />
            <p className="note">회색으로 칠한 사람은 답하지 않은 분이에요.</p>
          </Finding>
        </KioskPart>
        <KioskPart kind="cafe" thumb={{ src: 'cafe-after-bigtext.webp', alt: "카페 키오스크 시제품의 장바구니 화면. 아래 도움 버튼 줄에서 '큰 글씨'가 켜져 있다." }}>
          <Finding>
            <SourceTag survey="cafe" />
            <p>
              화면 아래에 늘 보이는 도움 버튼 줄에서, 11명 중 10명이 '큰 글씨' 버튼을 무슨 버튼인지 바로
              알아봤어요.
            </p>
            <DotGrid
              survey="cafe"
              total={11}
              on={ch3.cafeBigTextKnown.count}
              label="카페 키오스크 11명 중 10명이 '큰 글씨' 버튼을 바로 알아봤어요."
            />
            <p className="sub">'큰 글씨'를 눌러 본 10명 중 8명은 도움이 됐다고 답했어요.</p>
          </Finding>
          <Finding>
            <SourceTag survey="cafe" />
            <p>음성 안내를 켜 본 9명 중 8명은 주문하는 데 도움이 됐다고 답했어요.</p>
            <DotGrid
              survey="cafe"
              total={ch3.cafeVoiceHelped.total}
              on={ch3.cafeVoiceHelped.count}
              label="카페 키오스크에서 음성 안내를 켜 본 9명 중 8명이 도움이 됐다고 답했어요."
            />
            <p className="sub">1명은 오히려 방해가 됐다고 답했어요.</p>
          </Finding>
          <Speaker kind="reader" who="시니어 인물 (신기해하는 표정)">
            음성으로 나오는 거, 신기하고 편한데?
          </Speaker>
        </KioskPart>
      </Scene>

      {/* 3-6(전문가 자문)은 넣지 않습니다(Rom, 2026-12-14). NIA 자문은 4장 각주·근거, 남은 숙제, 조사 방법으로 옮겼습니다. */}
    </article>
  )
}
