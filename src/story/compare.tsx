import type { ReactNode } from 'react'
import { ch1, ch3 } from '../data/numbers'
import type { Rect } from './types'

// 컴퓨터(1280px 이상)에서 쓰는 고궁·카페의 개선 전후 비교 카드(12/23 Rom이 정한 규칙).
//  1. 카드는 한 줄에 하나. 왼쪽 칸은 개선 전, 오른쪽 칸은 개선 후이고 숫자, 점 그림, 화면이 모두 자기 칸에 들어갑니다.
//  2. 칸의 맨 위에 '개선 전 N명', '개선 후 N명'을 가장 크게. 분모가 다르면 숫자 옆에 'OO명 중'을 붙입니다.
//  3. 채운 점은 늘 좋아진 쪽(이해했거나 불편을 고르지 않은 사람). 무응답은 회색 점.
//  4. 같은 숫자를 글에서 되풀이하지 않습니다. 점 그림은 전후 비교에만 씁니다.
//  5. 화면은 바뀐 곳만 잘라 칸 폭의 절반 이상으로. 전체 화면은 작은 그림으로 위치만. 흐린 사진은 확대하지 않습니다.
//  6. 장의 색(고궁 라임, 카페 하늘색)은 제목 형광펜, '개선 후' 이름표, 개선 후 채운 점에만.
// 전후에 답한 사람이나 질문이 다르면 note에 적습니다.
export type Side = { count: number; total: number; none?: number; what: string }
export type Cut = { src?: string; ratio: number; rect: Rect; alt: string; cap?: string }
export type Pair = {
  title: string
  head: ReactNode
  before: Side
  after?: Side // 없으면 '개선 후 설문에서 묻지 않음'
  lines: ReactNode[]
  note?: string
  was?: Cut
  now?: Cut[]
  // 연출(12/23 Rom이 보낸 이미지 참고). pop: 바뀐 부분을 화면 앞으로 띄움, link: 버튼과 다음 화면(next)을 점선으로 이음
  stage?: 'pop' | 'link'
  next?: Cut
  // 화면에서 바뀐 곳을 선으로 짚어 옆에 크게 띄움. [개선 전, 개선 후] 한 쌍씩. 카페 카드는 모두 이 틀입니다
  screens?: [Screen, Screen][]
}
export type Screen = {
  src?: string // 없으면(찍어 둔 화면이 없으면) 확대 조각만
  alt?: string
  ratio?: number
  view?: [number, number, number, number] // 화면에서 보여 줄 자리(%)
  items: Call[]
}
export type Call = { title: string; rect?: Rect; under?: boolean; cut?: Cut; shape?: 'text' | 'size' | 'pill' | 'box' | 'dark' | 'word' | 'wheel'; text?: string }
export type Total = { count: number; total: number; what: string; line?: string }
export type Compare = { good: string; pairs: Pair[]; totals: Total[] }

const OTHERS = '개선 전과 후에 답한 사람이 서로 다릅니다.'
const FULL = 1280 / 720
const NEW = 960 / 540
const CART = 'cafe-before-cart-redraw.webp'
const CART_RATIO = 1286 / 720

