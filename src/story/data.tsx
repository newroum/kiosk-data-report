import { ch1, ch3, quiz, surveys } from '../data/numbers'
import type { Dots, Shot, Story, Topic } from './types'

// 고궁·카페·퀴즈의 내용을 주제별로 묶은 자료. 카드·단계·한 페이지가 같은 자료를 씁니다.
// 문장과 숫자는 v2의 확정 문장 그대로입니다. 새로 쓴 것은 head(큰 제목)뿐이고, 개선 칸의 문장을 줄인 것입니다.
// 숫자 규칙과 근거는 chapters/Palace.tsx, chapters/Cafe.tsx의 머리말에 있습니다.
const tour = (on: number, label: string, got = true): Dots => ({ survey: 'tour', total: 18, on, got, label })
const palace = (on: number, label: string, more: Partial<Dots> = {}): Dots => ({ survey: 'palace', total: 18, on, label, ...more })
const cafe = (on: number, label: string, caption?: string): Dots => ({ survey: 'cafe', total: 11, on, label, caption })

const FULL: Shot = { src: 'palace-before-full.webp', ratio: 1280 / 720, alt: '고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다.' }

export const palaceStory: Story = {
  id: 'palace-story',
  title: '입장권을 사다가 멈춘 곳과 바꾼 화면',
  unit: '곳',
  topics: [
    {
      title: '야간관람 안내',
      head: <>'(야간관람 제외)' 대신 <mark>언제 무엇을 할 수 있는지</mark> 문장으로 적었습니다</>,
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
      head: <>입장권을 고르기 전, <mark>첫 화면에서</mark> 무료 입장 대상인지 확인할 수 있습니다</>,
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
          method: '알아야 할 것은 먼저',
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
      head: <>기본 글자를 키우고, 더 크게 볼 수 있는 <mark>'큰글자' 버튼</mark>을 두었습니다</>,
      cards: [
        {
          kind: 'before',
          rect: [7.5, 52.5, 47, 6],
          focus: [6, 51, 50, 9],
          shot: FULL,
          says: '글자가 작아서 읽기가 힘들어…',
          line: <><strong>18명 중 11명</strong>이 글자가 더 크거나, 더 굵고 읽기 편하면 좋겠다고 답했습니다.</>,
          dots: tour(ch1.palaceTextWish.count, '18명 중 11명이 글자가 더 크거나, 더 굵고 읽기 편하면 좋겠다고 답했습니다.', false),
          sub: ['입장권 이름과 가격, 설명이 한 줄에 작은 글자로 붙어 있습니다.'],
        },
        {
          kind: 'after',
          rect: [49.5, 92.5, 24, 7],
          focus: [36, 91, 52, 9],
          shot: { src: 'palace-after-bigtext.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 수량 선택 화면. 아래 도움 버튼 줄에서 '큰글자'가 켜져 있다." },
          method: '막히면 바로 도움 기능을',
          line: "기본 글자를 키웠고, 더 크게 보려면 '큰글자' 버튼을 누르면 됩니다.",
        },
        {
          kind: 'result',
          line: <>개선 전 화면에서는 <strong>18명 중 13명</strong>이 글자를 키워 달라고 답했습니다. 개선 후 화면에서는 글자가 아직 작다고 답한 사람이 <strong>3명</strong>으로 줄었습니다.</>,
          dots: [
            palace(ch3.palaceTextBefore.count, '개선 전 화면에서는 18명 중 13명이 글자를 키워 달라고 답했습니다. 1명은 응답하지 않았습니다.', { stuck: true, none: ch3.palaceTextBefore.noAnswer, caption: '개선 전 화면 사용 후' }),
            palace(ch3.palaceTextAfter.count, '개선 후 화면에서는 글자가 아직 작다고 답한 사람이 18명 중 3명이었습니다. 1명은 응답하지 않았습니다.', { stuck: true, none: ch3.palaceTextAfter.noAnswer, caption: '개선 후 화면 사용 후' }),
          ],
          note: '검은 점은 글자가 작다고 답한 사람, 회색은 응답하지 않은 사람입니다.',
        },
      ],
    },
    {
      title: '수량 버튼',
      head: <>뜻을 짐작해야 하는 버튼을 없애고, <mark>하나 빼기와 하나 더하기</mark> 버튼만 남겼습니다</>,
      noResult: '수량 버튼은 개선 후 설문에서 묻지 않아 결과가 없습니다.',
      cards: [
        {
          kind: 'before',
          rect: [54, 52.5, 38.5, 6],
          focus: [50, 51, 45, 9],
          shot: FULL,
          says: '세 장 사려면 어떤 걸 눌러야 하지?', // 연출로 넣은 말(12/23 Rom)
          line: <>입장권 3장을 고르는 버튼 순서 네 가지를 모두 맞힌 사람은 <strong>18명 중 2명</strong>에 그쳤습니다.</>,
          dots: tour(ch1.palaceQty.count, '입장권 3장을 고르는 버튼 순서 네 가지를 모두 맞힌 사람은 18명 중 2명에 그쳤습니다.'),
          sub: ["'0' 버튼은 수량을 지우는 버튼이지만 버튼에는 숫자만 적혀 있습니다."],
        },
        {
          kind: 'after',
          rect: [70.5, 42.5, 21, 6],
          focus: [50, 40, 48, 10],
          shot: { src: 'palace-after-group.webp', ratio: 960 / 540, alt: '고궁 키오스크 시제품의 수량 선택 화면. 개인 관람표와 단체 관람표 탭이 있고, 10명을 고르자 단체 관람표로 바뀌었다.' },
          method: '고를 것은 하나씩',
          line: '뜻을 짐작해야 하는 버튼을 없애고, 하나 빼기와 하나 더하기 버튼만 남겼습니다.',
        },
      ],
    },
    {
      title: '단체 요금',
      head: <>수량이 10명이 되면 <mark>단체 요금으로 바꿀지</mark> 묻습니다</>,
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
          method: '알아야 할 것은 먼저',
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
const LARGE = "가장 큰 컵의 이름은 '벤티'에서 '특대'로 바꿨습니다."
const CART_LINE = "장바구니에는 고른 옵션을 '따뜻하게 · 크기\u2060-\u2060특대 · 카페인 있음'처럼 풀어서 적었습니다."

export const cafeStory: Story = {
  id: 'cafe-story',
  title: '커피를 주문하다가 멈춘 곳과 바꾼 화면',
  unit: '곳',
  topics: [
    {
      title: '휠체어 버튼',
      head: <>휠체어 그림만 있던 버튼에 <mark>'낮은 화면'이라는 이름</mark>을 붙였습니다</>,
      cards: [
        {
          kind: 'before',
          rect: [57, 66, 15, 30],
          focus: [36, 58, 58, 42],
          shot: { src: 'cafe-before-help.webp', ratio: 348 / 720, alt: '카페 키오스크 첫 화면 구석의 도움 버튼 세 개. 고대비, 휠체어, 돋보기 그림만 있다.' },
          line: <>휠체어 그림 버튼이 화면을 낮추는 버튼이라는 것을 제대로 파악한 사람은 <strong>18명 중 6명</strong>에 그쳤습니다.</>,
          dots: tour(ch1.cafeWheelchair.count, '휠체어 그림 버튼이 화면을 낮추는 버튼이라는 것을 제대로 파악한 사람은 18명 중 6명에 그쳤습니다.'),
          sub: ['버튼에 휠체어 그림만 있어서 7명은 휠체어 사용자 전용 버튼으로 생각했습니다. 실제로는 화면이 높아 불편한 사람이면 누구나 누를 수 있습니다.'],
        },
        {
          kind: 'after',
          rect: [27.5, 86, 18, 8.8],
          focus: [4, 84, 66, 12],
          shot: { src: 'cafe-after-low.webp', ratio: 960 / 540, alt: "카페 키오스크 시제품의 메뉴 화면. 아래 기능 줄에서 '낮은 화면'이 켜져 있고, 화면이 아래로 내려와 있다." },
          method: '버튼에 이름과 할 일을',
          line: "휠체어 그림만 있던 버튼에 '낮은 화면'이라는 이름을 붙였습니다.",
        },
        {
          kind: 'result',
          line: <><strong>11명 중 7명</strong>이 '낮은 화면' 버튼이 어떤 기능인지 맞혔습니다.</>,
          dots: [cafe(ch3.cafeLowScreen.count, "11명 중 7명이 '낮은 화면' 버튼이 어떤 기능인지 맞혔습니다.")],
        },
      ],
    },
    {
      title: '옵션 낱말',
      head: <><mark>한 화면에서 한 가지만</mark> 묻고, 고른 옵션은 풀어서 적었습니다</>,
      more: [LARGE, CART_LINE],
      cards: [
        {
          kind: 'before',
          rect: [13.5, 17.2, 29, 3.2],
          focus: [11, 14.5, 36, 8],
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
          rect: [9, 24.5, 83, 26.5],
          focus: [16, 29.5, 78, 23],
          shot: { src: 'cafe-after-size.webp', ratio: 960 / 540, alt: '카페 키오스크 시제품의 크기 고르기 화면. 기본, 대, 특대 가운데 특대가 골라져 있다.' },
          method: '고를 것은 하나씩 · 쉬운 우리말로',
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
      head: <>'닫기'는 <mark>'메뉴 더 고르기'</mark>로, 연필 그림은 <mark>'선택 바꾸기'</mark>로 바꿨습니다</>,
      cards: [
        {
          kind: 'before',
          rect: [1.2, 69, 25.5, 5.7],
          focus: [0, 67.5, 44, 8.5],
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
        { kind: 'after', rect: [8.5, 43.4, 83, 5], focus: [22, 42, 56, 8], shot: CART_AFTER, line: "연필 그림 버튼은 '선택 바꾸기'라고 적은 버튼으로 바꿨습니다." },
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
const missed = (title: string, count: number, headline: string, sub: string): Topic => ({
  title,
  cards: [
    {
      kind: 'result',
      label: '틀린 사람',
      line: <><strong>{TOTAL}명 중 {count}명</strong>이 {headline}</>,
      dots: [{ survey: 'quiz', total: TOTAL, on: count, label: `${TOTAL}명 중 ${count}명이 ${headline}` }],
      sub: [sub],
    },
  ],
})

export const quizStory: Story = {
  id: 'quiz-story',
  title: '퀴즈 결과와 알게 된 점',
  closing: '버튼의 쓰임을 다르게 아는 경우와, 기기와 매장마다 이름과 방식이 달라 알기 어려운 경우가 함께 드러났습니다.',
  unit: '문항',
  topics: [
    missed('화면 높이 조절', quiz.height, '높이 조절 방식이 다른 키오스크를 고르지 못했습니다.', '화면만 내려오는 기기도 있고, 기계 전체가 움직이는 기기도 있습니다.'),
    missed('직원 호출', quiz.staff, "'직원 호출' 버튼의 쓰임을 다르게 답했습니다.", `오답 ${quiz.staff}명 모두 음성이나 화상으로 직원과 통화하는 버튼이라고 봤습니다. 퀴즈 기준은 직원이 직접 찾아오는 방식입니다.`),
    missed('주문 낱말', quiz.words, '주문 외래어 설명 중 틀린 것을 고르지 못했습니다.', `틀린 ${quiz.words}명 중 ${quiz.wordsToGo}명은 맞는 설명인 '투고(포장)'를 골랐습니다. 정답인 '드라이브 스루'는 배달이 아니라 차에 탄 채 주문하고 받는 방식입니다.`),
    missed('컵 크기', quiz.cup, '가장 큰 컵을 고르지 못했습니다.', `틀린 ${quiz.cup}명 중 ${quiz.cupTall}명이 '톨'을 가장 큰 컵으로 골랐습니다. 가장 큰 컵은 '벤티'입니다.`),
    {
      title: '알게 된 점',
      cards: [
        {
          kind: 'insight',
          title: '버튼만 봐서는 누르면 어떻게 되는지 알기 어렵습니다',
          why: '화면 높이 조절과 직원 호출은 기기마다 방식이 달랐습니다.',
          method: '버튼에 이름과 할 일을',
          line: "카페 키오스크에서 휠체어 그림만 있던 버튼에 '낮은 화면'이라는 이름을 붙였습니다.",
        },
        {
          kind: 'insight',
          title: '외래어 이름으로는 컵 크기를 비교하기 어렵습니다',
          why: "'톨'과 '벤티' 가운데 어느 쪽이 큰지 이름에 드러나지 않습니다.",
          method: '쉬운 우리말로',
          line: "가장 큰 컵의 이름을 '벤티'에서 '특대'로 바꿨습니다.",
        },
        {
          kind: 'insight',
          title: '주문할 때 쓰는 낱말은 뜻을 풀어 적어야 합니다',
          why: "'투고'나 '드라이브 스루'처럼 매장에서 자주 쓰는 말도 뜻을 헷갈린 사람이 있었습니다.",
          method: '쉬운 우리말로',
          line: "장바구니에 고른 옵션을 '따뜻하게 · 크기\u2060-\u2060특대 · 카페인 있음'처럼 풀어서 적었습니다.",
        },
      ],
    },
  ],
}
