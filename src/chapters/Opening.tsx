import { Bars, Grid100, WhoImg } from '../components/charts'
import { Footnote, NewCopy, Scene } from '../components/parts'
import { ch0 } from '../data/numbers'

// 시작 파트 (v2 새 구성): 첫 화면 → 6.4% 장면 → 시니어가 겪는 불편 → 두 곳을 고른 이유.
// v1 0장의 표지·관람약자·연표·현장 지도는 대문(프로젝트 소개)이 가져가므로, v1 0장의 6.4% 장면부터 이어받습니다.
// 숫자와 출처는 v1 0장 그대로이고, 문장만 합니다체로 바꿨습니다. v1에 없던 문장에는 '새 문장' 표시를 붙였습니다(Rom이 확인하면 뗍니다).
const HOME = 'https://code-for-korea.github.io/barrier-free-kiosk/'

export function Opening() {
  return (
    <article className="chapter chapter--first" id="opening">
      <header className="opening">
        <div>
          <p className="opening__part">제1편 · 공공 문화예술 공간의 시니어</p>
          <h1 className="opening__title">모두의 키오스크</h1>
          <p className="opening__lead">
            <NewCopy>
              시니어가 고궁 키오스크와 카페 키오스크를 사용하다가 어디에서 멈췄는지 살펴보고, 화면을 바꾼 뒤 달라진 점을 확인했습니다.
            </NewCopy>
          </p>
          <p className="opening__home">
            <a className="homelink" href={HOME}>
              프로젝트 소개 보기
            </a>
          </p>
        </div>
        <WhoImg who="장·노년층" lime className="opening__who" />
      </header>

      <section className="scene scene--dark" aria-label="키오스크 가운데 글자를 키울 수 있는 기기의 비율">
        <div className="darkstat">
          <div className="darkstat__text">
            <p className="darkstat__num">{ch0.textResizable}%</p>
            <p className="darkstat__line">
              <span>키오스크 83만 대 가운데</span> <span>글자를 키울 수 있는 기기는 {ch0.textResizable}%뿐입니다.</span>
            </p>
            <p className="note">출처: 과학기술정보통신부, 2025년 키오스크 정보접근성 현황 조사</p>
          </div>
          <Grid100
            value={ch0.textResizable}
            label={`키오스크 100대 가운데 글자를 키울 수 있는 기기는 ${ch0.textResizable}대꼴입니다.`}
          />
        </div>
      </section>

      <Scene>
        <h2 className="opening__h">
          <NewCopy>젊은 성인보다 55세 이상이 키오스크를 훨씬 더 불편해했습니다</NewCopy>
        </h2>
        <p className="chart-title">키오스크가 불편했던 사람</p>
        <Bars
          label={`키오스크가 불편했던 사람: 성인(19~54세) ${ch0.troubleAdult}%, 55세 이상 ${ch0.troubleSenior}%`}
          items={[
            { name: '성인(19~54세)', value: ch0.troubleAdult },
            { name: '55세 이상', value: ch0.troubleSenior, strong: true },
          ]}
        />
        <p className="chart-title">불편한 이유 (55세 이상, 2개까지)</p>
        <Bars
          label={`55세 이상이 꼽은 불편한 이유: ${ch0.reasons.map((r) => `${r.name} ${r.value.toFixed(1)}%`).join(', ')}`}
          items={ch0.reasons.map((r) => ({ name: r.name, value: r.value, strong: true }))}
        />
        <Footnote>서울시민 5,500명, 2025년 · 출처: 서울AI재단, 2025년 서울시민 디지털역량 실태조사</Footnote>
      </Scene>

      <Scene>
        <h2 className="opening__h">
          <NewCopy>관람의 시작과 끝에서 만나는 키오스크 두 대를 골랐습니다</NewCopy>
        </h2>
        <ul className="picks">
          <li className="picks__palace">
            <a href="#palace">고궁 키오스크</a>
            <p>관람을 시작하며 입장권을 사는 키오스크입니다.</p>
          </li>
          <li className="picks__cafe">
            <a href="#cafe">카페 키오스크</a>
            <p>관람을 마치고 쉬어 가며 커피를 주문하는 키오스크입니다.</p>
          </li>
        </ul>
      </Scene>
    </article>
  )
}
