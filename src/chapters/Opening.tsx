import { Bars, Grid100 } from '../components/charts'
import { FieldMap } from '../components/FieldMap'
import { Bridge, Notes, Ref, Scene } from '../components/parts'
import { SharedNeeds } from '../components/SharedNeeds'
import { useInView } from '../components/useInView'
import { useRise } from '../components/useRise'
import { ch0, kca, kcaSenior, mohw } from '../data/numbers'

// 시작 파트 (v2 새 구성): 첫 화면 → 시니어가 겪는 불편 → 그래서 시니어부터 → 6.4% 장면 → 현장 11곳 지도 → 1장 퀴즈 (12/24 Rom이 정한 순서).
// 현장 지도와 '시니어부터'는 v1 0장에서 가져왔습니다(12/24 Rom). 고궁과 카페를 골랐다는 문단은 1장 끝, 고궁 바로 앞에 있습니다. '키오스크가 불편했던 사람' 막대는 이미 있으므로 한 번만 둡니다.
// v1 0장의 표지·관람약자 뜻풀이·연표는 대문(프로젝트 소개)이 가져갑니다.
// 숫자와 출처는 v1 0장 그대로이고, 문장만 합니다체로 바꿨습니다. v1에 없던 세 문장(첫 화면 소개, 제목 두 개)은 12/22 Rom이 확인했습니다.
const HOME = 'https://code-for-korea.github.io/barrier-free-kiosk/'

// 6.4%: 점 그림이 보이면 숫자와 점이 함께 서서히 차오릅니다(12/28 Rom).
function TextResizable() {
  const { ref, seen } = useInView<HTMLDivElement>(0.4)
  const shown = useRise(ch0.textResizable, seen)
  return (
    <section className="scene scene--dark" aria-label="키오스크 가운데 글자를 키울 수 있는 기기의 비율">
      <div className="darkstat">
        <div className="darkstat__text">
          {/* 움직이는 숫자는 화면 낭독기가 건너뜁니다. 같은 숫자가 바로 아래 문장에 있습니다 */}
          <p className="darkstat__num" aria-hidden="true">{shown.toFixed(1)}%</p>
          <p className="darkstat__line">
            <span>키오스크 83만 대 가운데</span> <span>글자를 키울 수 있는 기기는 {ch0.textResizable}%뿐입니다.<Ref n={6} /></span>
          </p>
          <Notes
            start={6}
            items={[
              <>
                과학기술정보통신부, 『2025년 키오스크 정보접근성 현황 조사』. 강소현, <a href="https://www.ddaily.co.kr/page/view/2026092716200808219" target="_blank" rel="noreferrer">“키오스크 83만대 돌파했는데…정보접근성은 ‘제자리’”</a>, 디지털데일리, 2026. 9. 27.에서 재인용.
              </>,
            ]}
          />
        </div>
        <Grid100
          gridRef={ref}
          value={shown}
          label={`키오스크 100대 가운데 글자를 키울 수 있는 기기는 ${ch0.textResizable}대꼴입니다.`}
        />
      </div>
    </section>
  )
}

