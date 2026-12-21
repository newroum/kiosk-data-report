import { Crowd } from '../components/Crowd'
import { DotGrid } from '../components/DotGrid'
import { BeforeInset, MethodTag } from '../components/Fix'
import { Pinned } from '../components/Pinned'
import { ChapterBand, Closing, Finding, Footnote, Scene, Speaker, StageHead } from '../components/parts'
import { ch1, ch3 } from '../data/numbers'

// 카페 키오스크 (v2 새 구성, 12/21 Rom)
// 세 칸: 문제(함께투어) → 개선 → 결과(카페 개선 후 설문).
// 문장은 12/22 문장 편집안(Rom 확정)대로입니다. 본문·각주 합니다체, 말풍선만 말하는 그대로.
// 문제 칸의 멈출 자리 세 곳: 휠체어 버튼(주문 전 첫 장면) / 옵션 낱말과 버튼 / 닫기 버튼.
// 메뉴 분류는 뺐고, 직원 부르기는 맺음말(남은 숙제)에만 둡니다.
export function Cafe() {
  return (
    <article className="chapter chapter--cafe" id="cafe">
      <ChapterBand num="3" title="카페 키오스크">
        <p className="band__lead">
          이번에는 커피 한 잔을 주문하는 과정입니다.
        </p>
      </ChapterBand>

      {/* ── 문제 ── */}
      <StageHead current={1} title="커피를 주문하다가 막힌 곳" id="cafe-problem" />
      <Scene id="ch1-cafe">
        <Speaker kind="reader" who="시니어 인물 (기대하는 표정)">
          커피 한 잔 시키는 건 좀 쉽겠지?
        </Speaker>
        <p className="scene-lead">
          카페 키오스크는 관람을 마치고 쉬어 가는 곳에 있습니다. 음료를 고르고 케이크를 추가하는 순서로, 막힌 곳 세 곳을 살펴봅니다.
        </p>
        <Pinned
          alt="카페 키오스크의 개선 전 화면"
          problems={[
            {
              title: '휠체어 버튼',
              rect: [57, 66, 15, 30],
              shot: { src: 'cafe-before-help.webp', ratio: 348 / 720, alt: '카페 키오스크 첫 화면 구석의 도움 버튼 세 개. 고대비, 휠체어, 돋보기 그림만 있다.' },
              children: (
                <>
                  <p>휠체어 그림 버튼이 화면을 낮추는 버튼이라는 것을 맞힌 사람은 18명 중 6명이었습니다.</p>
                  <p className="sub">
                    버튼에 휠체어 그림만 있어서 7명은 휠체어 사용자 전용 버튼으로 생각했습니다. 실제로는 화면이 높아 불편한 사람이면 누구나 누를 수 있습니다. 다만 현장 기기에서는 버튼을 눌러도 화면이 내려오지 않았습니다.
                  </p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeWheelchair.count} label="휠체어 그림 버튼이 화면을 낮추는 버튼이라는 것을 맞힌 사람은 18명 중 6명이었습니다." />
                </>
              ),
            },
            {
              title: '옵션 낱말과 버튼',
              rect: [17, 18.5, 28, 11],
              shot: { src: 'cafe-before-option.webp', ratio: 393 / 720, alt: "카페 키오스크 장바구니의 한 줄. 아이스 아메리카노 아래에 '얼음 보통,변경안함,보통'이라고 적혀 있다." },
              says: '옵션 변경 어떻게 해야 돼요?',
              children: (
                <>
                  <p>18명 중 16명이 장바구니 옵션 끝에 적힌 '보통'의 뜻을 맞히지 못했습니다.</p>
                  <p className="sub">
                    '보통'은 커피 진하기(샷 수)가 보통이라는 뜻입니다. 그 앞의 '변경 안함'은 디카페인으로 바꾸지 않았다는 뜻인데, 맞힌 사람이 없었습니다.
                  </p>
                  <p className="sub">옵션을 바꾸는 버튼은 글자 없이 연필 그림만 있고, 삭제하는 X 버튼 바로 옆에 있습니다.</p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeBotong.count} label="18명 중 16명이 장바구니 옵션 끝에 적힌 '보통'의 뜻을 맞히지 못했습니다." />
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
                  <p>케이크를 추가하려면 '닫기'를 눌러야 하는데, 18명 중 10명이 이 버튼을 고르지 못했습니다.</p>
                  <p className="sub">그중 9명은 연필 그림 버튼을 골랐습니다.</p>
                  <DotGrid survey="tour" total={18} on={ch1.cafeClose.count} label="케이크를 추가하려면 '닫기'를 눌러야 하는데, 18명 중 10명이 이 버튼을 고르지 못했습니다." />
                </>
              ),
            },
          ]}
        />
      </Scene>

      <Scene>
        <p className="keyword">쉬웠다고 답한 사람들도 화면 속 문구의 뜻을 물으면 많이 헤맸습니다.</p>
        <div className="finding">
          <p>주문이 쉬웠다고 답한 7명 중에서도 6명이 '보통'의 뜻을 맞히지 못했습니다.</p>
          <DotGrid
            survey="tour"
            total={18}
            on={ch1.easyButMissedCafe.count}
            faint={18 - ch1.easyButMissedCafe.of}
            caption="쉬웠다고 답한 7명 가운데"
            label="주문이 쉬웠다고 답한 7명 중에서도 6명이 '보통'의 뜻을 맞히지 못했습니다."
          />
        </div>
      </Scene>

      {/* ── 개선 ── */}
      <StageHead current={2} title="문제가 발견된 곳을 이렇게 바꿨습니다" id="cafe-fix" />
      <Scene>
        <Pinned
          tone="fixed"
          alt="카페 키오스크 시제품 화면"
          problems={[
            {
              title: '메뉴 화면: 휠체어 버튼',
              rect: [27.5, 86, 18, 8.8],
              shot: { src: 'cafe-after-low.webp', ratio: 960 / 540, alt: "카페 키오스크 시제품의 메뉴 화면. 아래 기능 줄에서 '낮은 화면'이 켜져 있고, 화면이 아래로 내려와 있다." },
              children: (
                <>
                  <MethodTag>버튼에 이름과 할 일을</MethodTag>
                  <p>휠체어 그림만 있던 버튼에 '낮은 화면'이라는 이름을 붙였습니다.</p>
                  <BeforeInset
                    text="휠체어 그림만 있는 버튼"
                    img="c1-before.webp"
                    alt="개선 전 카페 키오스크 화면 구석의 도움 버튼 세 개. 고대비, 휠체어, 돋보기 그림만 있고 글자는 없다."
                  />
                </>
              ),
            },
            {
              title: '추가 선택: 옵션 고르기',
              rect: [4.5, 24.5, 92, 27],
              shot: { src: 'cafe-after-size.webp', ratio: 960 / 540, alt: '카페 키오스크 시제품의 크기 고르기 화면. 기본, 대, 특대 가운데 특대가 골라져 있다.' },
              children: (
                <>
                  <MethodTag>고를 것은 하나씩 · 쉬운 우리말로</MethodTag>
                  <p>한 화면에서 한 가지만 묻습니다.</p>
                  <p className="sub">가장 큰 컵의 이름은 '벤티'에서 '특대'로 바꿨습니다.</p>
                  <BeforeInset
                    text="크기와 옵션이 한 화면에 글자로만 늘어서 있음"
                    img="c3b-before.webp"
                    alt="개선 전 카페 키오스크의 옵션 화면. 온도, 크기, 디카페인을 고르는 칸이 그림 없이 글자로만 늘어서 있다."
                  />
                </>
              ),
            },
            {
              title: '장바구니: 옵션 낱말과 버튼',
              rect: [8.5, 38.5, 83, 10],
              shot: { src: 'cafe-after-cart.webp', ratio: 960 / 540, alt: "카페 키오스크 시제품의 장바구니 화면. 아메리카노 아래에 '따뜻하게 · 크기-특대 · 카페인 있음'이 적혀 있고, 그 아래에 '선택 바꾸기' 버튼이 있다." },
              children: (
                <>
                  <MethodTag>쉬운 우리말로 · 버튼에 이름과 할 일을</MethodTag>
                  <p>고른 옵션을 '따뜻하게 · 크기-특대 · 카페인 있음'처럼 풀어서 적었습니다.</p>
                  <p className="sub">연필 그림 버튼은 '선택 바꾸기'라고 적은 버튼으로 바꿨습니다.</p>
                  <BeforeInset
                    text="장바구니에 '변경 안함 · 보통', X 버튼 바로 옆에 글자 없는 연필 그림"
                    img="c4-before.webp"
                    alt="개선 전 카페 키오스크 장바구니의 한 줄. 가격 옆에 글자 없는 연필 그림과 X 버튼이 붙어 있다."
                  />
                </>
              ),
            },
            {
              title: '장바구니: 닫기 버튼',
              rect: [5.5, 74, 28, 7.8],
              shot: { src: 'cafe-after-cart.webp', ratio: 960 / 540, alt: "카페 키오스크 시제품의 장바구니 화면. 아래 왼쪽에 '메뉴 더 고르기' 버튼이 있다." },
              children: (
                <>
                  <MethodTag>버튼에 이름과 할 일을</MethodTag>
                  <p>'닫기' 버튼의 이름을 '메뉴 더 고르기'로 바꿨습니다.</p>
                  <BeforeInset
                    text="'닫기'"
                    img="c5-before.webp"
                    alt="개선 전 카페 키오스크 장바구니 아래의 '닫기' 버튼과 결제하기 버튼."
                  />
                </>
              ),
            },
          ]}
        />
        <Speaker kind="reader" who="시니어 인물 (궁금해하는 표정)">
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
        <Crowd
          survey="cafe"
          total={11}
          steps={[
            { text: '카페 키오스크를 사용해 본 11명', groups: [{ label: '카페 키오스크', count: 11, tone: 'off' }] },
            {
              text: '11명 중 6명이 평소 사용하던 키오스크보다 쉬웠다고 답했습니다. 더 어려웠다고 답한 사람은 없었습니다.',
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
      </Scene>

      <Scene>
        <h4 className="result-topic">휠체어 버튼</h4>
        <Finding>
          <p>
            '낮은 화면' 버튼이 어떤 기능인지 맞힌 사람은 11명 중 7명이었습니다.
          </p>
          <DotGrid
            survey="cafe"
            total={11}
            on={ch3.cafeLowScreen.count}
            label="'낮은 화면' 버튼이 어떤 기능인지 맞힌 사람은 11명 중 7명이었습니다."
          />
        </Finding>
      </Scene>

      <Scene id="s3-2c">
        <h4 className="result-topic">옵션 낱말과 버튼</h4>
        <Finding>
          <p>'특대'라고 적은 화면에서는 11명 중 7명이 가장 큰 컵을 맞혔습니다.</p>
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
        </Finding>
        <Finding>
          <p>한 화면에서 한 가지씩 묻자 11명 모두 다음에 무엇을 고를지 알 수 있었다고 답했습니다.</p>
          <p className="sub">7명은 바로 알았고, 4명은 조금 헷갈렸지만 알 수 있었다고 답했습니다.</p>
          <DotGrid
            survey="cafe"
            total={11}
            on={ch3.cafeNextStep.count}
            label="11명 모두 다음에 무엇을 고를지 알 수 있었다고 답했습니다."
          />
        </Finding>
        <Speaker kind="reader" side="right" who="시니어 인물 (편안한 표정)">
          하나씩 물어봐 주니까 누르기가 편하더라.
        </Speaker>
      </Scene>

      <Scene id="s3-3">
        <h4 className="result-topic">닫기 버튼</h4>
        <Finding>
          <p>
            '메뉴 더 고르기'라고 적은 화면에서는 케이크를 추가하려는 상황에서 11명 중 7명이 이 버튼을 골랐습니다.
          </p>
          <DotGrid
            survey="cafe"
            total={11}
            on={ch3.cafeAddMore.count}
            label="케이크를 추가하려는 상황에서 11명 중 7명이 '메뉴 더 고르기' 버튼을 골랐습니다."
          />
        </Finding>
        <Closing>
          카페 키오스크에서는 한 화면에서 한 가지씩 묻는 방식의 결과가 가장 좋았습니다.
        </Closing>
      </Scene>
    </article>
  )
}
