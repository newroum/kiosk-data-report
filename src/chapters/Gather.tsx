import { ChapterBand, NewCopy, Scene } from '../components/parts'

// 모아 보기 (v2 새 구성, 12/21 Rom): v1 2-1의 칩 장면을 줄여 카페 뒤로 옮겼습니다.
// 두 키오스크를 다 본 뒤에 "키오스크는 달라도 고친 방법은 네 가지"로 모읍니다. 리포트의 결론.
// 칩은 고궁·카페 장에서 실제로 멈춘 자리만 넣습니다.
const CHIPS: { name: string; where: '고궁' | '카페'; basket: number }[] = [
  { name: '야간관람 안내', where: '고궁', basket: 0 },
  { name: '옵션 낱말', where: '카페', basket: 0 },
  { name: '수량 버튼', where: '고궁', basket: 1 },
  { name: '휠체어 버튼', where: '카페', basket: 1 },
  { name: '옵션 버튼', where: '카페', basket: 1 },
  { name: '닫기 버튼', where: '카페', basket: 1 },
  { name: '무료 대상 안내', where: '고궁', basket: 2 },
  { name: '단체 요금', where: '고궁', basket: 2 },
  { name: '옵션 고르기', where: '카페', basket: 2 },
  { name: '글자', where: '고궁', basket: 3 },
]
const BASKETS = ['쉬운 우리말로', '버튼에 이름과 할 일을', '알아야 할 것은 먼저, 고를 것은 하나씩', '막히면 바로 도움 기능을']

export function Gather() {
  return (
    <article className="chapter" id="gather">
      <ChapterBand num="4" title="고친 방법은 네 가지">
        <p className="band__lead">
          <NewCopy>두 키오스크에서 고친 자리를 한데 모아 봤어요.</NewCopy>
        </p>
      </ChapterBand>
      <Scene>
        <p className="keyword">
          <NewCopy>키오스크는 달라도, 고친 방법은 네 가지였어요.</NewCopy>
        </p>
        <ol className="baskets">
          {BASKETS.map((b, i) => (
            <li key={b}>
              <h4>
                <span className="method">방법 {i + 1}</span>
                {b}
              </h4>
              <ul className="chips">
                {CHIPS.filter((c) => c.basket === i).map((c) => (
                  <li key={c.name} className={`chip chip--${c.where === '고궁' ? 'palace' : 'cafe'}`}>
                    <small>{c.where}</small>
                    {c.name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Scene>
    </article>
  )
}
