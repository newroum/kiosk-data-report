import { Bars, FlipCard, Grid100, Reveal, Timeline, WhoImg } from '../components/charts'
import { ChapterBand, Scene } from '../components/parts'
import { SharedNeeds } from '../components/SharedNeeds'
import { ch0 } from '../data/numbers'
import { sites, fields } from '../data/fieldwork'

// 0장. 배경 (일곱 장면)
// 문장은 구성안 문서의 '장면별 전문'에서 확정된 것만 옮깁니다. 여기서 고쳐 쓰지 않습니다.
// 맨 처음 그림에 나온 관람약자 인물들이 리포트 끝까지 이어서 나옵니다.
// 그 가운데 시니어 인물이 6번 장면에서 앞으로 나오고, 1장부터 장 사이의 말을 맡습니다.
// 현장 12대는 세 묶음으로 나누고, 모두 펼쳐 둡니다(사진 있는 곳 = 큰 기사, 없는 곳 = 단신, 12/17 Rom).
// (펼쳤다 접는 방식은 리포트 어디에서도 쓰지 않습니다. Rom 결정 12/13)
// 제안서 24쪽 표: 이미 있는 말들의 공식 정의 (원문 그대로)
const termDefs = [
  {
    term: '교통약자',
    def: '신체적·정신적 장애, 고령, 임신, 영유아 동반 등으로 이동에 불편을 느끼는 사람',
    kind: '법적 정의',
    src: '교통약자의 이동편의 증진법',
  },
  { term: '이동약자', def: '이동 능력 또는 접근성이 제한된 사람', kind: '비법적 / 준공식 개념', src: '국토교통부 및 지자체 정책 문서' },
  {
    term: '시각약자',
    def: '시각 기능 저하로 정보 인지 및 접근에 어려움이 있는 사람',
    kind: '비법적 / 준공식 개념',
    src: '한국장애인고용공단 웹접근성 관련 자료, 국회도서관 웹접근성 연구자료',
  },
  {
    term: '디지털 취약계층',
    def: '디지털 기술에 대한 접근·이용·활용 능력이 부족하여 정보격차를 겪는 계층',
    kind: '정책/연구 기반 정의',
    src: '한국정보화진흥원(NIA)의 디지털 권리/포용 정책 보고서, 보건사회연구원 보고서',
  },
]

const siteGroups: { title: string; ids: string[] }[] = [
  { title: '도움 기능이 하나도 없던 키오스크', ids: ['palace', 'hangaram', 'wolji', 'gogung', 'hillmadang'] },
  { title: '있어도 사용하기 어려웠던 키오스크', ids: ['pascucci', 'gongye', 'minsok'] },
  { title: '잘 갖춘 키오스크', ids: ['sejong', 'dojaMuseum', 'cheonmachong', 'mmca'] },
]

