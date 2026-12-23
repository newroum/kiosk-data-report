import { DotGrid } from '../components/DotGrid'
import { FocusScroll } from '../components/FocusScroll'
import { MethodTag } from '../components/Fix'
import { ChapterBand, Finding, Footnote, Scene, Speaker, StageHead } from '../components/parts'
import { ch1, ch3 } from '../data/numbers'

// 카페 키오스크 (v2 새 구성, 12/21 Rom)
// 세 칸: 문제(함께투어) → 개선 → 결과(카페 개선 후 설문).
// 문장은 12/22 문장 편집안(Rom 확정)대로입니다. 본문·각주 합니다체, 말풍선만 말하는 그대로.
// 문제·개선 칸은 고궁과 같은 카드 묶음(Deck) 세 장씩이고, 두 묶음의 순서가 같습니다(12/22 Rom).
//  ① 휠체어 버튼 ② 옵션 낱말('보통' → 한 가지씩 묻기·'특대') ③ 장바구니 버튼(연필 그림·'닫기' → '선택 바꾸기'·'메뉴 더 고르기')
//  - '쉬웠다고 답한 7명 중 6명'은 '보통'과 같은 문항이라 옵션 낱말 카드 안 한 문장으로 넣었습니다.
//  - 문제 칸과 개선 칸은 고정 화면(FocusScroll)입니다(12/22 Rom): 세로로 읽으면 화면이 그 자리로 움직여 크게 보입니다.
//    개선 칸은 문제 칸과 같은 순서로 걷습니다(휠체어 버튼 → 옵션 낱말 → 장바구니의 풀어 쓴 옵션 → '메뉴 더 고르기' → '선택 바꾸기').
//  - 짝 맞추기(12/22 Rom): 검은 점은 막힌 사람, 색 점은 해낸 사람. 문제 칸 문장은 '제대로 파악한 사람은 18명 중 N명에 그쳤습니다'로 쓰고, 점 그림에는 '파악하지 못한 사람'이라고 이름을 붙입니다.
//    옵션 낱말 결과는 문제('보통')와 같은 자리·같은 질문인 '크기-기본' 8명을 먼저 두고, '특대'·'벤티'를 그 아래에 둡니다.
//    '11명 모두 다음에 고를 것을 앎'은 문제 카드에 짝이 없고 스스로 답한 것이라 점 그림 없이 한 줄로만 남겼습니다. 장 끝 맺음 문장은 쓰지 않습니다.
//  - "현장 기기에서는 버튼을 눌러도 화면이 내려오지 않았습니다"는 숙제 장에만 둡니다.
//  - 휠체어 버튼·옵션 낱말의 개선 전 사진은 전체 화면 원본이 없어 해당 자리 사진을 그대로 씁니다.
//  - 결과 칸: 빈 점 그림 장면과 말풍선을 뺐고, 숫자 그림은 점 그림 하나로 통일했습니다.
// 메뉴 분류는 뺐고, 직원 부르기는 맺음말(남은 숙제)에만 둡니다.
// 다시 그린 장바구니 화면(12/22 Rom): 옵션 낱말과 장바구니 버튼이 같은 화면을 씁니다. 원본은 docs/redraw에 있습니다.
const CART = {
  src: 'cafe-before-cart-redraw.webp',
  ratio: 1286 / 720,
  alt: "카페 키오스크의 장바구니 화면을 다시 만든 그림. 아이스 아메리카노 아래에 '얼음 보통,변경안함,보통'이 적혀 있고, 줄 끝에 연필 그림과 X 버튼이, 아래에 닫기 버튼과 결제하기 버튼이 있다.",
}

const CART_AFTER = {
  src: 'cafe-after-cart.webp',
  ratio: 960 / 540,
  alt: "카페 키오스크 시제품의 장바구니 화면. 아메리카노 아래에 '따뜻하게 · 크기-특대 · 카페인 있음'이 적혀 있고, 그 아래에 '선택 바꾸기' 버튼이, 맨 아래에 '메뉴 더 고르기' 버튼이 있다.",
}
// 칸 전체에 바탕색을 깝니다(12/22 Rom, 안 2): 문제 칸은 연한 회색, 개선 칸은 키오스크 색의 연한 면.
const TINT = true

