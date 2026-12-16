import { ChapterBand, KioskPart, MethodHead, ProgressSteps, Scene, Speaker } from '../components/parts'
import { Fix, FixRow } from '../components/Fix'

// 2장. 시니어 사용자를 위한 개선
// 문장은 구성안 문서의 '장면별 전문'에서 확정된 것만 옮깁니다. 여기서 고쳐 쓰지 않습니다.
// 여기서부터는 기관 이름 대신 '고궁 키오스크', '카페 키오스크'라고 부릅니다. 결과 숫자는 넣지 않습니다(3장).
const CHIPS: { name: string; where: '고궁' | '카페'; basket: number }[] = [
  { name: '야간관람 안내', where: '고궁', basket: 0 },
  { name: '무료 대상 안내', where: '고궁', basket: 2 },
  { name: '단계 표시', where: '고궁', basket: 1 },
  { name: '글자', where: '고궁', basket: 3 },
  { name: '수량 버튼', where: '고궁', basket: 1 },
  { name: '단체 요금', where: '고궁', basket: 2 },
  { name: '휠체어 버튼', where: '카페', basket: 1 },
  { name: '메뉴 분류', where: '카페', basket: 2 },
  { name: '옵션 단어', where: '카페', basket: 0 },
  { name: '옵션 버튼 찾기', where: '카페', basket: 1 },
  { name: '닫기 버튼', where: '카페', basket: 1 },
  { name: '직원 부르기', where: '카페', basket: 3 },
]
const BASKETS = ['쉬운 우리말로', '버튼에 이름과 할 일을', '알아야 할 것은 먼저, 고를 것은 하나씩', '막히면 바로 도움 기능을']

function Chip({ name, where }: { name: string; where: string }) {
  return (
    <li className={`chip chip--${where === '고궁' ? 'palace' : 'cafe'}`}>
      <small>{where}</small>
      {name}
    </li>
  )
}