export const palaceCompare: Compare = {
  good: '이해했거나 불편을 고르지 않은 사람',
  pairs: [
    {
      title: '글자',
      head: <>기본 글자를 키우고, 더 크게 볼 수 있는 <mark>'큰글자' 버튼</mark>을 두었습니다</>,
      // 고칠 점을 고르는 문항이라 '충분하다'는 답이 없습니다. 고르지 않은 사람 = 전체 - 고른 사람 - 무응답
      before: { count: ch3.palaceTextBefore.total - ch3.palaceTextBefore.count - ch3.palaceTextBefore.noAnswer, total: 18, none: ch3.palaceTextBefore.noAnswer, what: "'글자 크기를 크게 볼 수 있으면 좋겠다'를 고르지 않은 사람" },
      after: { count: ch3.palaceTextAfter.total - ch3.palaceTextAfter.count - ch3.palaceTextAfter.noAnswer, total: 18, none: ch3.palaceTextAfter.noAnswer, what: "'아직도 글자 크기가 작다'를 고르지 않은 사람" },
      lines: ['개선 전에는 입장권 이름과 가격, 설명이 한 줄에 작은 글자로 붙어 있었습니다.'],
      note: '글자가 아직 작다고 고른 사람도 남아 있습니다.',
      was: { src: 'palace-before-full.webp', ratio: FULL, rect: [6, 51.5, 64, 16.5], alt: '개선 전 화면의 입장권 목록. 이름과 가격, 설명이 작은 글자로 적혀 있다.' },
      now: [{ src: 'palace-after-group.webp', ratio: NEW, rect: [6, 37.5, 64, 16.5], alt: '개선 후 화면의 관람표 목록. 이름과 가격이 큰 글자로 적혀 있다.' }],
    },
    {
      title: '야간관람 안내',
      head: <>'(야간관람 제외)' 대신 <mark>언제 무엇을 할 수 있는지</mark> 문장으로 적었습니다</>,
      before: { count: ch1.palaceNightKnown.count, total: ch1.palaceNightKnown.total, what: "'(야간관람 제외)'의 뜻을 맞힌 사람" },
      after: { count: ch3.palaceNightTold.count, total: ch3.palaceNightTold.total, what: '설명을 듣고 답한 사람 중 야간관람 이용 방법을 맞힌 사람' },
      lines: [`설명 없이 답한 ${ch3.palaceNightUntold.total}명 중에서는 ${ch3.palaceNightUntold.count}명만 맞혔습니다.`],
      note: OTHERS,
      was: { src: 'palace-before-full.webp', ratio: FULL, rect: [3, 12.5, 92, 12], alt: "개선 전 화면의 안내문. 결제 안내 끝에 '(야간관람 제외)'가 작게 붙어 있다." },
      now: [{ src: 'palace-after-ticket-type.webp', ratio: NEW, rect: [5, 62, 64, 11], alt: "개선 후 화면의 안내. '현장 09:00~18:00에 카드결제 가능', '예매 18:00~23:00에 예매한 티켓 가능'이 적혀 있다." }],
    },
    {
      title: '수량 버튼',
      head: <>뜻을 짐작해야 하는 버튼을 없애고, <mark>하나 빼기와 하나 더하기</mark> 버튼만 남겼습니다</>,
      before: { count: ch1.palaceQty.count, total: ch1.palaceQty.total, what: '입장권 3장을 고르는 버튼 순서 네 가지를 모두 맞힌 사람' },
      lines: ["개선 전의 '0'은 수량을 지우는 버튼이지만 숫자만 적혀 있었습니다."],
      was: { src: 'palace-before-full.webp', ratio: FULL, rect: [50, 51.5, 45, 12], alt: "개선 전 화면의 수량 버튼. '0, +1, +2, +5, -1'이 나란히 있다." },
      now: [{ src: 'palace-after-group.webp', ratio: NEW, rect: [50, 38, 45, 12], alt: '개선 후 화면의 수량 버튼. 빼기와 더하기 버튼만 있다.' }],
    },
    {
      title: '무료 입장 대상 안내',
      head: <>입장권을 고르기 전, <mark>첫 화면에서</mark> 무료 입장 대상인지 확인할 수 있습니다</>,
      before: { count: ch1.palaceFreeKnown.count, total: ch1.palaceFreeKnown.total, what: '무료 입장 대상을 정확히 고른 사람' },
      after: { count: ch3.palaceFreeClear.count, total: ch3.palaceFreeClear.total, what: "무료 입장 조건을 '명확히 이해하게 됐다'고 답한 사람" },
      lines: ['개선 전에는 무료 입장권을 살 수 없다는 사실을 입장권을 고른 뒤에야 알려 주었습니다.'],
      note: '개선 전과 후의 질문과 답한 사람이 서로 다릅니다.',
      was: { src: 'palace-before-free.webp', ratio: FULL, rect: [12, 36, 76, 22], cap: '입장권을 고른 뒤에 알림', alt: "개선 전 화면의 알림 창. '무인발권기는 무료티켓만 구입이 불가능합니다. 유인 매표소를 이용 하시기 바랍니다.'라고 적혀 있다." },
      stage: 'link',
      now: [{ src: 'palace-after-home.webp', ratio: NEW, rect: [19, 69.6, 62, 6.4], cap: '버튼을 누르면 대상자인지 확인할 수 있음', alt: "개선 후 첫 화면. '시작하기' 버튼 아래에 '무료 입장 대상자인지 궁금하신가요?' 버튼이 있다." }],
      next: { src: 'palace-after-free.webp', ratio: NEW, rect: [0, 0, 100, 100], alt: "버튼을 누른 뒤의 화면. '무료 입장 대상자이신가요?'라는 제목 아래에 조건을 고르는 버튼이 있다." },
    },
    {
      title: '단체 요금',
      head: <>수량이 10명이 되면 <mark>단체 요금으로 바꿀지</mark> 묻습니다</>,
      before: { count: ch3.palaceGroupBefore.count, total: ch3.palaceGroupBefore.total, what: "단체 요금을 '명확히 이해했다'고 답한 사람" },
      after: { count: ch3.palaceGroupFrom10.count, total: ch3.palaceGroupFrom10.total, what: '단체 요금이 10명부터인 것을 맞힌 사람' },
      lines: ['설명을 듣지 않은 온라인 참여자도 모두 맞혔습니다.'],
      note: '개선 전과 후의 질문이 서로 다릅니다.',
      was: { src: 'palace-before-full.webp', ratio: FULL, rect: [5, 51.5, 90, 23.5], cap: '할인 안내가 없음', alt: '개선 전 화면의 입장권 목록. 단체 할인 안내가 없다.' },
      stage: 'pop',
      now: [{ src: 'palace-after-group-modal.webp', ratio: NEW, rect: [11.8, 36.9, 76.4, 26.2], cap: '10명이 되면 물어봄', alt: '10명 이상은 단체 관람표로 할인된다고 알리고 단체 관람표로 발권할지 묻는 알림 창.' }],
    },
  ],
  totals: [
    { count: ch3.palaceEasier.count, total: 18, what: '개선 전보다 편해졌다고 답한 사람' },
    { count: ch3.palaceClearerLayout.count, total: 18, what: "좋아진 점으로 '화면 구성이 명확해짐'을 고른 사람" },
  ],
}

