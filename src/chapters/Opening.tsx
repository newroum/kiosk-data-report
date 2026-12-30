import { Bars } from '../components/charts'
import { FieldMap } from '../components/FieldMap'
import { Bridge, Notes, Ref, Scene } from '../components/parts'
import { ProblemIcon } from '../components/ProblemIcon'
import { SharedNeeds } from '../components/SharedNeeds'
import { ch0, kca, kcaSenior } from '../data/numbers'
import { CardDeck } from '../story/CardView'
import { useWide } from '../story/StoryView'

// 시작 파트 (v2 새 구성): 첫 화면 → 시니어가 겪는 불편 → 그래서 시니어부터 → 키오스크 20대 점검 → 현장 11곳 지도 → 1장 퀴즈 (12/24 Rom이 정한 순서).
// 현장 지도와 '시니어부터'는 v1 0장에서 가져왔습니다(12/24 Rom). 고궁과 카페를 골랐다는 문단은 1장 끝, 고궁 바로 앞에 있습니다. '키오스크가 불편했던 사람' 막대는 이미 있으므로 한 번만 둡니다.
// v1 0장의 표지·관람약자 뜻풀이·연표는 대문(프로젝트 소개)이 가져갑니다.
// 숫자와 출처는 v1 0장 그대로이고, 문장만 합니다체로 바꿨습니다. v1에 없던 세 문장(첫 화면 소개, 제목 두 개)은 12/22 Rom이 확인했습니다.
const HOME = 'https://code-for-korea.github.io/barrier-free-kiosk/'

// 기기를 점검한 결과. 점 하나가 키오스크 한 대이고, 채운 점이 문제가 있던 기기입니다.
// 사람에게 물은 조사와 기기를 점검한 조사는 기준이 다르므로 한 그래프에 섞지 않습니다(12/30 Rom).
// 필요한 기능의 이름은 여기서 먼저 말하지 않고 다음 그림에서 보여 줍니다(12/30 Rom: 유도하는 것처럼 보임).
// 다섯 이름은 띄어쓰기까지 14자로 맞췄습니다(12/30 Rom).
// 6.4%(과기정통부 의원실 제출 자료)는 공개 원문이 없어 지우고, 소비자원 보고서의 다섯 줄만 씁니다(12/30 Rom).
const FOUND: { tab: string; name: string; count: number }[] = [
  { tab: '글자 크기', name: '글자가 기준보다 작은 기기', count: kca.text },
  { tab: '점자와 음성', name: '점자와 음성이 부족한 기기', count: kca.voice },
  { tab: '직원 호출', name: '직원 호출이 전화뿐인 기기', count: kca.hearing },
  { tab: '화면 높이', name: '화면이 기준보다 높은 기기', count: kca.height },
  { tab: '외국어', name: '영어나 외국어가 적힌 기기', count: kca.words },
]
function KioskDots({ count }: { count: number }) {
  return (
    <div className="found__dots" aria-hidden="true">
      {Array.from({ length: kca.total }, (_, i) => (
        <i key={i} className={i < count ? 'is-on' : undefined} />
      ))}
    </div>
  )
}

