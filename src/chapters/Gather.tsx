import { type ReactNode } from 'react'
import { Bridge, ChapterBand, Scene } from '../components/parts'
import { CardDeck } from '../story/CardView'
import { useWide } from '../story/StoryView'

// 모아 보기: 고궁과 카페에서 손본 곳을 네 가지 방법으로 묶습니다.
// 12/24 Rom: '알아야 할 것은 먼저'를 뺌. 무료 입장과 단체 요금은 2장에 그대로 있고 여기서는 묶지 않습니다.
// 12/24 Rom: '도움 기능 버튼'은 방법 2에만 둡니다.
// 12/28 Rom: 카드 안에 바꾼 것과 근거를 함께 적고(Rom이 쓴 문구), 카드 아래 각주에서 기준 원문으로 잇습니다. 네 카드의 줄 수를 맞췄으니 문구를 고치면 다시 보세요.
// 고시 별표 5의 항목은 모두 '~해야 한다'라서 '권장'이 아니라 '기준'이라고 적습니다. 10mm는 서울디지털재단이 권하는 크기입니다.
// 휴대폰과 태블릿은 넘기는 카드, 컴퓨터는 한눈에 보는 2×2입니다(12/28 Rom이 고름).
//
// 근거(2026-12-24 확인)
//  - 고시: 과기정통부 「장애인·고령자 등의 정보 접근 및 이용 편의 증진을 위한 고시」 별표 5
//    방법 1은 7.h(쉬운 용어), 방법 2는 7.f(기호와 문자), 방법 3은 7.c(단순한 배치), 방법 4는 3.g(글자 높이 7.25mm)
//  - 10mm: 서울디지털재단 「고령층 친화 디지털 접근성 표준」 무인정보단말기 적용가이드(2021) 1-1. 화면에서 자로 잰 크기
//  - 9.8mm: 실제로 잰 값이 아니라 계산한 값. 시제품(cfk-app.vercel.app/kiosk-tour)은 1080×1920, 27인치 기준으로 디자인함(Rom).
//    36px × 0.3113mm(27인치에서 1px) × 0.875(Pretendard 한글의 높이 비율, 가운데값)
type Chip = { name: string; where: '고궁' | '카페' }
type Way = { title: string; chips: Chip[]; rule: ReactNode; did: ReactNode; result: ReactNode }

// 각주: 카드의 작은 번호를 누르면 아래 각주로 갑니다.
const NOTICE_URL =
  'https://www.law.go.kr/LSW/flDownload.do?flSeq=157698277&flNm=%5B%EB%B3%84%ED%91%9C+5%5D+%EB%AC%B4%EC%9D%B8%EC%A0%95%EB%B3%B4%EB%8B%A8%EB%A7%90%EA%B8%B0+%EC%A0%91%EA%B7%BC%EC%84%B1+%EA%B2%80%EC%A6%9D+%EA%B8%B0%EC%A4%80%28%EC%A0%9C18%EC%A1%B0%EC%A0%9C1%ED%95%AD+%EA%B4%80%EB%A0%A8%29&bylClsCd=200201'
const GUIDE_URL = 'https://www.khan.co.kr/kh_storytelling/2022/kiosk_quiz/data/kiosk_guide.pdf'

function Ref({ n }: { n: 1 | 2 }) {
  return (
    <sup className="ref">
      <a href={`#way-note-${n}`} aria-label={`각주 ${n}`}>{n}</a>
    </sup>
  )
}

// 결과 숫자는 고궁·카페 장에 나온 것만 다시 씁니다.
const WAYS: Way[] = [
  {
    title: '쉬운 우리말로',
    chips: [
      { name: '야간관람 안내', where: '고궁' },
      { name: '옵션 낱말', where: '카페' },
    ],
    rule: <>낯선 용어는 <strong>쉬운 말</strong>로 풀어 씁니다.</>,
    did: <>'벤티'를 '특대'로 바꾼 것처럼, 어려운 외래어를 피하라는 과기정통부 접근성 고시의 기준을 반영했습니다.<Ref n={1} /></>,
    result: <>카페에서 <strong>11명 중 8명</strong>이 풀어서 적은 <span className="nowrap">'크기-기본'</span>의 뜻을 맞혔습니다.</>,
  },
  {
    title: '버튼에 이름과 할 일을',
    chips: [
      { name: '도움 기능 버튼', where: '카페' },
      { name: '장바구니 버튼', where: '카페' },
    ],
    rule: <>아이콘 옆에 <strong>알기 쉬운 이름</strong>을 붙입니다.</>,
    did: <>연필 아이콘을 '선택 바꾸기'로 바꾼 것처럼, 기호와 문자를 함께 두라는 정부 고시 기준을 따랐습니다.<Ref n={1} /></>,
    result: <>카페에서 이름을 붙인 버튼 두 개는 각각 <strong>11명 중 7명</strong>이 맞혔습니다.</>,
  },
  {
    title: '고를 것은 하나씩',
    chips: [{ name: '크기 고르기 화면', where: '카페' }], // 카드 이름은 '옵션 낱말'이지만 방법 1과 겹쳐 보여서 바뀐 화면의 이름으로 적음(12/24)
    rule: <>한 화면에서는 <strong>하나만</strong> 고르게 합니다.</>,
    did: <>온도·크기·카페인 순으로 단계를 나눠, 화면을 단순하게 배치하라는 정부 고시 기준을 반영했습니다.<Ref n={1} /></>,
    result: <>카페에서 <strong>11명 모두</strong> 다음에 무엇을 고를지 알 수 있었다고 답했습니다.</>,
  },
  {
    title: '글자는 크게',
    chips: [{ name: '글자', where: '고궁' }],
    rule: <>가로·세로 모두 <strong>10mm 이상</strong>을 권장합니다.</>,
    did: <>정부 고시의 최소 높이(7.25mm)<Ref n={1} />보다 여유 있게 잡은 서울디지털재단 기준을 참고했습니다.<Ref n={2} /></>,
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
        <p className="method__did">{way.did}</p>
      </div>
      <p className="method__result">{way.result}</p>
    </>
  )
}

function WayDeck() {
  return (
    <div className="story story--ways">
      <CardDeck
        title="개선 방법"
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
      <ChapterBand num="4" title="개선 방법" />
      <Scene>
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
        <ol className="notes" aria-label="각주">
          <li id="way-note-1">
            과학기술정보통신부 고시 「장애인·고령자 등의 정보 접근 및 이용 편의 증진을 위한 고시」 별표 5{' '}
            <a href={NOTICE_URL} target="_blank" rel="noreferrer">무인정보단말기 접근성 검증 기준</a>. 방법 1은 7.h, 방법 2는 7.f, 방법 3은 7.c, 방법 4는 3.g 항목입니다.
          </li>
          <li id="way-note-2">
            서울디지털재단 「고령층 친화 디지털 접근성 표준」{' '}
            <a href={GUIDE_URL} target="_blank" rel="noreferrer">무인정보단말기(키오스크) 적용가이드(2021)</a>. 1-1 항목입니다.
          </li>
        </ol>
      </Scene>

      <Bridge>화면을 바꾼 뒤에도 풀어야 할 숙제가 남았습니다.</Bridge>
    </article>
  )
}
