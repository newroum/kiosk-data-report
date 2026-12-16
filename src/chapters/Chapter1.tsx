import { DotGrid } from '../components/DotGrid'
import { Pinned } from '../components/Pinned'
import { ChapterBand, ProgressSteps, Scene, SourceTag, Speaker } from '../components/parts'
import { ch1 } from '../data/numbers'

// 1장. 시니어 사용자 문제 발견
// 문장은 구성안 문서의 '장면별 전문'에서 확정된 것만 옮깁니다. 여기서 고쳐 쓰지 않습니다.
// 기관 이름 대신 씁니다: 함께투어 소개 문장만 '고궁 발권기와 박물관 카페 키오스크', 나머지는 '고궁 키오스크', '카페 키오스크'(Rom 결정 12/15).
export function Chapter1() {
  return (
    <article className="chapter" id="ch1">
      {/* 1-1 */}
      <ChapterBand num="1" title="시니어 사용자 문제 발견">
        <ProgressSteps current={1} />
      </ChapterBand>
      <Scene>
        <p className="keyword">숫자로 본 불편함. 실제로도 그럴까요?</p>
        <p>50~70대 18명과 함께 고궁 발권기와 박물관 카페 키오스크를 직접 사용해 봤어요.</p>
        <img className="scene-photo" src={`${import.meta.env.BASE_URL}img/field-palace-kiosk.webp`} alt="고궁 키오스크. 입장권 수량을 고르는 화면이 켜져 있고, 옆에 한복 무료 입장 안내문이 붙어 있다." loading="lazy" />
      </Scene>

      {/* 1-2 */}
      <Scene id="ch1-palace">
        <Speaker kind="reader" who="시니어 인물 (기대하는 표정)">
          입장권 한 장 사는 건 금방이겠지?
        </Speaker>
        <Speaker kind="reader" side="right" who="시니어 인물 (당황한 표정)">
          글자가 왜 이렇게 작아?
        </Speaker>
        <p className="scene-lead">
          먼저 관람의 첫 관문, 고궁 키오스크예요. 입장권을 사는 순서대로 따라가 볼게요.
        </p>
        <Pinned
          image="palace-before-full.webp"
          alt="고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다."
          problems={[
            {
              title: '야간관람 안내',
              rect: [4, 12.5, 90, 9],
              says: [{ kind: 'reader', text: '야간관람 제외? 밤에는 사용할 수 없다는 건가?' }],
              children: (
                <>
                  <SourceTag survey="tour" />
                  <p>18명 중 16명이 '(야간관람 제외)'의 뜻을 맞히지 못했어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceNight.count} label="18명 중 16명이 '(야간관람 제외)'의 뜻을 맞히지 못했어요." />
                  <p className="sub">
                    밤에 오는 관람객은 미리 예매한 입장권만 뽑을 수 있고, 발권기에서 새로 살 수는 없다는 뜻이에요.
                  </p>
                </>
              ),
            },
            {
              title: '무료 대상 안내',
              rect: [4, 23, 86, 4.5],
              children: (
                <>
                  <SourceTag survey="tour" extra="관찰" />
                  <p>18명 중 13명이 무료 관람 대상을 제대로 가려내지 못했어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceFree.count} label="18명 중 13명이 무료 관람 대상을 제대로 가려내지 못했어요." />
                  <p className="sub">
                    무료 입장권은 발권기에서 뽑을 수 없어요. 그런데 고르고 나서야 매표소로 가라는 알림 창이 떠요.
                  </p>
                </>
              ),
            },
            {
              title: '단계 표시',
              rect: [5, 32.5, 90, 5.5],
              children: (
                <>
                  <SourceTag survey="tour" />
                  <p>'01 프로그램선택 · 02 회차선택'의 뜻을 맞힌 사람은 18명 중 1명이었어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceSteps.count} label="'01 프로그램선택 · 02 회차선택'의 뜻을 맞힌 사람은 18명 중 1명이었어요." />
                  <p className="sub">이 표시는 누를 필요가 없어요. 그런데 8명은 꼭 골라야 하는 단계로 여겼어요.</p>
                </>
              ),
            },
            {
              title: '글자',
              rect: [7.5, 52.5, 47, 6],
              says: [
                { kind: 'reader', text: '글자가 작아서 읽기가 힘들어…' },
                { kind: 'answer', text: '글자가 더 굵고 읽기 편하면 좋겠는데…' },
              ],
              children: (
                <>
                  <SourceTag survey="tour" />
                  <p>18명 중 7명이 글자가 더 굵었으면 했어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceBolder.count} label="18명 중 7명이 글자가 더 굵었으면 했어요." />
                  <p className="sub">
                    더 컸으면 좋겠다는 사람도 6명이었어요. 입장권 이름과 가격, 설명이 한 줄에 작게 붙어 있어요.
                  </p>
                </>
              ),
            },
            {
              title: '수량 버튼',
              rect: [54, 52.5, 38.5, 6],
              children: (
                <>
                  <SourceTag survey="tour" extra="관찰" />
                  <p>입장권 3장을 사는 네 가지 방법을 모두 찾은 사람은 18명 중 2명이었어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceQty.count} label="입장권 3장을 사는 네 가지 방법을 모두 찾은 사람은 18명 중 2명이었어요." />
                  <p className="sub">
                    +5를 누른 뒤 −1을 두 번 누르는 방법은 3명만 찾았어요. '0' 버튼은 수량을 지우는 버튼인데,
                    화면에는 숫자만 적혀 있어요.
                  </p>
                </>
              ),
            },
            {
              title: '단체 요금',
              rect: [7.5, 52.5, 18, 6],
              says: [{ kind: 'reader', text: '단체로 오면 할인된다고 처음부터 알려 줘야지.' }],
              children: (
                <>
                  <SourceTag survey="palace" />
                  <p>입장권 요금을 확실히 이해했다고 답한 사람은 18명 중 7명이었어요.</p>
                  <DotGrid survey="palace" total={18} on={ch1.palaceGroupSure.count} label="입장권 요금을 확실히 이해했다고 답한 사람은 18명 중 7명이었어요." />
                  <p className="sub">
                    입장권은 10명부터 단체 요금으로 할인되는데, 화면에는 이 안내가 없어요.
                  </p>
                </>
              ),
            },
          ]}
        />
      </Scene>

      {/* 1-3 */}
      <Scene id="ch1-cafe">
        <Speaker kind="reader" who="시니어 인물 (기대하는 표정)">
          커피 한 잔 시키는 건 좀 쉽겠지?
        </Speaker>
        <p className="scene-lead">
          이번에는 관람을 마치고 쉬어 가는 곳, 카페 키오스크예요. 음료를 고르고 케이크를 더
          담는 순서로 따라가 볼게요.
        </p>
        <Pinned
          alt="카페 키오스크의 고치기 전 화면"
          problems={[
            {
              title: '휠체어 버튼',
              rect: [57, 66, 15, 30],
              shot: { src: 'cafe-before-help.webp', ratio: 348 / 720, alt: '카페 키오스크 첫 화면 구석의 도움 버튼 세 개. 고대비, 휠체어, 돋보기 그림만 있다.' },
              children: (
                <>
                  <SourceTag survey="tour" extra="관찰" />
                  <p>휠체어 그림 버튼이 화면을 낮춰 주는 버튼이라고 맞힌 사람은 18명 중 6명이었어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeWheelchair.count} label="휠체어 그림 버튼이 화면을 낮춰 주는 버튼이라고 맞힌 사람은 18명 중 6명이었어요." />
                  <p className="sub">
                    버튼에 휠체어 그림만 있어서, 7명은 휠체어 사용자 전용 버튼으로 여겼어요. 실제로는 화면이 높아
                    불편한 누구나 누를 수 있는 버튼이에요. 현장에서는 눌러도 화면이 내려오지 않았어요.
                  </p>
                </>
              ),
            },
            {
              title: '메뉴 분류',
              rect: [1, 6.2, 98, 10.4],
              shot: { src: 'cafe-before-menu.webp', ratio: 1286 / 720, alt: '카페 키오스크의 메뉴 화면. 위쪽에 시즌&이벤트, 커피, 젤라또, 음료 등 여덟 갈래 메뉴가 있다.' },
              says: [
                { kind: 'observed', text: '따뜻한 거가 어느 거야?' },
                { kind: 'reader', text: '뭐가 뭔지 메뉴가 눈에 안 들어와.' },
              ],
              children: (
                <>
                  <SourceTag survey="observe" />
                  <p>메뉴가 여덟 갈래로 나뉘어 있지만, 따뜻한 음료와 차가운 음료는 나뉘어 있지 않아요.</p>
                </>
              ),
            },
            {
              title: '옵션 단어',
              rect: [17, 18.5, 28, 11],
              shot: { src: 'cafe-before-option.webp', ratio: 393 / 720, alt: "카페 키오스크 장바구니의 한 줄. 아이스 아메리카노 아래에 '얼음 보통,변경안함,보통'이라고 적혀 있다." },
              children: (
                <>
                  <SourceTag survey="tour" />
                  <p>18명 중 16명이 장바구니의 마지막 '보통'이 무슨 뜻인지 맞히지 못했어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeBotong.count} label="18명 중 16명이 장바구니의 마지막 '보통'이 무슨 뜻인지 맞히지 못했어요." />
                  <p className="sub">
                    커피 진하기(샷 수)가 보통이라는 뜻이에요. 가운데 '변경 안함'은 디카페인으로 바꾸지 않았다는
                    뜻인데, 맞힌 사람이 없었어요.
                  </p>
                </>
              ),
            },
            {
              title: '옵션 버튼 찾기',
              rect: [84, 13.2, 8, 4.2],
              shot: { src: 'cafe-before-cart.webp', ratio: 1286 / 720, alt: '카페 키오스크의 장바구니 화면. 아메리카노 줄 끝에 연필 그림과 X 버튼이 있고, 아래에 닫기 버튼과 결제하기 버튼이 있다.' },
              says: '옵션 변경 어떻게 해야 돼요?',
              children: (
                <>
                  <SourceTag survey="observe" />
                  <p>옵션을 바꾸는 버튼은 글자 없는 연필 그림이고, 지우는 X 버튼 바로 옆에 있어요.</p>
                </>
              ),
            },
            {
              title: '닫기 버튼',
              rect: [1, 68.9, 26, 6],
              says: [{ kind: 'reader', text: "더 시키려는데 왜 '닫기'를 눌러야 해?" }],
              shot: { src: 'cafe-before-cart.webp', ratio: 1286 / 720, alt: '카페 키오스크의 장바구니 화면. 아메리카노 줄 끝에 연필 그림과 X 버튼이 있고, 아래에 닫기 버튼과 결제하기 버튼이 있다.' },
              children: (
                <>
                  <SourceTag survey="tour" />
                  <p>케이크를 더 담으려면 '닫기'를 눌러야 하는데, 18명 중 10명이 고르지 못했어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeClose.count} label="케이크를 더 담으려면 '닫기'를 눌러야 하는데, 18명 중 10명이 고르지 못했어요." />
                  <p className="sub">그중 9명은 연필 그림 버튼을 골랐어요.</p>
                </>
              ),
            },
            {
              title: '직원 부르기',
              says: [{ kind: 'reader', text: '뒤로 갔다가 취소했다가… 그냥 나가야겠다.' }],
              shot: { src: 'cafe-before-help.webp', ratio: 348 / 720, alt: '카페 키오스크의 도움 버튼 세 개. 고대비, 휠체어, 돋보기뿐이고 직원을 부르는 버튼은 없다.' },
              children: (
                <>
                  <SourceTag survey="tour" />
                  <p>18명 중 14명이 평소 카페 키오스크를 사용하다가 직원을 부르고 싶었던 적이 있다고 답했어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeStaff.count} label="18명 중 14명이 평소 카페 키오스크를 사용하다가 직원을 부르고 싶었던 적이 있다고 답했어요." />
                  <p className="sub">꼭 있었으면 하는 기능으로도 '직원 부르는 버튼'을 가장 많이(11명) 골랐어요.</p>
                </>
              ),
            },
          ]}
        />
      </Scene>

      {/* 1-4 */}
      <Scene>
        <p>두 키오스크를 사용해 본 분들에게 "얼마나 어려웠나요?"라고도 물었어요.</p>
        <p className="keyword">쉬웠다고 답한 분들도, 화면 속 문구의 뜻을 물으면 많이 헤맸어요.</p>
        <div className="pair">
        <div className="finding">
          <SourceTag survey="tour" />
          <p>발권이 쉬웠다고 답한 12명 중 11명이 '(야간관람 제외)'의 뜻을 맞히지 못했어요.</p>
          <DotGrid
            survey="tour"
            total={18}
            on={ch1.easyButMissedPalace.count}
            faint={18 - ch1.easyButMissedPalace.of}
            caption="쉬웠다고 답한 12명 가운데"
            label="발권이 쉬웠다고 답한 12명 중 11명이 '(야간관람 제외)'의 뜻을 맞히지 못했어요."
          />
        </div>
        <div className="finding">
          <SourceTag survey="tour" />
          <p>주문이 쉬웠다고 답한 7명 중 6명이 '보통'의 뜻을 맞히지 못했어요.</p>
          <DotGrid
            survey="tour"
            total={18}
            on={ch1.easyButMissedCafe.count}
            faint={18 - ch1.easyButMissedCafe.of}
            caption="쉬웠다고 답한 7명 가운데"
            label="주문이 쉬웠다고 답한 7명 중 6명이 '보통'의 뜻을 맞히지 못했어요."
          />
        </div>
        </div>
        <Speaker kind="reader" who="시니어 인물 (고개를 갸웃하는 모습)">
          그럼 화면을 어떻게 바꾸면 될까?
        </Speaker>
      </Scene>
    </article>
  )
}
