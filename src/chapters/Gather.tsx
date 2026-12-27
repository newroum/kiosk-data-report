import { type ReactNode } from 'react'
import { Bridge, ChapterBand, Footnote, Scene } from '../components/parts'
import { CardDeck } from '../story/CardView'
import { useWide } from '../story/StoryView'

// 모아 보기: 고궁과 카페에서 손본 곳을 네 가지 방법으로 묶습니다.
// 12/24 Rom: '알아야 할 것은 먼저'를 뺌. 무료 입장과 단체 요금은 2장에 그대로 있고 여기서는 묶지 않습니다.
// 12/24 Rom: 방법마다 근거를 적되 '권장합니다'를 되풀이하지 않습니다. '도움 기능 버튼'은 방법 2에만 둡니다.
// 12/28 Rom: 카드마다 글 길이를 맞춤. 컴퓨터 카드에서 방법 한 줄, 근거 한 줄과 두 줄, 결과 두 줄입니다. 문구를 고치면 줄 수를 다시 보세요.
// 휴대폰과 태블릿은 넘기는 카드, 컴퓨터는 한눈에 보는 2×2입니다(12/28 Rom이 고름).
//
// 근거(2026-12-24 확인)
//  - 고시: 과기정통부 「장애인·고령자 등의 정보 접근 및 이용 편의 증진을 위한 고시」 별표 5
//    방법 1은 7.h(쉬운 용어), 방법 2는 7.f(기호와 문자), 방법 3은 7.c(단순한 배치), 방법 4는 3.g(글자 높이 7.25mm)
//  - 10mm: 서울디지털재단 「고령층 친화 디지털 접근성 표준」 무인정보단말기 적용가이드(2021) 1-1. 화면에서 자로 잰 크기
//  - 9.8mm: 실제로 잰 값이 아니라 계산한 값. 시제품(cfk-app.vercel.app/kiosk-tour)은 1080×1920, 27인치 기준으로 디자인함(Rom).
//    36px × 0.3113mm(27인치에서 1px) × 0.875(Pretendard 한글의 높이 비율, 가운데값)
type Chip = { name: string; where: '고궁' | '카페' }
type Way = { title: string; chips: Chip[]; rule: ReactNode; why: string[]; result: ReactNode }

// 결과 숫자는 고궁·카페 장에 나온 것만 다시 씁니다.
const WAYS: Way[] = [
  {
    title: '쉬운 우리말로',
    chips: [
      { name: '야간관람 안내', where: '고궁' },
      { name: '옵션 낱말', where: '카페' },
    ],
    rule: <>어려운 말은 <strong>일상에서 쓰는 말</strong>로 바꿉니다.</>,
    why: ['정부 고시도 어려운 외래어는 피하라고 정했습니다.', "그래서 카페에서는 가장 큰 컵의 이름을 '벤티'에서 '특대'로 바꿨습니다."],
    result: <>카페에서 <strong>11명 중 8명</strong>이 풀어서 적은 <span className="nowrap">'크기-기본'</span>의 뜻을 맞혔습니다.</>,
  },
  {
    title: '버튼에 이름과 할 일을',
    chips: [
      { name: '도움 기능 버튼', where: '카페' },
      { name: '장바구니 버튼', where: '카페' },
    ],
    rule: <>그림 옆에는 <strong>글자를 함께</strong> 적습니다.</>,
    why: ['정부 고시도 기호와 문자를 함께 쓰라고 정했습니다.', "카페의 도움 기능 버튼에는 '큰 글씨', '직원 부르기' 같은 이름이 생겼습니다."],
    result: <>카페에서 이름을 붙인 버튼 두 개는 각각 <strong>11명 중 7명</strong>이 맞혔습니다.</>,
  },
  {
    title: '고를 것은 하나씩',
    chips: [{ name: '크기 고르기 화면', where: '카페' }], // 카드 이름은 '옵션 낱말'이지만 방법 1과 겹쳐 보여서 바뀐 화면의 이름으로 적음(12/24)
    rule: <>한 화면에서는 <strong>한 가지만</strong> 묻습니다.</>,
    why: ['화면을 단순하게 두라는 정부 고시와도 맞습니다.', '카페에서는 온도, 크기, 카페인을 한꺼번에 묻지 않고 하나씩 차례로 묻습니다.'],
    result: <>카페에서 <strong>11명 모두</strong> 다음에 무엇을 고를지 알 수 있었다고 답했습니다.</>,
  },
  {
    title: '글자는 크게',
    chips: [{ name: '글자', where: '고궁' }],
    rule: <>가로와 세로 모두 <strong>10mm 이상</strong>이 좋습니다.</>,
    why: ['서울디지털재단이 권하는 글자 크기입니다.', '정부 고시의 최소 높이는 7.25mm이고, 고궁에서 가장 많이 쓴 글자는 계산하면 약 9.8mm입니다.'],
    result: <>고궁에서 글자가 작다는 답이 <strong>18명 중 13명에서 3명</strong>으로 줄었습니다.</>,
  },
]

function WayBody({ way }: { way: Way }) {
  return (
    <>
      <ul className="chips">
        {way.chips.map((c) => (
          <li key={c.name} className={`chip chip--${c.where === '고궁' ? 'palace' : 'cafe'}`}>
            <small>{c.where}</small>
            {c.name}
          </li>
        ))}
      </ul>
      <div className="method__rule">
        <p>{way.rule}</p>
        {way.why.map((t) => (
          <p key={t} className="method__src">
            {t}
          </p>
        ))}
      </div>
      <p className="method__result">{way.result}</p>
    </>
  )
}

function WayDeck() {
  return (
    <div className="story story--ways">
      <CardDeck
        title="개선 방법 네 가지"
        cards={WAYS.map((way, i) => ({
          kind: 'way',
          topic: 0,
          title: way.title,
          face: (
            <>
              <header className="card__head">
                <span className="card__stage">방법 {i + 1}</span>
              </header>
              <h4 className="card__way">{way.title}</h4>
              <WayBody way={way} />
            </>
          ),
        }))}
      />
    </div>
  )
}

export function Gather() {
  const wide = useWide()
  return (
    <article className="chapter" id="gather">
      <ChapterBand num="4" title="개선 방법 네 가지" />
      <Scene>
        <Footnote>결과는 고궁 설문 18명과 카페 설문 11명의 답입니다.</Footnote>
        {wide ? (
          <ol className="methods">
            {WAYS.map((way, i) => (
              <li key={way.title}>
                <h4>
                  <span className="method__num">방법 {i + 1}</span>
                  {way.title}
                </h4>
                <WayBody way={way} />
              </li>
            ))}
          </ol>
        ) : (
          <WayDeck />
        )}
        <Footnote>개선 방법의 근거는 서울디지털재단의 고령층 친화 키오스크 적용가이드(2021)와 과학기술정보통신부 고시의 무인정보단말기 접근성 검증 기준입니다.</Footnote>
      </Scene>

      <Bridge>화면을 바꾼 뒤에도 풀어야 할 숙제가 남았습니다.</Bridge>
    </article>
  )
}
