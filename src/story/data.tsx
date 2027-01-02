import { HelpButtons } from './HelpButtons'
import { ch1, ch3, quiz, surveys } from '../data/numbers'
import type { Ask, Dots, Shot, Story, Topic } from './types'

// 고궁·카페·퀴즈의 내용을 주제별로 묶은 자료. 휴대폰과 태블릿의 카드, 컴퓨터의 퀴즈 단계가 씁니다. 컴퓨터의 고궁·카페는 compare.tsx에 있습니다.
// 문장과 숫자는 v2의 확정 문장 그대로입니다. 점은 늘 좋아진 쪽(이해했거나 불편을 고르지 않은 사람)을 채웁니다(12/23 저녁 Rom).
// 숫자 규칙과 근거는 chapters/Palace.tsx, chapters/Cafe.tsx의 머리말에 있습니다.
const tour = (on: number, label: string, got = true): Dots => ({ survey: 'tour', total: 18, on, got, label })
const palace = (on: number, label: string, more: Partial<Dots> = {}): Dots => ({ survey: 'palace', total: 18, on, label, ...more })
const cafe = (on: number, label: string, caption?: string): Dots => ({ survey: 'cafe', total: 11, on, label, caption })
// 고칠 점을 고르는 문항이라 '충분하다'는 답이 없습니다. 고르지 않은 사람 = 전체 - 고른 사람 - 무응답
const calm = (q: { count: number; noAnswer: number; total: number }) => q.total - q.count - q.noAnswer

const FULL: Shot = { src: 'palace-before-full.webp', ratio: 1280 / 720, alt: '고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다.' }