export function Chapter2() {
  return (
    <article className="chapter" id="ch2">
      {/* 2-1 */}
      <ChapterBand num="2" title="시니어 사용자를 위한 개선">
        <ProgressSteps current={2} />
      </ChapterBand>
      <Scene>
        <p>1장에서 본 문제는 모두 열두 개였어요.</p>
        <ul className="chips" aria-label="1장에서 본 문제 열두 개">
          {CHIPS.map((c) => (
            <Chip key={c.name} {...c} />
          ))}
        </ul>
        <p className="keyword">열두 가지 불편을 살펴보니, 고칠 방법은 네 가지로 나눌 수 있었어요.</p>
        <ol className="baskets">
          {BASKETS.map((b, i) => (
            <li key={b}>
              <h4>
                <span className="method">방법 {i + 1}</span>
                {b}
              </h4>
              <ul className="chips">
                {CHIPS.filter((c) => c.basket === i).map((c) => (
                  <Chip key={c.name} {...c} />
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="aside-note">
          고친 화면은 저희 팀이 직접 만든 시제품이에요.
        </p>
      </Scene>

      {/* 2-2 */}
      <Scene>
        <MethodHead num={1} title="쉬운 우리말로" drawing="어려운 말이 쉬운 말로 바뀌는 모습" />
        <p className="scene-lead">뜻을 몰라 헤맸던 말과 괄호 속 조건을, 읽으면 바로 알 수 있게 풀어 썼어요.</p>
        <KioskPart kind="palace">
          <FixRow>
            <Fix
              tag="1장 고궁 ① 야간관람 안내"
              prototype
              before={{
                text: '결제 안내 문장 끝에 붙은 파란 글씨 "무인발권기에서는 신용카드 결제만 가능합니다. (야간관람 제외)"',
                img: 'p1-before.webp',
                alt: '고치기 전 화면 위쪽의 결제 안내문. 문장 끝에 파란 글씨로 (야간관람 제외)가 붙어 있다.',
              }}
              after={{
                text: "'현장 구매'와 '사전 예매' 버튼 아래 \"현장 09:00~18:00 카드결제 가능 / 예매 18:00~23:00 예매한 티켓 가능\"",
                img: 'p1-after.webp',
                alt: '고친 화면. 현장은 09:00~18:00에 카드결제 가능, 예매는 18:00~23:00에 예매한 티켓 가능이라고 두 줄로 적혀 있다.',
              }}
            >
              결제 안내에 붙어 있던 괄호를 떼어 내고, 언제 무엇을 할 수 있는지 문장으로 적었어요.
            </Fix>
          </FixRow>
        </KioskPart>
        <KioskPart kind="cafe">
          <FixRow>
            <Fix
              tag="1장 카페 ③ 옵션 단어"
              before={{ text: "장바구니에 '변경 안함 · 보통'", img: 'c3-before.webp', alt: "고치기 전 카페 키오스크 장바구니. 아이스 아메리카노 아래에 '얼음 보통,변경안함,보통'이라고 적혀 있다." }}
              after={{ text: "장바구니에 '따뜻하게 · 크기-특대 · 카페인 있음'", img: 'c3-after-cart.webp', alt: "고친 장바구니의 한 줄. 아메리카노 아래에 '따뜻하게 · 크기-특대 · 카페인 있음'이라고 적혀 있다." }}
            >
              무엇을 골랐는지 그대로 읽히게 적었어요. 가장 큰 컵 이름도 '벤티' 대신 '특대'로 바꿨어요.
            </Fix>
          </FixRow>
        </KioskPart>
      </Scene>

      {/* 2-3 */}
      <Scene>
        <MethodHead num={2} title="버튼에 이름과 할 일을" drawing="이름표가 붙은 버튼" />
        <p className="scene-lead">
          그림이나 숫자만 보고 짐작해야 했던 버튼에는 누르면 무슨 일이 생기는지 적고, 단계 표시는 실제로 거치는 단계와 맞췄어요.
        </p>
        <KioskPart kind="palace">
          <FixRow>
            <Fix
              tag="1장 고궁 ③ 단계 표시"
              prototype
              before={{
                text: "'01 프로그램선택 · 02 회차선택 · 03 관람권선택 · 04 확인 및 결제'",
                img: 'p2-before.webp',
                alt: '고치기 전 화면의 단계 표시. 01 프로그램선택, 02 회차선택, 03 관람권선택, 04 확인 및 결제.',
              }}
              after={{
                text: '실제로 거치는 네 단계(종류 고르기 → 수량 → 결제 → 발권 완료)',
                img: 'p2-after.webp',
                alt: '고친 화면의 단계 표시. 네 단계 가운데 둘째 단계가 켜져 있다.',
              }}
            >
              누를 필요가 없는데 골라야 할 것처럼 보이던 표시를, 실제로 거치는 단계 이름으로 바꿨어요.
            </Fix>
            <Fix
              tag="1장 고궁 ⑤ 수량 버튼"
              prototype
              before={{
                text: "+1 · +2 · +5 · −1, 그리고 숫자만 적힌 '0'(수량 지우기)",
                img: 'p5-before.webp',
                alt: '고치기 전 화면의 수량 버튼. 0, 0, +1, +2, +5, -1이 한 줄로 있다.',
              }}
              after={{ text: '− · + 버튼', img: 'p5-after.webp', alt: '고친 화면의 수량 버튼. 빼기와 더하기 두 개만 있다.' }}
            >
              뜻을 짐작해야 하는 버튼을 없애고, 하나 빼기와 하나 더하기만 남겼어요.
            </Fix>
          </FixRow>
        </KioskPart>
        <KioskPart kind="cafe">
          <FixRow swipe>
            <Fix
              tag="1장 카페 ① 휠체어 버튼"
              before={{ text: '휠체어 그림만 있는 버튼', img: 'c1-before.webp', alt: '고치기 전 카페 키오스크 화면 구석의 도움 버튼 세 개. 고대비, 휠체어, 돋보기 그림만 있고 글자는 없다.' }}
              after={{ text: "기능 줄의 '낮은 화면' 버튼", img: 'c1-after.webp', alt: "고친 화면 아래의 기능 줄. 큰 글씨, 고대비, 낮은 화면, 음성 안내, 직원 부르기, 처음으로 버튼이 이름과 함께 있다." }}
            >
              휠체어 사용자 전용으로 여겨지던 버튼에, 하는 일을 이름으로 붙였어요.
            </Fix>
            <Fix
              tag="1장 카페 ④ 옵션 버튼 찾기"
              before={{ text: 'X 버튼 바로 옆, 글자 없는 연필 그림', img: 'c4-before.webp', alt: '고치기 전 카페 키오스크 장바구니의 한 줄. 가격 옆에 글자 없는 연필 그림과 X 버튼이 붙어 있다.' }}
              after={{ text: "'선택 바꾸기 ›'", img: 'c4-after.webp', alt: "고친 장바구니 화면의 '선택 바꾸기' 버튼." }}
            />
            <Fix
              tag="1장 카페 ⑤ 닫기 버튼"
              before={{ text: "'닫기'", img: 'c5-before.webp', alt: "고치기 전 카페 키오스크 장바구니 아래의 '닫기' 버튼과 결제하기 버튼." }}
              after={{ text: "'메뉴 더 고르기'", img: 'c5-after.webp', alt: "고친 장바구니 화면 아래의 '메뉴 더 고르기' 버튼과 결제 방법 고르기 버튼." }}
            >
              케이크를 더 담으려는 사람이 찾는 말을 그대로 버튼 이름으로 적었어요.
            </Fix>
          </FixRow>
        </KioskPart>
      </Scene>

      {/* 2-4 */}
      <Scene>
        <MethodHead num={3} title="알아야 할 것은 먼저, 고를 것은 하나씩" drawing="하나씩 차례로 놓인 선택지" />
        <p className="scene-lead">꼭 알아야 할 조건은 고르기 전에 알려 주고, 고를 것은 한 화면에 하나씩만 묻게 바꿨어요.</p>
        <KioskPart kind="palace">
          <FixRow>
            <Fix
              tag="1장 고궁 ② 무료 대상 안내"
              prototype
              before={{ text: '무료 입장권을 고르면 마지막에 "매표소로 가세요" 알림 창', say: { kind: 'reader', text: '경로우대는 첫 화면에서 미리 알려 주면 좋을 텐데.' }, img: 'p3-before.webp', alt: "고치기 전 고궁 키오스크의 알림 창을 다시 만든 그림. '무인발권기는 무료티켓만 구입이 불가능합니다. 유인 매표소를 이용 하시기 바랍니다.'라고 적혀 있다." }}
              after={{
                text: "첫 화면의 '무료 입장 대상자인지 궁금하신가요?' 버튼",
                img: 'p3-after.webp',
                alt: "고친 첫 화면의 '무료 입장 대상자인지 궁금하신가요?' 버튼.",
              }}
            >
              입장권을 고르기 전에, 첫 화면에서 무료 입장 대상인지 알아볼 수 있어요.
            </Fix>
            <Fix
              tag="1장 고궁 ⑥ 단체 요금"
              prototype
              before={{
                text: '10명부터 단체 요금으로 할인된다는 안내가 없음',
                img: 'p6-before.webp',
                alt: '고치기 전 화면의 대인 입장권 줄. 3,000원이라고만 적혀 있다.',
              }}
              after={{
                text: '개인/단체 탭, 10명이 되면 단체 요금으로 바꿀지 묻는 알림',
                img: 'p6-after.webp',
                alt: '고친 화면. 개인 관람표와 단체 관람표 탭이 있고, 10명을 고르자 단체 관람표로 바뀌었다.',
              }}
            >
              요금이 바뀌는 순간에, 바꿀지 물어봐요.
            </Fix>
          </FixRow>
        </KioskPart>
        <KioskPart kind="cafe">
          <FixRow>
            <Fix
              tag="1장 카페 ② 메뉴 분류"
              before={{ text: '여덟 갈래 메뉴, 따뜻한 음료와 차가운 음료 구분 없음', img: 'c2-before.webp', alt: '고치기 전 카페 키오스크의 메뉴 갈래. 시즌&이벤트, 커피, 젤라또, 음료, 케이크, 푸드, 베이커리, 디저트&선물세트 여덟 개다.' }}
              after={{
                text: "'전체 · 따뜻한 음료 · 차가운 음료 · 디저트'",
                img: 'c2-after.webp',
                alt: '고친 메뉴 화면의 탭. 전체, 따뜻한 음료, 차가운 음료, 디저트.',
              }}
            >
              사람이 먼저 떠올리는 '따뜻한 것, 차가운 것'으로 메뉴를 나눴어요.
            </Fix>
            <Fix
              tag="1장 카페 ③ 옵션 고르기"
              before={{ text: '크기와 옵션이 한 화면에 글자로만 늘어서 있음', img: 'c3b-before.webp', alt: '고치기 전 카페 키오스크의 옵션 화면. 온도, 크기, 디카페인을 고르는 칸이 그림 없이 글자로만 늘어서 있다.', quote: '그림이라도 있으면' }}
              after={{
                text: '온도 → 크기 → 카페인 → 얼음 순서로 한 화면에 한 가지씩, 보기마다 그림',
                img: 'c3b-after.webp',
                alt: '고친 옵션 화면. 온도를 골라 주세요라는 질문 아래 따뜻하게와 차갑게가 그림과 함께 있다.',
              }}
            >
              한 화면에서는 한 가지만 물어요.
            </Fix>
          </FixRow>
        </KioskPart>
      </Scene>

      {/* 2-5 */}
      <Scene>
        <MethodHead num={4} title="막히면 바로 도움 기능을" drawing="도움 버튼을 누르는 손" />
        <p className="scene-lead">두 키오스크 모두 화면 아래에 이름을 적은 도움 버튼을 두어, 어느 화면에서든 누를 수 있게 했어요.</p>
        <div className="helpbars">
          <p className="tag tag--plain">
            두 키오스크의 도움 버튼 줄<span className="tag__proto">시제품 화면</span>
          </p>
          <figure>
            <figcaption>고궁: 위 '처음으로 · 직원 도움', 아래 '선명하게 · 화면 내리기 · 큰글자 · 음성안내'</figcaption>
            <img src={`${import.meta.env.BASE_URL}img/help-palace-top.webp`} alt="고궁 키오스크 위쪽의 처음으로, 직원 도움 버튼" loading="lazy" />
            <img src={`${import.meta.env.BASE_URL}img/help-palace-bottom.webp`} alt="고궁 키오스크 아래쪽의 선명하게, 화면 내리기, 큰글자, 음성안내 버튼" loading="lazy" />
          </figure>
          <figure>
            <figcaption>카페: 아래 '큰 글씨 · 고대비 · 낮은 화면 · 음성 안내 · 직원 부르기 · 처음으로'</figcaption>
            <img src={`${import.meta.env.BASE_URL}img/c1-after.webp`} alt="카페 키오스크 아래쪽의 큰 글씨, 고대비, 낮은 화면, 음성 안내, 직원 부르기, 처음으로 버튼" loading="lazy" />
          </figure>
        </div>
        <KioskPart kind="palace">
          <FixRow>
            <Fix
              tag="1장 고궁 ④ 글자"
              prototype
              before={{
                text: '입장권 이름과 가격, 설명이 한 줄에 작게',
                img: 'p4-before.webp',
                alt: '고치기 전 화면의 입장권 줄. 대인, 3,000원, 설명이 작은 글씨로 한 줄에 붙어 있다.',
              }}
              after={{
                text: "글자를 키운 입장권 줄 + '큰글자' 버튼",
                img: 'p4-after.webp',
                alt: '고친 화면의 입장권 줄. 개인 관람표, 인당 3,000원이 큰 글씨로 적혀 있다.',
              }}
            >
              처음부터 글자를 키우고, 더 크게 보고 싶으면 '큰글자'를 누르면 돼요.
            </Fix>
          </FixRow>
        </KioskPart>
        <KioskPart kind="cafe">
          <FixRow>
            <Fix
              tag="1장 카페 ⑥ 직원 부르기"
              prototype
              before={{ text: '직원을 부르는 버튼 없음' }}
              after={{
                text: "모든 화면 아래 '직원 부르기'",
                img: 'c6-after.webp',
                alt: "카페 키오스크에서 직원 부르기를 누르면 뜨는 창. 직원을 불러드릴까요? 라고 묻는다.",
              }}
            >
              고궁 키오스크에도 '직원 도움' 버튼을 넣었어요. 누르면 직원이 온다는 알림이 떠요.
            </Fix>
          </FixRow>
        </KioskPart>
        <KioskPart kind="both">
          <FixRow>
            <Fix
              tag="참여자가 바란 것: 음성 안내"
              prototype
              before={{ text: '버튼이 어디 있는지 한 번에 찾기 어렵다며, 말로 알려 주길 바란 분들이 있었어요.', small: '함께투어 18명 중 8명이 음성 안내를 바랐어요', say: { kind: 'answer', text: '버튼마다 뭔지 말로 좀 알려 주지.' } }}
              after={{
                text: '고궁 키오스크는 화면이 바뀔 때마다 음성으로 안내해 주고, 카페 키오스크는 할 일과 버튼 자리를 소리로 알려 주면서 그 버튼에 노란 테두리를 둘러요.',
                img: 'c7-after.webp',
                alt: "음성 안내를 켠 카페 키오스크 장바구니 화면. '메뉴 더 고르기' 버튼에 노란 테두리가 둘려 있다.",
              }}
            >
              "더 담으려면, 메뉴 더 고르기를 눌러 주세요."
            </Fix>
          </FixRow>
        </KioskPart>
        <Speaker kind="reader" who="시니어 인물 (궁금해하는 표정)">
          정말 더 쉬워졌을까?
        </Speaker>
      </Scene>
    </article>
  )
}