// 휴대폰과 태블릿은 퀴즈 결과와 같은 넘기는 카드(12/30 Rom), 컴퓨터(1280px 이상)는 다섯 줄을 한눈에
function Evidence() {
  const wide = useWide()
  // 제목 줄은 뺐고 각주 3은 바로 위 질문 끝에 붙입니다(12/30 Rom). 아래 title은 화면 낭독기만 읽습니다
  const title = '키오스크 스무 대를 점검한 결과 (2022년)'
  if (!wide)
    return (
      <div className="found-kiosks found-kiosks--cards">
        <CardDeck
          title={title}
          tabs={FOUND.map((f) => f.tab)}
          cards={FOUND.map((f, n) => ({
            kind: 'found',
            topic: n,
            title: f.name,
            face: (
              <>
                <h3>{f.name}</h3>
                <div className="fcard">
                  <p className="fcard__num">
                    <strong>{f.count}</strong> / 총 {kca.total}대
                  </p>
                  <ProblemIcon n={n} />
                </div>
                <div>
                  <KioskDots count={f.count} />
                  <p className="key">점 하나당 한 대</p>
                </div>
              </>
            ),
          }))}
        />
      </div>
    )
  return (
    <div className="found-kiosks">
      <div className="found__head">
        <p className="key">점 하나당 한 대</p>
      </div>
      <ul className="found" aria-label={title}>
        {FOUND.map((f, n) => (
          <li key={f.name}>
            <ProblemIcon n={n} />
            <h3>{f.name}</h3>
            <KioskDots count={f.count} />
            <p className="found__num">
              총 {kca.total}대 중 <strong>{f.count}대</strong>
            </p>
          </li>
        ))}
      </ul>
    </div>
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
        {/* 막대 없이 퍼센트만 보여 주고, 성인의 숫자는 55세 이상의 절반 크기입니다(12/30 Rom). 이유는 아래 막대로 */}
        <ul className="agepct">
          <li className="is-strong">
            <strong>{ch0.troubleSenior.toFixed(1)}%</strong>
            <span>55세 이상</span>
          </li>
          <li>
            <strong>{ch0.troubleAdult.toFixed(1)}%</strong>
            <span>성인(19~54세)</span>
          </li>
        </ul>
        <p className="chart-title">불편한 이유 (55세 이상, 2개까지)<Ref n={1} /></p>
        <Bars
          label={`55세 이상이 꼽은 불편한 이유: ${ch0.reasons.map((r) => `${r.name} ${r.value.toFixed(1)}%`).join(', ')}`}
          items={ch0.reasons.map((r) => ({ name: r.name, value: r.value, strong: true }))}
        />
        {/* 다른 조사이고 나이 기준도 달라서 그래프를 따로 둡니다(12/30 Rom: 그래프로, 네 막대 모두 녹색) */}
        <div className="also">
          <p className="chart-title">키오스크를 쓸 때 불편한 점 (65세 이상, 여러 개 선택)<Ref n={2} /></p>
          <Bars
            label={`65세 이상이 꼽은 불편한 점: ${kcaSenior.reasons.map((r) => `${r.name} ${r.value.toFixed(1)}%`).join(', ')}`}
            items={kcaSenior.reasons.map((r) => ({ name: r.name, value: r.value, strong: true }))}
          />
        </div>
        <Notes
          start={1}
          items={[
            <>
              서울AI재단, <a href="https://saif.or.kr/research-report" target="_blank" rel="noreferrer">『2025년 서울시민 디지털역량실태조사』</a>(2026), 19세 이상 서울시민 5,500명(55세 이상 2,500명) 가운데 키오스크 이용자의 응답.
            </>,
            <>
              한국소비자원, <a href="https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE10476759" target="_blank" rel="noreferrer">『고령소비자 비대면 거래 실태조사』</a>(2020), 65세 이상 키오스크 이용자 {kcaSenior.total}명, 복수 응답 가운데 일부.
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
        </div>
      </Scene>

      <Bridge>그런데 키오스크는 얼마나 준비되어 있을까요?<Ref n={3} /></Bridge>

      <Scene id="found">
        <Evidence />
        <Notes
          start={3}
          items={[
            <>
              한국소비자원, <a href="https://clik.nanet.go.kr/clikr-collection/policyinfo/207/1037/2022/CLIKC6337614063940252_attach_1.pdf" target="_blank" rel="noreferrer">『키오스크(무인정보단말기) 이용 실태조사』</a>(2022), 38-46쪽. 당시 기준은 글자 높이 12mm, 화면 높이 1,220mm입니다.
            </>,
          ]}
        />
      </Scene>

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
