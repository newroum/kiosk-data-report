import { type ReactNode } from 'react'
import { ChapterBand, Footnote, Scene } from '../components/parts'

// 모아 보기 (v2 새 구성, 12/21 Rom): v1 2-1의 칩 장면을 줄여 카페 뒤로 옮겼습니다.
// 두 키오스크를 다 본 뒤에 "키오스크는 달라도 개선 방법은 다섯 가지"로 모읍니다. 리포트의 결론.
// 12/22 Rom: 네 가지 → 다섯 가지. 한 묶음에 생각 하나씩 들어가게 '알아야 할 것은 먼저, 고를 것은 하나씩'을 둘로 나눴고,
// 수량 버튼은 '버튼에 이름과 할 일을'에서 '고를 것은 하나씩'으로 옮겼습니다(이름을 붙인 것이 아니라 버튼을 줄인 것이어서).
// 칩은 고궁·카페 장의 카드 이름 그대로입니다. 묶음마다 확인한 결과를 한 줄씩 붙입니다
// (수량 버튼은 개선 후 설문에 문항이 없어, 같은 묶음의 카페 결과로 닫습니다).
const CHIPS: { name: string; where: '고궁' | '카페'; basket: number }[] = [
  { name: '야간관람 안내', where: '고궁', basket: 0 },
  { name: '옵션 낱말', where: '카페', basket: 0 },
  { name: '휠체어 버튼', where: '카페', basket: 1 },
  { name: '장바구니 버튼', where: '카페', basket: 1 },
  { name: '무료 입장 대상 안내', where: '고궁', basket: 2 },
  { name: '단체 요금', where: '고궁', basket: 2 },
  { name: '수량 버튼', where: '고궁', basket: 3 },
  { name: '옵션 낱말', where: '카페', basket: 3 },
  { name: '글자', where: '고궁', basket: 4 },
  { name: '휠체어 버튼', where: '카페', basket: 4 }, // '낮은 화면'도 도움 기능이라 방법 2와 방법 5 양쪽에 둡니다(12/22 Rom, 다음에 다시 손보기로 함)
]
const BASKETS = ['쉬운 우리말로', '버튼에 이름과 할 일을', '알아야 할 것은 먼저', '고를 것은 하나씩', '막히면 바로 도움 기능을']
// 숫자는 고궁·카페 장의 결과 칸에 나온 것만 다시 씁니다. 'OO명 중 OO명'만 굵게 해서 숫자가 문장에 묻히지 않게 합니다.
// %와 큰 숫자 판은 쓰지 않습니다(리포트 규칙).
const RESULTS: ReactNode[] = [
  <>카페에서 <strong>11명 중 8명</strong>이 풀어서 적은 <span className="nowrap">'크기-기본'</span>의 뜻을 맞혔습니다.</>,
  <>카페에서 이름을 붙인 버튼 두 개는 각각 <strong>11명 중 7명</strong>이 맞혔습니다.</>,
  <>고궁에서 <strong>18명 중 17명</strong>이 단체 요금이 10명부터 적용된다는 것을 맞혔습니다.</>,
  <>카페에서 <strong>11명 모두</strong> 다음에 무엇을 고를지 알 수 있었다고 답했습니다.</>,
  <>고궁에서 글자가 작다는 답이 <strong>18명 중 13명에서 3명</strong>으로 줄었습니다.</>,
]

// 화면(12/22 Rom): 점선 상자를 없애고 '다음에 개선할 것' 목록처럼 가는 줄로만 나눕니다. 칩은 선 없는 연한 회색 면.
export function Gather() {
  return (
    <article className="chapter" id="gather">
      <ChapterBand num="4" title="개선 방법 다섯 가지">
      </ChapterBand>
      <Scene>
        <p className="keyword">
          두 키오스크에서 바꾼 곳을 모으면 다섯 가지 방법으로 정리됩니다.
        </p>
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
              <p className="method__result">{RESULTS[i]}</p>
            </li>
          ))}
        </ol>
      </Scene>
    </article>
  )
}
