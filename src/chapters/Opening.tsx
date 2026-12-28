import { Bars, Grid100, WhoImg } from '../components/charts'
import { FieldMap } from '../components/FieldMap'
import { Bridge, Notes, Ref, Scene } from '../components/parts'
import { SharedNeeds } from '../components/SharedNeeds'
import { useInView } from '../components/useInView'
import { useRise } from '../components/useRise'
import { ch0 } from '../data/numbers'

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
            <span>키오스크 83만 대 가운데</span> <span>글자를 키울 수 있는 기기는 {ch0.textResizable}%뿐입니다.<Ref n={2} /></span>
          </p>
          <Notes
            start={2}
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
            시니어가 고궁 키오스크와 카페 키오스크를 사용하다가 어디에서 멈췄는지 살펴보고, 화면을 바꾼 뒤 달라진 점을 확인했습니다.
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
        <p className="chart-title">키오스크가 불편했던 사람<Ref n={1} /></p>
        <Bars
          label={`키오스크가 불편했던 사람: 성인(19~54세) ${ch0.troubleAdult}%, 55세 이상 ${ch0.troubleSenior}%`}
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

      <Scene id="senior-first">
        <h2 className="opening__h">그래서 저희는 55세 이상 시니어부터 시작했습니다</h2>
        <div className="first">
          <div>
            <div className="lineup" aria-hidden="true">
              {['장·노년층', '외국인', '청각 장애', '어린이', '시각약자', '휠체어 사용자'].map((who, i) => (
                <span key={who} className={`lineup__one ${i === 0 ? 'is-front' : ''}`}>
                  <WhoImg who={who} tint={i === 0} />
                  <span className="lineup__name">{who}</span>
                </span>
              ))}
            </div>
            <p className="first__why">
              <span>이분들에게 필요한 것은 다른 관람약자에게도 필요합니다.</span>{' '}
              <span>먼저 고쳐 본 사례를 바탕으로 다른 관람약자까지 넓혀 가려 합니다.</span>
            </p>
          </div>
          <SharedNeeds />
        </div>
      </Scene>

      <Bridge>그런데 키오스크는 얼마나 준비되어 있을까요?</Bridge>

      <TextResizable />

      <Bridge>현장은 어떤지 직접 가 봤습니다.</Bridge>

      <Scene id="field">
        <h2 className="opening__h">공공 문화공간에서 만나는 키오스크, 관람약자도 사용하기 편할까요?</h2>
        <div className="field">
          <div className="field__head">
            <p className="ask__sub">
              박물관부터 고궁까지 <strong>11곳</strong>을 돌며 키오스크 <strong>12대</strong>를 직접 사용해 봤습니다.
            </p>
            <p className="ask__tip">지도에서 장소 이름을 눌러&nbsp;보세요.</p>
          </div>
          <FieldMap />
          <div className="field__end">
            <p>
              같은 문화공간인데도 사정은 제각각이었습니다. 도움 기능이 아예 없는 곳도, 있는데 작동하지 않는 곳도 있었습니다.
            </p>
          </div>
        </div>
      </Scene>

      <Bridge>그렇다면 시니어는 이런 도움 기능을 얼마나 알고 있을까요?</Bridge>
    </article>
  )
}