// 12/17 Rom: 이름 버튼을 없애고 모두 펼쳐 둡니다. 편집디자인의 '큰 기사와 단신'처럼,
// 사진이 있는 곳은 큰 기사(관찰 글 + 사진), 사진이 없는 곳은 단신(관찰 글만)으로 둡니다.
// 제안서 13~17쪽도 같은 원칙(사진 있는 곳은 사진 띠 + 표, 없는 곳은 표만)으로 짜여 있습니다.
function SiteNotes({ id }: { id: string }) {
  const site = sites[id]
  return (
    <>
      <h5 className="field__name">{site.name}</h5>
      <p className="field__meta">
        {site.where} · {site.form}
      </p>
      {fields.map((f) => (
        <div key={f.key} className="field__part">
          <p className="field__label">{f.label}</p>
          <ul>
            {site[f.key].map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )
}

function SiteGroup({ title, ids }: { title: string; ids: string[] }) {
  const feats = ids.filter((id) => sites[id].photos)
  const briefs = ids.filter((id) => !sites[id].photos)
  return (
    <section className="field__group">
      <h4 className="field__title">
        {title} <span>{ids.length}대</span>
      </h4>
      {feats.map((id) => (
        <article key={id} className="field__feat">
          <div className="field__text">
            <SiteNotes id={id} />
          </div>
          <div className="field__photos">
            {sites[id].photos!.map((p) => (
              <img key={p.src} src={`${import.meta.env.BASE_URL}img/${p.src}`} alt={p.alt} loading="lazy" />
            ))}
          </div>
        </article>
      ))}
      {briefs.length > 0 && (
        <div className="field__briefs">
          {briefs.map((id) => (
            <article key={id} className="field__brief">
              <SiteNotes id={id} />
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export function Chapter0() {
  return (
    <article className="chapter chapter--first" id="ch0">
      {/* 1. 시작한 질문 */}
      <section className="opening">
        <Reveal>
          <p className="opening__q">왜 부모님과 패스트푸드점에 가면 자식이 키오스크 주문을 대신해야 할까요?</p>
        </Reveal>
        <Reveal delay={300}>
          <p className="opening__q">왜 어떤 시니어는 공공 문화예술 공간을 '젊은 사람들이나 가는 곳'이라 여길까요?</p>
        </Reveal>
      </section>

      {/* 2. 표지 */}
      <section className="cover">
        <p className="cover__lead">이 질문에서 '모두의 키오스크'가 시작됐어요.</p>
        <div className="cover__title">
          <h1>모두의 키오스크</h1>
          <p className="cover__sub">포용적 관점의 키오스크 UXUI</p>
        </div>
        <img
          className="cover__art"
          src={`${import.meta.env.BASE_URL}img/crowd-all.webp`}
          alt="할머니와 할아버지, 휠체어 사용자, 어린이, 여행객, 청각 장애가 있는 사람, 시각 장애가 있는 사람이 나란히 서 있다."
          width={1150}
          height={572}
        />
      </section>

      <ChapterBand num="0" title="배경" />

      {/* 3. 관람약자라는 말: 한 화면에 한 가지씩 */}
      <section className="beats">
        <Reveal className="beat">
          <p>불편을 겪는 분들을 부르는 말은 이미 여럿 있어요.</p>
          {/* 12/17 Rom: 해시태그 줄과 정의 목록을 말 하나에 카드 한 장으로 합침 */}
          <ul className="termcards" aria-label="이미 있는 말들의 정의">
            {termDefs.map((t) => (
              <li key={t.term} className="termcard">
                <p className="termcard__name">#{t.term.replace(/\s/g, '')}</p>
                <p className="termcard__def">{t.def}</p>
                <p className="termcard__src">
                  {t.kind} · {t.src}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="beat beat--pair">
          <p>그런데 이 말들에는 문화예술 공간에서 관람할 때 겪는 어려움이 담기지 않았어요.</p>
          <p className="keyword keyword--big">
            그래서 저희는 <strong>'관람약자'</strong>라는 말을 만들었어요.
          </p>
          <p className="beat__def">관람약자는 문화예술 공간에서 관람할 때 키오스크, QR코드, 미디어 월 같은 디지털 기기를 사용하기 어려운 분들이에요.</p>
        </Reveal>
      </section>

      {/* 4. 관람약자의 어려움 */}
      <Scene>
        <h3>같은 관람약자라도 불편을 겪는 이유는 사람마다 달라요.</h3>
        <div className="flips">
          <FlipCard who="장·노년층">
            작은 글씨나 빨리 넘어가는 화면의 글은 읽기 어려워요. 흐릿한 색의 버튼은 찾지 못하겠어요.
          </FlipCard>
          <FlipCard who="외국인">
            모든 곳에서 원하는 언어를 고를 수 있으면 좋겠어요. 영어로 된 버튼은 디자인이 어색해요.
          </FlipCard>
          <FlipCard who="청각 장애">수어 영상으로 설명해 주는 전시가 너무 적어요.</FlipCard>
          <FlipCard who="어린이">어려운 말이 많아서 무슨 뜻인지 모르겠어요.</FlipCard>
          <FlipCard who="시각약자">손으로 만져 볼 수 있는 전시물이 너무 적어요.</FlipCard>
          <FlipCard who="휠체어 사용자">휠체어가 들어갈 공간이 넉넉하지 않아요.</FlipCard>
        </div>
      </Scene>

      {/* 5. 현장은 그대로 */}
      <Scene>
        <p className="linked">키오스크를 누구나 편리하게 사용할 수 있도록 제도적인 노력도 꾸준히 이어지고 있어요.</p>
        <Timeline
          items={[
            { when: '2025년 3월', what: '키오스크 운영자 편의 제공 의무' },
            { when: '2026년 1월 22일', what: '디지털포용법 시행' },
            {
              when: '2026년 1월 28일',
              what: '배리어프리 키오스크 의무화 전면 시행',
              // 12/17 Rom: 배리어프리 뜻풀이를 이 항목 바로 아래 각주로. 각주는 합니다체
              note: "배리어프리(barrier-free)는 '장벽이 없다'는 뜻입니다. 화면 높이를 낮추거나 글자를 키울 수 있는 키오스크처럼, 나이가 많거나 장애가 있어도 누구나 사용할 수 있게 만든 것을 말합니다.",
            },
          ]}
        />
      </Scene>

      {/* 5-2. 반전 장면(12/17 Rom): 화면 끝까지 짙은 바탕, 숫자는 크게 하되 보통 굵기(안 A). 점 그래프는 회색 원 + 흰 원 */}
      <section className="scene scene--dark" aria-label="키오스크 가운데 글자를 키울 수 있는 기기의 비율">
        <div className="darkstat">
          <div className="darkstat__text">
            <p className="darkstat__num">{ch0.textResizable}%</p>
            {/* 넓은 화면에서만 두 줄로 끊어 읽힘(12/17 Rom). 휴대폰은 자연스럽게 줄바꿈 */}
            <p className="darkstat__line">
              <span>그런데 키오스크 83만 대 가운데</span> <span>글자를 키울 수 있는 기기는 6.4%뿐이에요.</span>
            </p>
            <p className="note">출처: 과학기술정보통신부, 2025년 키오스크 정보접근성 현황 조사</p>
          </div>
          <Grid100
            value={ch0.textResizable}
            label="키오스크 100대 가운데 글자를 키울 수 있는 기기는 6.4대꼴이에요."
          />
        </div>
      </section>

      {/* 6. 직접 다녀 봤어요 (12/15 Rom: 6·7번 순서 바꿈 — 1장 첫 문장 '숫자로 본 불편함'이 통계 바로 뒤에 오도록) */}
      <Scene>
        <h3 className="ask">공공 문화공간에서 만나는 키오스크, 관람약자도 사용하기 편할까요?</h3>
        <p className="ask__sub">
          박물관부터 고궁까지 <strong>11곳</strong>을 돌며 키오스크 <strong>12대</strong>를 직접 사용해 봤어요.
        </p>
        <div className="field">
          {siteGroups.map((g) => (
            <SiteGroup key={g.title} {...g} />
          ))}
        </div>

        <p className="bridge">
          같은 문화공간인데도 사정은 제각각이었어요. 도움 기능이 아예 없는 곳도, 있는데 작동하지 않는 곳도
          있었어요.
        </p>
        <p className="closing">
          관람을 시작하며 만나는 입장권 발권 키오스크, 그리고 관람을 마치고 이야기 나누며 쉬어 가는 카페
          키오스크, 이렇게 두 가지를 골랐어요.
        </p>
      </Scene>

      {/* 7. 그중 시니어부터 */}
      <Scene>
        <div className="s6-group">
        <p className="s6-start">저희는 55세 이상 시니어부터 시작했어요.</p>
        <div className="lineup" aria-hidden="true">
          {['장·노년층', '외국인', '청각 장애', '어린이', '시각약자', '휠체어 사용자'].map((who, i) => (
            <span key={who} className={`lineup__one ${i === 0 ? 'is-front' : ''}`}>
              <WhoImg who={who} lime={i === 0} />
              <span className="lineup__name">{who}</span>
            </span>
          ))}
        </div>
        </div>

        <div className="s6-group s6-group--why">
          <p>
            이분들에게 필요한 것은 다른 관람약자에게도 필요하거든요. 먼저 고쳐 본 사례를 바탕으로 다른 관람약자까지 넓혀
            가려 해요.
          </p>
          <SharedNeeds />
        </div>

        <div className="finding">
          <p className="chart-title">키오스크가 불편했던 사람</p>
          <Bars
            label="키오스크가 불편했던 사람: 성인(19~54세) 16.3%, 55세 이상 63.3%"
            items={[
              { name: '성인(19~54세)', value: ch0.troubleAdult },
              { name: '55세 이상', value: ch0.troubleSenior, strong: true },
            ]}
          />
          <p className="chart-title">불편한 이유 (55세 이상, 2개까지)</p>
          <Bars
            label="55세 이상이 꼽은 불편한 이유: 선택 사항 고르기 어려움 50.9%, 뒷사람 눈치 47.2%, 어려운 용어 38.0%, 도움 요청 수단 없음 32.3%"
            items={ch0.reasons.map((r) => ({ name: r.name, value: r.value, strong: true }))}
          />
          <p className="note">서울시민 5,500명, 2025년 · 출처: 서울AI재단, 2025년 서울시민 디지털역량 실태조사</p>
        </div>

      </Scene>
    </article>
  )
}