// 기기를 점검한 결과. 점 하나가 키오스크 한 대이고, 채운 점이 문제가 있던 기기입니다.
// 사람에게 물은 조사와 기기를 점검한 조사는 기준이 다르므로 한 그래프에 섞지 않습니다(12/30 Rom).
// 필요한 기능의 이름은 여기서 먼저 말하지 않고 다음 그림에서 보여 줍니다(12/30 Rom: 유도하는 것처럼 보임).
const FOUND: { name: string; count: number }[] = [
  { name: '글자가 기준보다 작은 기기', count: kca.text },
  { name: '점자와 음성 안내가 부족한 기기', count: kca.voice },
  { name: '직원과 전화로만 연결되는 기기', count: kca.hearing },
  { name: '화면이 기준보다 높은 기기', count: kca.height },
  { name: '영어나 외국어로 적힌 기기', count: kca.words },
]
function Evidence() {
  return (
    <ul className="found">
      {FOUND.map((f) => (
        <li key={f.name}>
          <h3>{f.name}</h3>
          <p className="found__num">
            {kca.total}대 중 <strong>{f.count}대</strong>
          </p>
          <div className="found__dots" aria-hidden="true">
            {Array.from({ length: kca.total }, (_, i) => (
              <i key={i} className={i < f.count ? 'is-on' : undefined} />
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Opening() {
  return (
    <article className="chapter chapter--first" id="opening">
      <header className="opening">
        <div>
          <h1 className="opening__title">
            <span>데이터로 보는</span> 모두의&nbsp;키오스크
          </h1>
          <p className="opening__part">제1편 · 공공 문화예술 공간의 시니어</p>
          <p className="opening__lead">
            {/* 12/29 Rom이 정한 시작 문장. 바로 아래 '55세 이상이 훨씬 더 불편해했습니다'가 답이 됩니다 */}
            어느새 일상이 된 키오스크,
            <br />
            정말 모두에게 편할까요?
          </p>
          <p className="opening__home">
            <a className="homelink" href={HOME}>
              프로젝트 소개 보기
            </a>
          </p>
        </div>
      </header>

      <Scene>
        <h2 className="opening__h">
          젊은 성인보다 55세 이상이 키오스크를 훨씬 더 불편해했습니다
        </h2>
        <p className="chart-title">연령별 키오스크 불편 경험<Ref n={1} /></p>
        <Bars
          label={`연령별 키오스크 불편 경험: 성인(19~54세) ${ch0.troubleAdult}%, 55세 이상 ${ch0.troubleSenior}%`}
          items={[
            { name: '성인(19~54세)', value: ch0.troubleAdult },
            { name: '55세 이상', value: ch0.troubleSenior, strong: true },
          ]}
        />
        <p className="chart-title">불편한 이유 (55세 이상, 2개까지)<Ref n={1} /></p>
        <Bars
          label={`55세 이상이 꼽은 불편한 이유: ${ch0.reasons.map((r) => `${r.name} ${r.value.toFixed(1)}%`).join(', ')}`}
          items={ch0.reasons.map((r) => ({ name: r.name, value: r.value, strong: true }))}
        />
        <Notes
          start={1}
          items={[
            <>
              서울AI재단, <a href="https://saif.or.kr/research-report" target="_blank" rel="noreferrer">『2025년 서울시민 디지털역량실태조사』</a>(2026). 서울시민 5,500명이 답했습니다.
            </>,
          ]}
        />
      </Scene>

      <Scene id="found">
        <h2 className="opening__h">화면과 기기에도 불편한 이유가 있었습니다</h2>
        <div className="found-people">
          <p className="chart-title">그림과 글씨가 잘 안 보였던 사람<Ref n={2} /></p>
          <Bars label={`그림과 글씨가 잘 안 보였던 사람: 65세 이상 키오스크 이용자 ${kcaSenior.hardToSee}%`} items={[{ name: '65세 이상 키오스크 이용자', value: kcaSenior.hardToSee, strong: true }]} />
        </div>
        <div className="found-people">
          <p className="chart-title">편의 기능이 부족해 사용하기 어려웠던 사람<Ref n={3} /></p>
          <Bars
            label={`편의 기능이 부족해 키오스크를 사용하기 어려웠던 사람: 휠체어 사용자 ${mohw.wheelchair}%, 시각장애인 ${mohw.visual}%, 청각장애인 ${mohw.hearing}%`}
            items={[
              { name: '휠체어 사용자', value: mohw.wheelchair, strong: true },
              { name: '시각장애인', value: mohw.visual, strong: true },
              { name: '청각장애인', value: mohw.hearing, strong: true },
            ]}
          />
        </div>
        <div className="found-kiosks">
          <p className="chart-title">문제가 있던 기기 (키오스크 {kca.total}대 점검, 점 하나가 한 대)<Ref n={4} /></p>
          <Evidence />
        </div>
        <Notes
          start={2}
          items={[
            <>
              한국소비자원, 『고령소비자 비대면 거래 실태조사』(2020), 65세 이상 키오스크 이용자 {kcaSenior.total}명, 복수 응답. 이승연, <a href="https://www.newscj.com/news/articleView.html?idxno=777390" target="_blank" rel="noreferrer">“키오스크에 소비 막힌 고령자… ‘어렵고, 주문실패 두렵다’”</a>, 천지일보, 2020. 9. 9.에서 재인용.
            </>,
            <>
              보건복지부, 『2024년 장애인차별금지법 이행 실태조사』. 박종환, <a href="https://www.nocutnews.co.kr/news/6382387" target="_blank" rel="noreferrer">“장애인 이용 어려운 키오스크…무인주문기&gt;무인결제기&gt;티켓 발권기”</a>, 노컷뉴스, 2025. 8. 8.에서 재인용.
            </>,
            <>
              한국소비자원, <a href="https://clik.nanet.go.kr/clikr-collection/policyinfo/207/1037/2022/CLIKC6337614063940252_attach_1.pdf" target="_blank" rel="noreferrer">『키오스크(무인정보단말기) 이용 실태조사』</a>(2022), 38-47쪽. 당시 기준은 글자 높이 12mm, 화면 높이 1,220mm입니다.
            </>,
          ]}
        />
      </Scene>

      <Scene id="senior-first">
        <h2 className="opening__h">그래서 저희는 55세 이상 시니어부터 시작했습니다</h2>
        <div className="first">
          <p className="first__why">
            <span>시니어가 사용하기 편한 환경은 다른 관람약자에게도 도움이 될 수 있습니다.</span>{' '}
            <span>시니어에게서 찾은 개선점을 바탕으로, 다른 관람약자에게 필요한 기능도 함께 살펴봤습니다.</span>
          </p>
          <SharedNeeds />
          <p className="found__senior">정부 고시도 이 다섯 가지를 키오스크가 갖춰야 할 기준으로 정했습니다.<Ref n={5} /></p>
          <Notes
            start={5}
            items={[
            <>
              <a href="https://www.law.go.kr/행정규칙/디지털취약계층의정보접근및이용편의증진을위한고시" target="_blank" rel="noreferrer">「디지털취약계층의 정보 접근 및 이용 편의 증진을 위한 고시」</a>(과학기술정보통신부고시 제2026-1호, 2026. 1. 22. 시행), 별표 5, 3.g·3.h·3.j(큰 글씨와 고대비), 3.a(음성 안내), 5.a(글로 보는 안내), 9.a·9.b(낮은 화면), 7.h(쉬운 말).
            </>,
            ]}
          />
        </div>
      </Scene>

      <Bridge>그런데 키오스크는 얼마나 준비되어 있을까요?</Bridge>

      <TextResizable />

      <Bridge>현장은 어떨까요?</Bridge>

      <Scene id="field">
        <h2 className="opening__h">
          공공 문화공간의 키오스크,
          <br />
          관람약자도 사용하기 편할까요?
        </h2>
        <div className="field">
          <div className="field__head">
            <p className="ask__sub">
              문화공간 <strong>11곳</strong>에 설치된 키오스크 <strong>12대</strong>를 직접 사용해 봤습니다.
            </p>
          </div>
          <FieldMap />
        </div>
      </Scene>

      <p className="field__end">
        장소마다, 키오스크마다 지원하는 편의 기능과 작동 상태가 제각각이었습니다. 도움 기능이 아예 없는 곳도 있었고, 있지만 작동하지 않는 곳도 있었습니다.
      </p>
      <Bridge>그렇다면 시니어는 이런 도움 기능을 얼마나 알고 있을까요?</Bridge>
    </article>
  )
}
