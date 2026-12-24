import { type ReactNode } from 'react'
import { Bridge, ChapterBand, Footnote, Scene } from '../components/parts'

// 모아 보기 (v2 새 구성, 12/21 Rom): v1 2-1의 칩 장면을 줄여 카페 뒤로 옮겼습니다.
// 두 키오스크를 다 본 뒤에 "키오스크는 달라도 개선 방법은 다섯 가지"로 모읍니다. 리포트의 결론.
// 12/22 Rom: 네 가지 → 다섯 가지. 한 묶음에 생각 하나씩 들어가게 '알아야 할 것은 먼저, 고를 것은 하나씩'을 둘로 나눴고,
// 12/23 Rom이 고궁의 수량 버튼을 빼서, '고를 것은 하나씩'에는 카페의 옵션 낱말만 있습니다.
// 12/24 Rom: 방법 5를 '막히면 바로 도움 기능을'에서 '글자는 크게'로 바꾸고 권장 크기를 적음. '도움 기능 버튼'은 방법 2에만 둠.
// 칩은 고궁·카페 장의 카드 이름 그대로입니다. 묶음마다 확인한 결과를 한 줄씩 붙입니다.
const CHIPS: { name: string; where: '고궁' | '카페'; basket: number }[] = [
  { name: '야간관람 안내', where: '고궁', basket: 0 },
  { name: '옵션 낱말', where: '카페', basket: 0 },
  { name: '도움 기능 버튼', where: '카페', basket: 1 },
  { name: '장바구니 버튼', where: '카페', basket: 1 },
  { name: '무료 입장 대상 안내', where: '고궁', basket: 2 },
  { name: '단체 요금', where: '고궁', basket: 2 },
  { name: '크기 고르기 화면', where: '카페', basket: 3 }, // 카드 이름은 '옵션 낱말'이지만 방법 1과 겹쳐 보여서 바뀐 화면의 이름으로 적음(12/24)
  { name: '글자', where: '고궁', basket: 4 },
]
const BASKETS = ['쉬운 우리말로', '버튼에 이름과 할 일을', '알아야 할 것은 먼저', '고를 것은 하나씩', '글자는 크게']
// 숫자는 고궁·카페 장의 결과 칸에 나온 것만 다시 씁니다. 'OO명 중 OO명'만 굵게 해서 숫자가 문장에 묻히지 않게 합니다.
// %와 큰 숫자 판은 쓰지 않습니다(리포트 규칙).
const RESULTS: ReactNode[] = [
  <>카페에서 <strong>11명 중 8명</strong>이 풀어서 적은 <span className="nowrap">'크기-기본'</span>의 뜻을 맞혔습니다.</>,
  <>카페에서 이름을 붙인 버튼 두 개는 각각 <strong>11명 중 7명</strong>이 맞혔습니다.</>,
  <>고궁에서 <strong>18명 중 17명</strong>이 단체 요금이 10명부터 적용된다는 것을 맞혔습니다.</>,
  <>카페에서 <strong>11명 모두</strong> 다음에 무엇을 고를지 알 수 있었다고 답했습니다.</>,
  <>고궁에서 글자가 작다는 답이 <strong>18명 중 13명에서 3명</strong>으로 줄었습니다.</>,
]

// 권장 크기의 근거(2026-12-24 확인)
//  - 9.8mm: 실제로 잰 값이 아니라 계산한 값. 시제품(cfk-app.vercel.app/kiosk-tour)은 1080×1920, 27인치 기준으로 디자인함(Rom).
//    36px × 0.3113mm(27인치에서 1px) × 0.875(Pretendard 한글의 높이 비율, 가운데값)
//  - 10mm: 서울디지털재단 「고령층 친화 디지털 접근성 표준」 무인정보단말기 적용가이드(2021) 1-1. 화면에서 자로 잰 크기
//  - 7.25mm: 과기정통부 「장애인·고령자 등의 정보 접근 및 이용 편의 증진을 위한 고시」 별표 5의 3.g. NIA 자문 결과(2026.11.25)에도 같은 숫자
const SIZE = (
  <div className="method__size">
    <p>글자의 가로와 세로 모두 <strong className="nowrap">10mm 이상</strong>을 권장합니다.</p>
    <p className="method__src">정부 고시의 최소 기준은 글자 높이 7.25mm입니다.</p>
    <p className="method__src">고궁 시제품에서 가장 많이 쓴 글자는 36px이고, 27인치 화면 기준으로 계산하면 높이가 약 9.8mm입니다.</p>
  </div>
)

// 화면(12/22 Rom): 점선 상자를 없애고 '다음에 개선할 것' 목록처럼 가는 줄로만 나눕니다. 칩은 선 없는 연한 회색 면.
export function Gather() {
  return (
    <article className="chapter" id="gather">
      <ChapterBand num="4" title="개선 방법 다섯 가지">
      </ChapterBand>
      <Scene>
        <Footnote>결과는 고궁 설문 18명과 카페 설문 11명의 답입니다.</Footnote>
        <ol className="methods">
          {BASKETS.map((b, i) => (
            <li key={b}>
              <h4>
                <span className="method__num">방법 {i + 1}</span>
                {b}
              </h4>
              <ul className="chips">
                {CHIPS.filter((c) => c.basket === i).map((c) => (
                  <li key={c.name + c.basket} className={`chip chip--${c.where === '고궁' ? 'palace' : 'cafe'}`}>
                    <small>{c.where}</small>
                    {c.name}
                  </li>
                ))}
              </ul>
              {i === 4 && SIZE}
              <p className="method__result">{RESULTS[i]}</p>
            </li>
          ))}
        </ol>
        <Footnote>글자 크기의 출처는 서울디지털재단의 고령층 친화 키오스크 적용가이드(2021)와 과학기술정보통신부 고시의 무인정보단말기 접근성 검증 기준입니다.</Footnote>
      </Scene>

      <Bridge>화면을 바꾼 뒤에도 풀어야 할 숙제가 남았습니다.</Bridge>
    </article>
  )
}
