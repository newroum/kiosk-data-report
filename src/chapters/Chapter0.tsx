import { useRef, useState } from 'react'
import { Bars, FlipCard, Grid100, Reveal, Timeline } from '../components/charts'
import { ChapterBand, IllustrationSlot, Placeholder, Scene } from '../components/parts'
import { ch0 } from '../data/numbers'
import { sites, fields } from '../data/fieldwork'

// 0장. 배경 (일곱 장면)
// 문장은 구성안 문서의 '장면별 전문'에서 확정된 것만 옮깁니다. 여기서 고쳐 쓰지 않습니다.
// 맨 처음 그림에 나온 관람약자 인물들이 리포트 끝까지 이어서 나옵니다.
// 그 가운데 시니어 인물이 6번 장면에서 앞으로 나오고, 1장부터 장 사이의 말을 맡습니다.
// 12곳을 세 묶음으로 나눠 이름만 보여 주고, 이름을 누르면 한 자리에서 그곳의 관찰 내용이 바뀝니다.
// (펼쳤다 접는 방식은 리포트 어디에서도 쓰지 않습니다. Rom 결정 12/13)
const siteGroups: { title: string; ids: string[] }[] = [
  { title: '도움 기능이 하나도 없던 곳', ids: ['palace', 'hangaram', 'wolji', 'gogung', 'hillmadang'] },
  { title: '있어도 쓰기 어려웠던 곳', ids: ['pascucci', 'gongye', 'minsok'] },
  { title: '잘 갖춘 곳', ids: ['sejong', 'dojaMuseum', 'cheonmachong', 'mmca'] },
]