export const palaceStory: Story = {
  id: 'palace-story',
  title: '입장권 살 때 어려웠던 점, 이렇게 바꿨습니다',
  unit: '곳',
  topics: [
    {
      title: '야간관람 안내',
      cards: [
        {
          kind: 'before',
          rect: [21.5, 17.2, 25.5, 4],
          focus: [3, 12, 64, 10.5],
          shot: FULL,
          says: '야간관람 제외? 밤에는 사용할 수 없다는 건가?',
          line: <>'(야간관람 제외)'의 의미를 제대로 파악한 사람은 <strong>18명 중 2명</strong>에 그쳤습니다.</>,
          dots: tour(ch1.palaceNightKnown.count, "'(야간관람 제외)'의 의미를 제대로 파악한 사람은 18명 중 2명에 그쳤습니다."),
          sub: [
            '야간관람 입장권은 키오스크에서 살 수 없고, 미리 예매한 입장권만 발권할 수 있다는 뜻입니다.',
            '발권이 쉬웠다고 답한 12명 중에서도 의미를 제대로 파악한 사람은 1명에 그쳤습니다.',
          ],
        },
        {
          kind: 'after',
          rect: [6, 63, 88, 9],
          focus: [5, 62, 60, 10.5],
          shot: { src: 'palace-after-ticket-type.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 입장권 종류 화면. 현장 구매와 사전 예매 버튼 아래에 '현장 09:00~18:00에 카드결제 가능', '예매 18:00~23:00에 예매한 티켓 가능'이 적혀 있다." },
          method: '쉬운 우리말로',
          line: "결제 안내 끝에 붙어 있던 '(야간관람 제외)'를 빼고, 언제 무엇을 할 수 있는지 문장으로 적었습니다.",
        },
        {
          kind: 'result',
          line: <>야간관람 이용 방법을 맞힌 사람은 대부분 설명을 함께 들은 사람이었습니다. 설명을 들은 <strong>12명 중에서는 10명</strong>이, 설명 없이 답한 <strong>6명 중에서는 1명</strong>이 맞혔습니다.</>,
          dots: [
            { survey: 'palace', total: ch3.palaceNightTold.total, on: ch3.palaceNightTold.count, caption: '설명을 들은 12명', label: '야간관람 설명을 들은 12명 중에서는 10명이 맞혔습니다.' },
            { survey: 'palace', total: ch3.palaceNightUntold.total, on: ch3.palaceNightUntold.count, caption: '설명 없이 답한 6명', label: '설명 없이 답한 6명 중에서는 1명이 맞혔습니다.' },
          ],
        },
      ],
    },
    {
      title: '무료 입장 대상 안내',
      cards: [
        {
          kind: 'before',
          rect: [18, 40.5, 64, 15.5],
          focus: [14, 38, 72, 20.5],
          shot: { src: 'palace-before-free.webp', ratio: 1280 / 720, alt: "개선 전 고궁 키오스크 화면 위에 알림 창이 뜬 모습을 다시 만든 그림. 알림 창에 '무인발권기는 무료티켓만 구입이 불가능합니다. 유인 매표소를 이용 하시기 바랍니다.'라고 적혀 있다." },
          says: '경로우대는 첫 화면에서 미리 알려 주면 좋을 텐데.',
          line: <>무료 입장 대상을 정확히 고른 사람은 <strong>18명 중 5명</strong>에 그쳤습니다.</>,
          dots: tour(ch1.palaceFreeKnown.count, '무료 입장 대상을 정확히 고른 사람은 18명 중 5명에 그쳤습니다.'),
          sub: ['무료 입장권은 키오스크에서 발권할 수 없습니다. 그런데 이 사실은 입장권을 고른 뒤에야 알림 창으로 알려 줍니다.'],
        },
        {
          kind: 'after',
          rect: [20, 70.5, 60, 4.8],
          focus: [16, 67, 68, 11],
          shot: { src: 'palace-after-home.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 첫 화면. '시작하기' 버튼 아래에 '무료 입장 대상자인지 궁금하신가요?' 버튼이 있다." },
          line: '입장권을 고르기 전, 첫 화면에서 무료 입장 대상인지 확인할 수 있습니다.',
        },
        {
          kind: 'result',
          line: <><strong>18명 중 9명</strong>이 무료 입장 조건을 명확히 이해하게 됐다고 답했습니다.</>,
          dots: [palace(ch3.palaceFreeClear.count, '18명 중 9명이 무료 입장 조건을 명확히 이해하게 됐다고 답했습니다.')],
        },
      ],
    },
    {
      title: '글자',
      cards: [
        {
          kind: 'before',
          rect: [7.5, 52.5, 47, 6],
          focus: [6, 51, 50, 9],
          shot: FULL,
          says: '글자가 작아서 읽기가 힘들어…',
          line: '입장권 이름과 가격, 설명이 한 줄에 작은 글자로 붙어 있습니다.',
        },
        {
          kind: 'after',
          rect: [49.5, 92.5, 24, 7],
          focus: [36, 91, 52, 9],
          shot: { src: 'palace-after-bigtext.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 수량 선택 화면. 아래 도움 버튼 줄에서 '큰글자'가 켜져 있다." },
          method: '글자는 크게',
          line: "기본 글자를 키웠고, 더 크게 보려면 '큰글자' 버튼을 누르면 됩니다.",
        },
        {
          kind: 'result',
          line: <>개선 전 화면에서 글자를 키워 달라고 고르지 않은 사람은 <strong>18명 중 4명</strong>이었습니다. 개선 후 화면에서 글자가 아직 작다고 고르지 않은 사람은 <strong>14명</strong>으로 늘었습니다.</>,
          dots: [
            palace(calm(ch3.palaceTextBefore), '개선 전 화면에서 글자를 키워 달라고 고르지 않은 사람은 18명 중 4명이었습니다. 1명은 응답하지 않았습니다.', { none: ch3.palaceTextBefore.noAnswer, caption: '개선 전 화면 사용 후' }),
            palace(calm(ch3.palaceTextAfter), '개선 후 화면에서 글자가 아직 작다고 고르지 않은 사람은 18명 중 14명이었습니다. 1명은 응답하지 않았습니다.', { none: ch3.palaceTextAfter.noAnswer, caption: '개선 후 화면 사용 후' }),
          ],
          note: '회색 점은 답하지 않은 사람입니다.',
        },
      ],
    },
    {
      title: '단체 요금',
      cards: [
        {
          kind: 'before',
          rect: [7.5, 52, 84.5, 22.5],
          focus: [5, 51, 90, 24.5],
          shot: FULL,
          says: '단체로 오면 할인된다고 처음부터 알려 줘야지.',
          line: '10명부터 단체 요금으로 할인된다는 안내가 화면 어디에도 없습니다.',
          sub: ['18명 중 3명이 단체 할인 안내가 없거나 부족하다고 설문에 직접 적었습니다.'],
        },
        {
          kind: 'after',
          rect: [12, 37.1, 76, 25.8],
          focus: [8, 35, 84, 30],
          shot: { src: 'palace-after-group-modal.webp', ratio: 1920 / 1080, alt: "고궁 키오스크 시제품의 수량 선택 화면 위에 알림 창이 뜬 모습. '10명이상의 관람객은 단체 관람표로 700원 할인된 가격으로 표를 구매하실 수 있어요. 단체 관람표로 발권하시겠습니까?'라고 묻고, '취소'와 '단체 관람' 버튼이 있다." },
          says: '결제하기 전에 할인된 걸 먼저 보여 주니까 좋다.',
          line: '수량이 10명이 되면 단체 요금으로 바꿀지 묻습니다.',
        },
        {
          kind: 'result',
          line: <>개선 전 화면을 사용한 뒤 단체 요금을 명확히 이해했다고 답한 사람은 <strong>18명 중 7명</strong>이었습니다. 개선 후 화면에서는 <strong>18명 중 17명</strong>이 단체 요금이 10명부터 적용된다는 것을 맞혔습니다.</>,
          dots: [
            palace(ch3.palaceGroupBefore.count, '개선 전 화면을 사용한 뒤 단체 요금을 명확히 이해했다고 답한 사람은 18명 중 7명이었습니다.', { caption: '개선 전 화면: 명확히 이해했다고 답함' }),
            palace(ch3.palaceGroupFrom10.count, '개선 후 화면에서는 18명 중 17명이 단체 요금이 10명부터 적용된다는 것을 맞혔습니다.', { caption: '개선 후 화면: 10명부터인 것을 맞힘' }),
          ],
          sub: ['개선 후 화면에서는 설명을 듣지 않은 온라인 참여자 6명도 모두 맞혔습니다.'],
        },
      ],
    },
    {
      title: '전체 평가',
      cards: [
        {
          kind: 'result',
          line: <><strong>18명 중 14명</strong>이 개선 전보다 편해졌다고 답했습니다.</>,
          dots: [palace(ch3.palaceEasier.count, '18명 중 14명이 개선 전보다 편해졌다고 답했습니다.')],
        },
        {
          kind: 'result',
          line: <>좋아진 점으로는 '화면 구성이 명확해짐'을 고른 사람이 <strong>13명</strong>으로 가장 많았습니다.</>,
          dots: [palace(ch3.palaceClearerLayout.count, "좋아진 점으로 '화면 구성이 명확해짐'을 고른 사람은 18명 중 13명이었습니다.")],
        },
      ],
    },
  ],
}

const CART: Shot = {
  src: 'cafe-before-cart-redraw.webp',
  ratio: 1286 / 720,
  alt: "카페 키오스크의 장바구니 화면을 다시 만든 그림. 아이스 아메리카노 아래에 '얼음 보통,변경안함,보통'이 적혀 있고, 줄 끝에 연필 그림과 X 버튼이, 아래에 닫기 버튼과 결제하기 버튼이 있다.",
}
const CART_AFTER: Shot = {
  src: 'cafe-after-cart.webp',
  ratio: 960 / 540,
  alt: "카페 키오스크 시제품의 장바구니 화면. 아메리카노 아래에 '따뜻하게 · 크기-특대 · 카페인 있음'이 적혀 있고, 그 아래에 '선택 바꾸기' 버튼이, 맨 아래에 '메뉴 더 고르기' 버튼이 있다.",
}
const LARGE = "'벤티'만 보고는 가장 큰 컵인지 알기 어려워서 '특대'로 바꿨습니다."
const CART_LINE = "장바구니에는 고른 옵션을 '따뜻하게 · 크기\u2060-\u2060특대 · 카페인 있음'처럼 풀어서 적었습니다."

export const cafeStory: Story = {
  id: 'cafe-story',
  title: '커피 주문할 때 어려웠던 점, 이렇게 바꿨습니다',
  unit: '곳',
  topics: [
    {
      title: '도움 기능 버튼',
      cards: [
        {
          kind: 'before',
          rect: [37.8, 64.2, 53.6, 34.4],
          focus: [35, 58, 60, 42],
          shot: { src: 'cafe-before-help.webp', ratio: 348 / 720, alt: '카페 키오스크 첫 화면 구석의 도움 기능 버튼 세 개. 고대비, 휠체어, 돋보기 그림만 있다. 흐린 사진 위에 글과 버튼을 다시 그렸다.' },
          line: <>휠체어 그림이 화면을 낮추는 버튼인 것을 맞힌 사람은 <strong>18명 중 6명</strong>에 그쳤습니다.</>,
          dots: tour(ch1.cafeWheelchair.count, '휠체어 그림이 화면을 낮추는 버튼인 것을 맞힌 사람은 18명 중 6명에 그쳤습니다.'),
          sub: ['도움 기능 버튼 세 개에 그림만 있고, 어떤 기능인지 이름이 없었습니다.', '화면을 낮추는 휠체어 그림 버튼은 7명이 휠체어 사용자 전용 버튼으로 생각했습니다.'],
        },
        {
          kind: 'after',
          rect: [1.5, 83.3, 97, 11],
          focus: [0, 80, 100, 18],
          shot: { src: 'cafe-after-size.webp', ratio: 960 / 540, alt: '카페 키오스크 시제품의 화면. 아래쪽에 도움 기능 버튼이 두 줄로 있다.' },
          draw: <HelpButtons kind="after" />,
          method: '버튼에 이름과 할 일을',
          line: "그림 옆에 '큰 글씨', '낮은 화면', '직원 부르기'처럼 어떤 기능인지 이름을 적었습니다.",
        },
        {
          kind: 'result',
          line: <>설문에서는 도움 기능 버튼 가운데 '낮은 화면'을 물었습니다. <strong>11명 중 7명</strong>이 어떤 기능인지 맞혔습니다.</>,
          dots: [cafe(ch3.cafeLowScreen.count, "11명 중 7명이 '낮은 화면' 버튼이 어떤 기능인지 맞혔습니다.")],
        },
      ],
    },
    {
      title: '옵션 낱말',
      cards: [
        {
          kind: 'before',
          rect: [13.5, 17.2, 29, 3.2],
          focus: [2, 14.5, 44, 8],
          shot: CART,
          line: <>장바구니 옵션 끝에 적힌 '보통'의 의미를 제대로 파악한 사람은 <strong>18명 중 2명</strong>에 그쳤습니다.</>,
          dots: tour(ch1.cafeBotongKnown.count, "장바구니 옵션 끝에 적힌 '보통'의 의미를 제대로 파악한 사람은 18명 중 2명에 그쳤습니다."),
          sub: [
            "'보통'은 커피 진하기(샷 수)가 보통이라는 뜻입니다. 그 앞의 '변경 안함'은 디카페인으로 바꾸지 않았다는 뜻인데, 맞힌 사람이 없었습니다.",
            '주문이 쉬웠다고 답한 7명 중에서도 의미를 제대로 파악한 사람은 1명에 그쳤습니다.',
          ],
        },
        {
          kind: 'after',
          rect: [4.4, 24.5, 91.2, 26.5],
          focus: [2.6, 26.5, 94.8, 23],
          shot: { src: 'cafe-after-size.webp', ratio: 960 / 540, alt: '카페 키오스크 시제품의 크기 고르기 화면. 기본, 대, 특대 가운데 특대가 골라져 있다.' },
          method: '고를 것은 하나씩 · 쉬운 우리말로',
          says: '하나씩 물어봐 주니까 누르기가 편하더라.',
          line: '한 화면에서 한 가지만 묻습니다.',
          sub: [LARGE],
        },
        { kind: 'after', rect: [8.5, 39.2, 49, 3.4], focus: [5, 36.5, 56, 9], shot: CART_AFTER, line: CART_LINE },
        {
          kind: 'result',
          line: <>옵션을 풀어서 적은 장바구니에서는 <strong>11명 중 8명</strong>이 '크기{'\u2060'}-{'\u2060'}기본'의 뜻을 맞혔습니다.</>,
          dots: [cafe(ch3.cafeSizeBasic.count, "옵션을 풀어서 적은 장바구니에서는 11명 중 8명이 '크기-기본'의 뜻을 맞혔습니다.")],
        },
        {
          kind: 'result',
          line: <>'특대'라고 적은 화면에서는 <strong>11명 중 7명</strong>이 가장 큰 컵을 맞혔습니다. 같은 11명 중 평소 사용하던 키오스크의 가장 큰 컵 '벤티'를 맞힌 사람은 <strong>5명</strong>이었습니다.</>,
          dots: [
            cafe(ch3.cafeLargestToday.count, "개선 후 화면에서 가장 큰 컵 '특대'를 맞힌 사람은 11명 중 7명이었습니다.", "개선 후 화면 '특대'"),
            cafe(ch3.cafeLargestUsual.count, "같은 11명 중 평소 사용하던 키오스크의 가장 큰 컵 '벤티'를 맞힌 사람은 5명이었습니다.", "평소 키오스크 '벤티'"),
          ],
          sub: ['한 화면에서 한 가지씩 묻는 방식에는 11명 모두 다음에 무엇을 고를지 알 수 있었다고 답했습니다.'],
        },
      ],
    },
    {
      title: '장바구니 버튼',
      cards: [
        {
          kind: 'before',
          rect: [1.2, 69, 25.5, 5.7],
          focus: [0, 60, 44, 12],
          shot: CART,
          says: "더 시키려는데 왜 '닫기'를 눌러야 해?",
          line: <>케이크를 추가하려면 '닫기'를 눌러야 하는데, 이 버튼을 고른 사람은 <strong>18명 중 8명</strong>에 그쳤습니다.</>,
          dots: tour(ch1.cafeClosePicked.count, "케이크를 추가하려면 '닫기'를 눌러야 하는데, 이 버튼을 고른 사람은 18명 중 8명에 그쳤습니다."),
        },
        {
          kind: 'before',
          rect: [84.6, 12.8, 6.6, 3.5],
          focus: [60, 10.5, 40, 8],
          shot: CART,
          says: '옵션 변경 어떻게 해야 돼요?',
          aloud: true,
          line: <>고르지 못한 <strong>10명 중 9명</strong>은 연필 그림 버튼을 골랐습니다.</>,
          sub: ['옵션을 바꾸는 버튼은 글자 없이 연필 그림만 있고, 삭제하는 X 버튼 바로 옆에 있습니다.'],
        },
        {
          kind: 'after',
          rect: [5.5, 74.2, 28, 7.6],
          focus: [2, 72.5, 52, 11],
          shot: CART_AFTER,
          method: '버튼에 이름과 할 일을',
          line: "'닫기' 버튼의 이름은 '메뉴 더 고르기'로 바꿨습니다.",
        },
        { kind: 'after', rect: [9.8, 44.4, 80.6, 3.4], focus: [6, 42, 88, 8], shot: CART_AFTER, line: "연필 그림 버튼은 '선택 바꾸기'라고 적은 버튼으로 바꿨습니다." },
        {
          kind: 'result',
          line: <>케이크를 추가하려는 상황에서 <strong>11명 중 7명</strong>이 '메뉴 더 고르기' 버튼을 골랐습니다.</>,
          dots: [cafe(ch3.cafeAddMore.count, "케이크를 추가하려는 상황에서 11명 중 7명이 '메뉴 더 고르기' 버튼을 골랐습니다.")],
        },
      ],
    },
    {
      title: '전체 평가',
      cards: [
        {
          kind: 'result',
          line: <><strong>11명 중 6명</strong>이 평소 사용하던 키오스크보다 쉬웠다고 답했습니다. 더 어려웠다고 답한 사람은 없었습니다.</>,
          dots: [cafe(ch3.cafeEasier.count, '11명 중 6명이 평소 사용하던 키오스크보다 쉬웠다고 답했습니다. 더 어려웠다고 답한 사람은 없었습니다.')],
        },
      ],
    },
  ],
}

const TOTAL = surveys.quiz.total
const missed = (title: string, count: number, headline: string, sub: string, ask?: Ask): Topic => ({
  title,
  cards: [
    {
      kind: 'result',
      label: null, // 본문이 몇 명이 틀렸는지 말하므로 이름표를 두지 않습니다(12/24 Rom)
      line: <><strong>{TOTAL}명 중 {count}명</strong>이 {headline}</>,
      dots: [{ survey: 'quiz', total: TOTAL, on: count, label: `${TOTAL}명 중 ${count}명이 ${headline}` }],
      sub: [sub],
      ask,
    },
  ],
})

// 퀴즈에 실제로 나온 사진, 질문, 보기입니다. 카드 한 줄에 들어가게 질문과 보기의 말을 조금 줄였습니다(12/29 Rom이 준 퀴즈 캡처). 원본 캡처는 프로젝트 공용 폴더의 quiz-source에 있습니다.
// 컵 그림은 작은 것부터 그린 것이라 보기의 순서(스몰, 미디엄, 벤티, 톨)와 다릅니다. 그림에 이름을 붙이지 마세요.
const ASKS = {
  height: { photo: { src: 'quiz-ask-height.webp', size: [930, 432], alt: "키오스크 그림 세 장. 1번은 앞면에 위아래 화살표 버튼이 있는 전시 안내 키오스크다. 2번 카페 키오스크 위에는 휠체어 그림과 '고객 눈높이 맞춤' 안내판이, 3번 티켓 발권기 화면에는 '낮은 OFF, 전체 ON' 버튼이 있다." }, line: '높이 조절 방식이 다른 키오스크는?', options: ['국립현대미술관 전시 안내', '국립극장 1층 카페', '세종문화회관 티켓 발권기'], answer: 0 },
  staff: { photo: { src: 'quiz-ask-staff.webp', size: [930, 432], alt: "키오스크 아래쪽을 다시 그린 그림. 왼쪽은 숫자 키패드, 방향 키, 둥근 금속 버튼이 있는 전체 모습이고, 오른쪽은 둥근 버튼을 크게 본 모습이다. 버튼 아래 이름표에 '호출'이라고만 적혀 있다." }, line: '직원 호출 버튼을 누르면 어떻게 될까요?', options: ['직원이 안내하러 찾아온다', '음성이나 화상으로 직원과 얘기한다'], answer: 0 },
  zoom: { photo: { src: 'quiz-ask-zoom.webp', size: [930, 432], alt: "키오스크의 두 버튼을 크게 찍은 사진. 왼쪽은 '가+' 버튼, 오른쪽은 돋보기 그림 아래에 '확대보기'라고 적힌 버튼이다." }, line: '두 버튼의 설명 중 틀린 것은?', options: ['가+: 글자의 크기를 키움', '확대보기: 일부를 돋보기처럼 키움', '가+: 글자의 서체를 바꿈'], answer: 2 },
  cup: { photo: { src: 'quiz-ask-cup.webp', size: [663, 238], alt: "크기가 다른 종이컵 네 개를 작은 것부터 차례로 그린 그림." }, line: '내용량이 가장 큰 컵은 무엇일까요?', options: ['스몰: 작은', '미디엄: 중간의', '벤티: 20온즈의', '톨: 키가 큰'], answer: 2 },
  // 이 문항에는 원래 그림이 없습니다
  words: { line: '외래어의 뜻이 틀린 것은 무엇일까요?', options: ['테이크 아웃: 포장', '투고: 포장', '드라이브 스루: 차량 배달', '딜리버리: 배달', '사이드 메뉴: 곁들임 메뉴', '샷 추가: 더 진한 커피', '디카페인: 카페인 적은 연한 커피'], answer: 2 },
} satisfies Record<string, Ask>

// 카드마다 글의 줄 수를 되도록 맞춥니다(12/29 Rom). 휴대폰 390px에서 결과 카드는 굵은 글 두 줄과 설명 세 줄, 알게 된 점은 세 줄·두 줄·두 줄입니다.
// 퀴즈는 인사이트를 주는 장입니다(12/29 Rom). 화면 고르기는 정답이 없는 선호도 문항이라, 많이 고른 쪽이 정답처럼 읽히지 않게 적습니다(12/29 Rom). 알게 된 점에는 뒤에 나올 개선 화면을 미리 말하지 않고 개선 방향만 적습니다.
export const quizStory: Story = {
  id: 'quiz-story',
  title: '퀴즈 결과와 알게 된 점',
  closing: '버튼의 쓰임을 다르게 아는 경우와, 기기와 매장마다 이름과 방식이 달라 알기 어려운 경우가 함께 드러났습니다.',
  unit: '문항',
  topics: [
    missed('화면 높이 조절', quiz.height, '높이 조절 방식이 다른 키오스크를 고르지 못했습니다.', "정답인 1번은 화살표 버튼으로 기계를 올리고 내립니다. 2번과 3번은 휠체어 그림이나 '낮은 모드' 버튼으로 화면 내용만 내립니다.", ASKS.height),
    missed('직원 호출', quiz.staff, "'직원 호출' 버튼의 쓰임을 다르게 답했습니다.", `오답자 ${quiz.staff}명은 음성·화상 직원 통화 버튼으로 잘못 이해했습니다. 실제 퀴즈 기준은 직원이 직접 찾아오는 방식입니다.`, ASKS.staff),
    missed('확대 버튼', quiz.zoom, "'확대보기'와 '가+' 버튼의 차이를 구별하지 못했습니다.", `틀린 ${quiz.zoom}명 중 ${quiz.zoomRight}명은 '확대보기'의 맞는 설명을 틀렸다고 골랐습니다. '확대보기'는 화면 일부를 돋보기처럼 키우고, '가+'는 글자를 키웁니다.`, ASKS.zoom),
    missed('주문 낱말', quiz.words, '주문 외래어 설명 중 틀린 것을 고르지 못했습니다.', `틀린 ${quiz.words}명 중 ${quiz.wordsToGo}명은 맞는 설명인 '투고(포장)'를 골랐습니다. 정답인 '드라이브 스루'는 배달이 아니라 차에 탄 채 주문하고 받는 방식입니다.`, ASKS.words),
    missed('컵 크기', quiz.cup, '가장 큰 컵을 고르지 못했습니다.', `틀린 ${quiz.cup}명 중 ${quiz.cupTall}명이 '톨'을 가장 큰 컵으로 골랐습니다. '톨'은 '벤티'보다 작은 컵이고, 가장 큰 컵은 '벤티'입니다.`, ASKS.cup),
    {
      title: '알아보기 쉬운 화면',
      poll: true,
      cards: [
        {
          kind: 'pick',
          total: TOTAL,
          label: '선호도',
          line: <strong>제목만 키운 화면을 조금 더 골랐지만, 편한 화면은 사람마다 달랐습니다.</strong>,
          options: [
            { name: '가', count: quiz.pickLess, src: 'quiz-pick-read-a.webp', size: [902, 1185], alt: '가 화면. 아이스 아메리카노 카드와 포장 카드의 제목과 설명이 비슷한 크기의 글자로 빽빽하게 차 있다.' },
            { name: '나', count: quiz.pickMore, src: 'quiz-pick-read-b.webp', size: [902, 1185], alt: '나 화면. 아이스 아메리카노 카드와 포장 카드의 제목은 크고, 설명은 작은 글자로 띄어 놓았다.' },
          ],
          sub: [`정답 없이 더 알아보기 쉬운 쪽을 물었습니다. ${quiz.pickMore}명은 제목만 크게 키운 화면을, ${quiz.pickLess}명은 설명까지 크게 키운 화면을 골랐습니다.`],
          phoneSub: [],
        },
      ],
    },
    {
      title: '오래 멈췄을 때 안내',
      poll: true,
      cards: [
        {
          kind: 'pick',
          total: TOTAL,
          label: '선호도',
          line: <strong>남은 시간을 알려 주는 안내를 고른 사람이 조금 더 많았습니다.</strong>,
          options: [
            { name: '가', count: quiz.pickLess, src: 'quiz-pick-idle-a.webp', size: [1108, 918], alt: "가 화면. '서비스 이용이 없어 홈으로 이동합니다. 이용시간을 연장하시겠습니까?' 아래에 '아니요'와 '네' 버튼이 있다." },
            { name: '나', count: quiz.pickMore, src: 'quiz-pick-idle-b.webp', size: [1108, 918], alt: "나 화면. '아직 주문중이시죠? 30초후 첫 화면으로 돌아갑니다. 어려운 점이 있을 시 직원의 도움을 받아보세요.' 아래에 '직원호출'과 '계속 주문' 버튼이 있다." },
          ],
          sub: [`정답 없이 더 편한 쪽을 물었습니다. ${quiz.pickLess}명은 시간을 늘릴지 묻는 안내를 골랐습니다. 편한 안내도 사람마다 달랐습니다.`],
          phoneSub: [`${quiz.pickLess}명은 시간을 늘릴지 묻는 안내를 골랐습니다. 편한 안내도 사람마다 달랐습니다.`],
        },
      ],
    },
    {
      title: '알게 된 점',
      cards: [
        {
          kind: 'insight',
          title: '기기마다 다른 버튼 이름과 방식을 통일해야 합니다',
          why: `높이 조절은 기기마다 버튼과 방식이 다릅니다. 이 문항은 ${TOTAL}명 중 ${quiz.height}명이 틀렸습니다.`,
          line: '같은 기능에는 어느 기기에서나 같은 이름과 아이콘을 써야 합니다.',
        },
        {
          kind: 'insight',
          title: '버튼만 봐서는 누르면 어떻게 되는지 알기 어렵습니다',
          why: `퀴즈 전에 설명을 보여 줬지만, 직원 호출과 확대 버튼 문항은 ${quiz.staff}명씩 틀렸습니다.`,
          line: '버튼에 이름을 적고, 누르면 무슨 일이 일어나는지도 알려야 합니다.',
        },
        {
          kind: 'insight',
          title: '뜻을 적어 줘도 컵 크기를 비교하기 어렵습니다',
          why: `'톨: 키가 큰'이라고 적어 줬는데도, 틀린 ${quiz.cup}명 중 ${quiz.cupTall}명이 '톨'을 골랐습니다.`,
          line: '뜻만 옮기지 말고, 어느 컵이 더 큰지 바로 알게 적어야 합니다.',
        },
        {
          kind: 'insight',
          title: '매장에서 자주 쓰는 외래어도 뜻을 헷갈리기 쉽습니다',
          why: `주문 낱말을 틀린 ${quiz.words}명 중 ${quiz.cupAndWords}명은 가장 큰 컵도 고르지 못했습니다.`,
          line: '외래어를 그대로 쓰지 말고, 누구나 아는 말로 뜻을 풀어 적어야 합니다.',
        },
      ],
    },
  ],
}