export function Cafe() {
  return (
    <article className="chapter chapter--cafe" id="cafe">
      <ChapterBand num="3" title="카페 키오스크">
        <p className="band__lead">
          커피 한 잔을 주문하는 동안 멈춘 곳과 바꾼 화면, 달라진 점입니다.
        </p>
      </ChapterBand>

      {/* ── 문제 ── */}
      <StageHead current={1} title="커피를 주문하다가 멈춘 곳" id="cafe-problem" />
      <Scene id="ch1-cafe">
        <Speaker kind="reader" who="할아버지 (기대하는 표정)" senior={{ person: 'grandpa', mood: 'hopeful' }}>
          커피 한 잔 시키는 건 좀 쉽겠지?
        </Speaker>
        <p className="scene-lead">
          카페 키오스크는 관람을 마치고 쉬어 가는 곳에 있습니다. 음료를 고르고 케이크를 추가하는 동안 시니어 참여자가 멈춘 세 곳입니다.
        </p>
        <FocusScroll
          tone="before"
          tint={TINT}
          label="카페 키오스크에서 멈춘 곳 세 곳"
          steps={[
            {
              where: '첫 화면',
              title: '휠체어 버튼',
              rect: [57, 66, 15, 30],
              focus: [36, 58, 58, 42],
              shot: { src: 'cafe-before-help.webp', ratio: 348 / 720, alt: '카페 키오스크 첫 화면 구석의 도움 버튼 세 개. 고대비, 휠체어, 돋보기 그림만 있다.' },
              children: (
                <>
                  <p>휠체어 그림 버튼이 화면을 낮추는 버튼이라는 것을 제대로 파악한 사람은 <strong>18명 중 6명</strong>에 그쳤습니다.</p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeWheelchairMissed.count} caption={`파악하지 못한 ${ch1.cafeWheelchairMissed.count}명`} label="휠체어 그림 버튼이 화면을 낮추는 버튼이라는 것을 제대로 파악한 사람은 18명 중 6명에 그쳤습니다. 검은 점 12개는 파악하지 못한 사람입니다." />
                  <p className="sub">
                    버튼에 휠체어 그림만 있어서 7명은 휠체어 사용자 전용 버튼으로 생각했습니다. 실제로는 화면이 높아 불편한 사람이면 누구나 누를 수 있습니다.
                  </p>
                </>
              ),
            },
            {
              where: '장바구니',
              title: '옵션 낱말',
              rect: [13.5, 17.2, 29, 3.2],
              focus: [11, 14.5, 36, 8],
              shot: CART,
              children: (
                <>
                  <p>장바구니 옵션 끝에 적힌 '보통'의 의미를 제대로 파악한 사람은 <strong>18명 중 2명</strong>에 그쳤습니다.</p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeBotong.count} caption={`파악하지 못한 ${ch1.cafeBotong.count}명`} label="장바구니 옵션 끝에 적힌 '보통'의 의미를 제대로 파악한 사람은 18명 중 2명에 그쳤습니다. 검은 점 16개는 파악하지 못한 사람입니다." />
                  <p className="sub">
                    '보통'은 커피 진하기(샷 수)가 보통이라는 뜻입니다. 그 앞의 '변경 안함'은 디카페인으로 바꾸지 않았다는 뜻인데, 맞힌 사람이 없었습니다.
                  </p>
                  <p className="sub">주문이 쉬웠다고 답한 7명 중에서도 의미를 제대로 파악한 사람은 1명에 그쳤습니다.</p>
                </>
              ),
            },
            {
              where: '장바구니',
              title: '장바구니 버튼',
              rect: [1.2, 69, 25.5, 5.7],
              focus: [0, 67.5, 44, 8.5],
              shot: CART,
              says: ["더 시키려는데 왜 '닫기'를 눌러야 해?"],
              children: (
                <>
                  <p>케이크를 추가하려면 '닫기'를 눌러야 하는데, <strong>18명 중 10명</strong>이 이 버튼을 고르지 못했습니다.</p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeClose.count} label="케이크를 추가하려면 '닫기'를 눌러야 하는데, 18명 중 10명이 이 버튼을 고르지 못했습니다." />
                </>
              ),
            },
            {
              where: '장바구니',
              title: '장바구니 버튼',
              cont: true,
              rect: [84.6, 12.8, 6.6, 3.5],
              focus: [60, 10.5, 40, 8],
              shot: CART,
              says: ['옵션 변경 어떻게 해야 돼요?'],
              children: (
                <>
                  <p>그중 <strong>9명</strong>은 연필 그림 버튼을 골랐습니다.</p>
                  <p className="sub">옵션을 바꾸는 버튼은 글자 없이 연필 그림만 있고, 삭제하는 X 버튼 바로 옆에 있습니다.</p>
                </>
              ),
            },
          ]}
        />
      </Scene>

      {/* ── 개선 ── */}
      <StageHead current={2} title="문제가 발견된 세 곳을 이렇게 바꿨습니다" id="cafe-fix" />
      <Scene>
        <FocusScroll
          tone="after"
          tint={TINT}
          label="카페 키오스크의 개선 후 화면 세 곳"
          steps={[
            {
              where: '메뉴 화면',
              title: '휠체어 버튼',
              rect: [27.5, 86, 18, 8.8],
              focus: [4, 84, 66, 12],
              shot: { src: 'cafe-after-low.webp', ratio: 960 / 540, alt: "카페 키오스크 시제품의 메뉴 화면. 아래 기능 줄에서 '낮은 화면'이 켜져 있고, 화면이 아래로 내려와 있다." },
              children: (
                <>
                  <MethodTag>버튼에 이름과 할 일을</MethodTag>
                  <p>휠체어 그림만 있던 버튼에 '낮은 화면'이라는 이름을 붙였습니다.</p>
                </>
              ),
            },
            {
              where: '추가 선택',
              title: '옵션 낱말',
              rect: [9, 24.5, 83, 26.5],
              focus: [16, 29.5, 78, 23],
              shot: { src: 'cafe-after-size.webp', ratio: 960 / 540, alt: '카페 키오스크 시제품의 크기 고르기 화면. 기본, 대, 특대 가운데 특대가 골라져 있다.' },
              children: (
                <>
                  <MethodTag>고를 것은 하나씩 · 쉬운 우리말로</MethodTag>
                  <p>한 화면에서 한 가지만 묻습니다.</p>
                  <p className="sub">가장 큰 컵의 이름은 '벤티'에서 '특대'로 바꿨습니다.</p>
                </>
              ),
            },
            {
              where: '장바구니',
              title: '옵션 낱말',
              cont: true,
              rect: [8.5, 39.2, 49, 3.4],
              focus: [5, 36.5, 56, 9],
              shot: CART_AFTER,
              children: <p>장바구니에는 고른 옵션을 '따뜻하게 · 크기-특대 · 카페인 있음'처럼 풀어서 적었습니다.</p>,
            },
            {
              where: '장바구니',
              title: '장바구니 버튼',
              rect: [5.5, 74.2, 28, 7.6],
              focus: [2, 72.5, 52, 11],
              shot: CART_AFTER,
              children: (
                <>
                  <MethodTag>버튼에 이름과 할 일을</MethodTag>
                  <p>'닫기' 버튼의 이름은 '메뉴 더 고르기'로 바꿨습니다.</p>
                </>
              ),
            },
            {
              where: '장바구니',
              title: '장바구니 버튼',
              cont: true,
              rect: [8.5, 43.4, 83, 5],
              focus: [22, 42, 56, 8],
              shot: CART_AFTER,
              children: <p>연필 그림 버튼은 '선택 바꾸기'라고 적은 버튼으로 바꿨습니다.</p>,
            },
          ]}
        />
        <Speaker kind="reader" who="할아버지 (궁금해하는 표정)" senior={{ person: 'grandpa', mood: 'curious' }}>
          정말 더 쉬워졌을까?
        </Speaker>
      </Scene>

      {/* ── 결과 ── */}
      <StageHead current={3} title="개선 후 달라진 점" id="cafe-result" />
      <Scene>
        <p className="lead">
          개선 후 화면은 시니어 11명이 사용했습니다. 문제를 확인한 18명과는 다른 사람들입니다.
        </p>
        <Footnote>
          2026년 11월, 50~70대 11명이 휴대폰이나 컴퓨터로 개선 후 화면을 사용한 뒤 응답했습니다.
        </Footnote>
      </Scene>

      <Scene>
        <Finding>
          <p><strong>11명 중 6명</strong>이 평소 사용하던 키오스크보다 쉬웠다고 답했습니다. 더 어려웠다고 답한 사람은 없었습니다.</p>
          <DotGrid
            survey="cafe"
            total={11}
            on={ch3.cafeEasier.count}
            label="11명 중 6명이 평소 사용하던 키오스크보다 쉬웠다고 답했습니다. 더 어려웠다고 답한 사람은 없었습니다."
          />
        </Finding>
      </Scene>

      <Scene>
        <h4 className="result-topic">휠체어 버튼</h4>
        <Finding>
          <p>
            <strong>11명 중 7명</strong>이 '낮은 화면' 버튼이 어떤 기능인지 맞혔습니다.
          </p>
          <DotGrid
            survey="cafe"
            total={11}
            on={ch3.cafeLowScreen.count}
            label="11명 중 7명이 '낮은 화면' 버튼이 어떤 기능인지 맞혔습니다."
          />
        </Finding>
      </Scene>

      <Scene id="s3-2c">
        <h4 className="result-topic">옵션 낱말</h4>
        <Finding>
          <p>옵션을 풀어서 적은 장바구니에서는 <strong>11명 중 8명</strong>이 '크기-기본'의 뜻을 맞혔습니다.</p>
          <DotGrid
            survey="cafe"
            total={11}
            on={ch3.cafeSizeBasic.count}
            label="옵션을 풀어서 적은 장바구니에서는 11명 중 8명이 '크기-기본'의 뜻을 맞혔습니다."
          />
        </Finding>
        <Finding>
          <p>'특대'라고 적은 화면에서는 <strong>11명 중 7명</strong>이 가장 큰 컵을 맞혔습니다.</p>
          <p className="sub">같은 11명 중 평소 사용하던 키오스크의 가장 큰 컵 '벤티'를 맞힌 사람은 5명이었습니다.</p>
          <DotGrid
            survey="cafe"
            total={11}
            on={ch3.cafeLargestToday.count}
            caption="개선 후 화면 '특대'"
            label="개선 후 화면에서 가장 큰 컵 '특대'를 맞힌 사람은 11명 중 7명이었습니다."
          />
          <DotGrid
            survey="cafe"
            total={11}
            on={ch3.cafeLargestUsual.count}
            caption="평소 키오스크 '벤티'"
            label="같은 11명 중 평소 사용하던 키오스크의 가장 큰 컵 '벤티'를 맞힌 사람은 5명이었습니다."
          />
          <p className="sub">한 화면에서 한 가지씩 묻는 방식에는 11명 모두 다음에 무엇을 고를지 알 수 있었다고 답했습니다.</p>
        </Finding>
      </Scene>

      <Scene id="s3-3">
        <h4 className="result-topic">장바구니 버튼</h4>
        <Finding>
          <p>
            케이크를 추가하려는 상황에서 <strong>11명 중 7명</strong>이 '메뉴 더 고르기' 버튼을 골랐습니다.
          </p>
          <DotGrid
            survey="cafe"
            total={11}
            on={ch3.cafeAddMore.count}
            label="케이크를 추가하려는 상황에서 11명 중 7명이 '메뉴 더 고르기' 버튼을 골랐습니다."
          />
        </Finding>
      </Scene>
    </article>
  )
}