function SiteBrowser() {
  const [picked, setPicked] = useState('palace')
  const site = sites[picked]
  const panel = useRef<HTMLDivElement>(null)
  // 이름을 누르면 바뀐 내용이 보이도록 그 자리로 부드럽게 옮겨 줍니다.
  const pick = (id: string) => {
    setPicked(id)
    requestAnimationFrame(() => {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      panel.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' })
    })
  }
  return (
    <div className="sitegroups">
      {siteGroups.map((g) => (
        <section key={g.title} className="sitegroup">
          <h4>
            <b>{g.ids.length}</b>곳 <span>{g.title}</span>
          </h4>
          <div className="sitechips">
            {g.ids.map((id) => (
              <button key={id} type="button" className={id === picked ? 'is-on' : ''} aria-pressed={id === picked} onClick={() => pick(id)}>
                {sites[id].short}
              </button>
            ))}
          </div>
        </section>
      ))}
        <div className="sitepanel" key={picked} ref={panel} aria-live="polite">
          <h5>{site.name}</h5>
          <p className="sitepanel__meta">
            {site.where} · {site.form}
          </p>
          {site.photos && (
            <div className="site__photos">
              {site.photos.map((p) => (
                <img key={p.src} src={`${import.meta.env.BASE_URL}img/${p.src}`} alt={p.alt} loading="lazy" />
              ))}
            </div>
          )}
          <dl>
            {fields.map((f) => (
              <div key={f.key}>
                <dt>{f.label}</dt>
                <dd>
                  <ul>
                    {site[f.key].map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
    </div>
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
        <div className="cover__card">
          <IllustrationSlot>표지 그림: 관람약자 인물들이 함께 서 있는 모습 (시니어 인물 포함)</IllustrationSlot>
          <h1>모두의 키오스크</h1>
          <p className="cover__sub">포용적 관점의 키오스크 UXUI</p>
          <p className="cover__part">제1편 · 공공 문화예술 공간의 시니어</p>
          <p className="cover__by">코드포코리아 · 2026년 12월</p>
        </div>
      </section>

      <ChapterBand num="0" title="배경" />

      {/* 3. 관람약자라는 말: 한 화면에 한 가지씩 */}
      <section className="beats">
        <Reveal className="beat">
          <p>디지털 기기를 쓰기 어려운 분들을 부르는 말은 이미 여럿 있어요.</p>
          <ul className="hashtags" aria-label="이미 있는 말들">
            <li>#교통약자</li>
            <li>#이동약자</li>
            <li>#시각약자</li>
            <li>#디지털취약계층</li>
          </ul>
        </Reveal>
        <Reveal className="beat">
          <p>그런데 이 말들로는 전시를 보러 온 사람이 겪는 어려움이 드러나지 않았어요.</p>
        </Reveal>
        <Reveal className="beat">
          <p className="keyword keyword--big">
            그래서 저희는 <strong>'관람약자'</strong>라는 말을 만들었어요.
          </p>
        </Reveal>
        <Reveal className="beat">
          <p>문화예술 공간에서 관람할 때 키오스크, QR코드, 미디어 월 같은 디지털 기기를 쓰기 어려운 분들이에요.</p>
          <Placeholder>이미 있는 말들의 공식 정의 표 (제안서 24쪽)를 옮길 자리</Placeholder>
        </Reveal>
      </section>

      {/* 4. 관람약자의 어려움 */}
      <Scene>
        <h3>불편을 겪는 이유는 사람마다 달라요.</h3>
        <div className="flips">
          <FlipCard who="중장년">
            작은 글씨, 빠른 속도로 전환되는 화면의 글 내용을 읽기 어려워요. 흐릿한 색의 버튼을 못 찾겠습니다.
          </FlipCard>
          <FlipCard who="외국인">
            다국어 지원이 전 영역에 있었으면 좋겠습니다. 영어로 된 버튼 디자인이 이상합니다.
          </FlipCard>
          <FlipCard who="청각 장애">수어 영상 설명이 있는 전시 내용이 너무 적습니다.</FlipCard>
          <FlipCard who="어린이">전문용어와 외래어가 많은 내용은 이해하기 어려워요.</FlipCard>
          <FlipCard who="시각 장애">촉각 전시물이 배치된 전시물의 갯수가 너무 적습니다.</FlipCard>
          <FlipCard who="하반신 장애">휠체어가 들어갈 수 있는 공간이 충분히 확보되지 않았습니다.</FlipCard>
        </div>
        <IllustrationSlot>관람 여정 네 칸: 입장권 사기 → 길 찾기 → 전시 보기 → 카페</IllustrationSlot>
        <p className="after-figure">입장권을 살 때도, 길을 찾을 때도, 작품을 볼 때도, 카페에서 쉴 때도 장벽을 만나요.</p>
      </Scene>

      {/* 5. 현장은 그대로 */}
      <Scene>
        <p>이분들을 위한 연구도 나오고, 의무 규정도 생겼어요.</p>
        <Timeline
          items={[
            { when: '2025년 3월', what: '키오스크 운영자 편의 제공 의무' },
            { when: '2026년 1월 22일', what: '디지털포용법 시행' },
            { when: '2026년 1월 28일', what: '배리어프리 키오스크 의무화 전면 시행' },
          ]}
        />
        <div className="finding finding--stacked">
          <Grid100
            value={ch0.textResizable}
            label="키오스크 100대 가운데 글자를 키울 수 있는 기기는 6.4대꼴이에요."
          />
          <p>
            그런데 키오스크 83만 대 가운데 글자를 키울 수 있는 기기는 <strong className="big">6.4%</strong>뿐이에요.
          </p>
          <p className="note">출처: 과학기술정보통신부, 2025년 키오스크 정보접근성 현황 조사</p>
        </div>
      </Scene>

      {/* 6. 그중 중장년부터 */}
      <Scene>
        <div className="lineup" aria-hidden="true">
          {['중장년', '외국인', '청각 장애', '어린이', '시각 장애', '하반신 장애'].map((who, i) => (
            <span key={who} className={`lineup__one ${i === 0 ? 'is-front' : ''}`}>
              {who}
            </span>
          ))}
        </div>
        <p className="lineup__note">Rom이 그릴 그림: 여섯 인물 가운데 시니어 인물만 앞으로 나오고 나머지는 흐려짐</p>
        <p>
          저희는 관람약자 가운데 55세 이상 중장년부터 시작했어요. 가장 많은 분들이 겪는 불편이고, 숫자로 봐도
          뚜렷했기 때문이에요. 먼저 고쳐 본 사례를 바탕으로 다른 관람약자까지 넓혀 가려 해요.
        </p>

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

      {/* 7. 직접 다녀 봤어요 */}
      <Scene>
        <h3>직접 다녀 봤어요</h3>
        <p>
          국공립 박물관·미술관 그리고 고궁의 키오스크는 시니어에게 편할까요? 저희가 직접 다니며 관찰하고 써
          봤어요.
        </p>
        <p className="keyword">
          <strong>12곳, 키오스크 14대</strong>
        </p>
        <p className="sitehint">곳 이름을 누르면 그곳에서 관찰한 내용을 볼 수 있어요.</p>

        <SiteBrowser />

        <p className="bridge">같은 문화공간인데도 곳마다 제각각이었어요.</p>
        <p className="closing">
          그래서 두 곳을 골랐어요. 관람의 첫 관문인 입장권 발권 키오스크, 그리고 관람을 마치고 이야기 나누며
          쉬어 가는 카페 키오스크예요.
        </p>
      </Scene>
    </article>
  )
}