export const cafeCompare: Compare = {
  good: '뜻을 맞혔거나 버튼을 맞게 고른 사람',
  pairs: [
    {
      title: '옵션 낱말',
      head: <>한 화면에서 한 가지만 묻고, <mark>고른 옵션은 풀어서</mark> 적었습니다</>,
      before: { count: ch1.cafeBotongKnown.count, total: ch1.cafeBotongKnown.total, what: "장바구니에 적힌 '보통'의 뜻을 맞힌 사람" },
      after: { count: ch3.cafeSizeBasic.count, total: ch3.cafeSizeBasic.total, what: "장바구니에 적힌 '크기\u2060-\u2060기본'의 뜻을 맞힌 사람" },
      lines: [
        "개선 전의 '보통'은 커피 진하기가 보통이라는 뜻이었습니다.",
        `가장 큰 컵의 이름은 '벤티'에서 '특대'로 바꿨습니다. 개선 후 설문에 답한 ${ch3.cafeLargestToday.total}명 중 가장 큰 컵을 맞힌 사람은 '벤티'에서 ${ch3.cafeLargestUsual.count}명, '특대'에서 ${ch3.cafeLargestToday.count}명이었습니다.`,
      ],
      note: OTHERS,
      screens: [
        [
          { src: CART, alt: '카페 키오스크의 장바구니 화면', ratio: CART_RATIO, view: [0, 0, 100, 60], items: [{ title: "'보통'이 무엇의 보통인지 적혀 있지 않았습니다", rect: [12.5, 17, 29, 3.8], cut: { src: CART, ratio: CART_RATIO, rect: [12.9, 17.2, 26.5, 3.6], alt: "'얼음 보통,변경안함,보통'이라고 적힌 옵션" } }] },
          { src: 'cafe-after-cart.webp', alt: '카페 키오스크 시제품의 장바구니 화면', ratio: NEW, view: [0, 0, 100, 60], items: [{ title: '고른 옵션을 풀어서 적었습니다', rect: [7.5, 38.9, 51, 4], shape: 'text', text: '따뜻하게 · 크기\u2060-\u2060특대\u00a0· 카페인\u00a0있음' }] },
        ],
        [
          { items: [{ title: "가장 큰 컵을 '벤티'로 적었습니다", shape: 'word', text: '벤티' }] },
          { src: 'cafe-after-size.webp', alt: '카페 키오스크 시제품의 크기 고르기 화면', ratio: NEW, view: [0, 0, 100, 60], items: [{ title: "한 가지만 묻고, 가장 큰 컵을 '특대'로 적었습니다", rect: [4.5, 24.7, 91, 27], shape: 'size', text: '특대' }] },
        ],
      ],
    },
    {
      title: '장바구니 버튼',
      head: <>'닫기'는 <mark>'메뉴 더 고르기'</mark>로, 연필 그림은 <mark>'선택 바꾸기'</mark>로 바꿨습니다</>,
      before: { count: ch1.cafeClosePicked.count, total: ch1.cafeClosePicked.total, what: "케이크를 추가할 때 '닫기'를 고른 사람" },
      after: { count: ch3.cafeAddMore.count, total: ch3.cafeAddMore.total, what: "케이크를 추가할 때 '메뉴 더 고르기'를 고른 사람" },
      lines: ["개선 전에 '닫기'를 고르지 못한 사람은 대부분 연필 그림 버튼을 골랐습니다."],
      note: OTHERS,
      screens: [
        [
          {
            src: CART,
            alt: '카페 키오스크의 장바구니 화면',
            ratio: CART_RATIO,
            view: [0, 0, 100, 77],
            items: [
              { title: '연필 그림만 있었습니다', rect: [83.8, 12.4, 8, 4.4], under: true, cut: { src: CART, ratio: CART_RATIO, rect: [83.6, 12.6, 14.8, 3.8], alt: '연필 그림 버튼과 삭제하는 X 버튼' } },
              { title: "메뉴를 더 고르려면 '닫기'를 눌러야 했습니다", rect: [1, 68.8, 26, 6], under: true, cut: { src: CART, ratio: CART_RATIO, rect: [0.3, 68.9, 27, 5.8], alt: "'닫기' 버튼" } },
            ],
          },
          {
            src: 'cafe-after-cart.webp',
            alt: '카페 키오스크 시제품의 장바구니 화면',
            ratio: NEW,
            view: [0, 23, 100, 77],
            items: [
              { title: '연필 그림을 글자 버튼으로 바꿨습니다', rect: [9.5, 43.8, 81.2, 4.2], shape: 'pill', text: '선택 바꾸기' },
              { title: "'닫기' 대신 할 일을 적었습니다", rect: [5.8, 74.3, 26.4, 7.2], under: true, shape: 'box', text: '메뉴 더 고르기' },
            ],
          },
        ],
      ],
    },
    {
      title: '휠체어 버튼',
      head: <>휠체어 그림만 있던 버튼에 <mark>'낮은 화면'이라는 이름</mark>을 붙였습니다</>,
      before: { count: ch1.cafeWheelchair.count, total: ch1.cafeWheelchair.total, what: '휠체어 그림이 화면을 낮추는 버튼인 것을 맞힌 사람' },
      after: { count: ch3.cafeLowScreen.count, total: ch3.cafeLowScreen.total, what: "'낮은 화면' 버튼의 기능을 맞힌 사람" },
      lines: ['개선 전에는 휠체어 사용자 전용 버튼으로 생각한 사람도 있었습니다.'],
      note: OTHERS,
      // 개선 전 사진(cafe-before-help.webp)은 늘리면 흐려서 원본보다 작게만 쓰고, 버튼은 다시 그립니다.
      screens: [
        [
          { src: 'cafe-before-help.webp', alt: '카페 키오스크 화면 구석의 도움 버튼 세 개', ratio: 348 / 720, view: [50, 0, 50, 100], items: [{ title: '버튼에 휠체어 그림만 있었습니다', rect: [57.6, 66.5, 14.4, 29], under: true, shape: 'wheel' }] },
          { src: 'cafe-after-low.webp', alt: "카페 키오스크 시제품의 메뉴 화면. 아래 기능 줄에서 '낮은 화면'이 켜져 있다.", ratio: NEW, view: [0, 52, 100, 48], items: [{ title: "'낮은 화면'이라는 이름을 붙였습니다", rect: [27.6, 86.2, 17.6, 8.4], under: true, shape: 'dark', text: '낮은 화면' }] },
        ],
      ],
    },
  ],
  totals: [{ count: ch3.cafeEasier.count, total: 11, what: '평소 사용하던 키오스크보다 쉬웠다고 답한 사람', line: '더 어려웠다고 답한 사람은 없었습니다.' }],
}
