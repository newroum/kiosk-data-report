import type { ReactNode } from 'react'
import { ChapterBand, Scene } from '../components/parts'
import { CardDeck } from '../story/CardView'
import { DotSet } from '../story/pieces'
import { useWide } from '../story/StoryView'

// 결말 '앞으로의 계획' (12/29 Rom: '남은 숙제'와 '앞으로의 개선 계획'을 합치고, 진단 → 검증 → 실행 순서로 다시 짬)
// 1단계 전문가 자문, 2단계 실제 기기와 실제 사용 환경, 3단계 GA4 사용 기록. 자문 파일은 맨 끝 부록에 둡니다.
// 수치와 사실은 자문 결과 파일(NIA 고궁·카페 2026.11.25, 캐어유 2026.11.24)과 설문(src/data/numbers.ts)에서만 옮깁니다.
// '기관이 운영으로 풀어야 할 일'은 뺐습니다(12/29 Rom: 다른 분이 가져감).

type Tag = '시각' | '청각' | '인지·언어' | '운동·조작'
type Fix = { title: string; now: ReactNode; next: ReactNode }
type Area = { tag: Tag; items: Fix[] }

// 영역은 고칠 대상으로 나눕니다. 시각: 보이는 것 / 청각: 소리로 듣는 것 / 인지·언어: 말과 안내 / 운동·조작: 누르고 이어 가는 것
// 색은 노랑 하나만 쓰므로(12/24 Rom) 영역은 색이 아니라 그림과 이름으로 구분합니다.
// '현재'와 '개선' 가운데 앞 시안에 없던 쪽은 자문 결과 파일의 '문제 진단'과 '개선 실행 방안'에서 옮겼습니다.
const PALACE: Area[] = [
  {
    tag: '시각',
    items: [
      { title: '큰 글자를 모든 글자에 적용', now: '큰 글자를 켜면 상품 금액이 오히려 작아집니다.', next: '상품 금액까지 모든 글자를 함께 키웁니다.' },
      { title: '고대비 화면의 알림 창도 잘 보이게', now: '할인 안내 창의 글자와 버튼이 바탕색에 묻혀 읽기 어렵습니다.', next: '알림 창의 글자와 버튼도 바탕과 뚜렷하게 구분합니다.' },
    ],
  },
  {
    tag: '청각',
    items: [{ title: '음성 안내 조절 기능 추가', now: '음성 안내를 다시 듣거나 멈추고 음량을 조절할 버튼이 없습니다.', next: '다시 듣기, 멈춤, 음량 조절 버튼을 모든 화면에 넣습니다.' }],
  },
  {
    tag: '인지·언어',
    items: [{ title: '언어 버튼 이름을 한국어로', now: <>한국어 화면인데 버튼에는 <mark>LANGUAGE</mark>라고 적혀 있습니다.</>, next: "한국어 화면에서는 '언어 변경'으로 적습니다." }],
  },
  {
    tag: '운동·조작',
    items: [
      { title: '남은 시간을 미리 알리기', now: '시간이 끝나기 전에 알려 주지 않고, 시간을 늘릴 수도 없습니다.', next: <>끝나기 <mark>20초</mark> 전부터 알리고, '시간 연장' 버튼을 함께 보여 줍니다.</> },
      { title: '직원을 불러도 고른 내용 유지', now: '시간이 지나면 첫 화면으로 돌아가고, 고른 입장권 수량이 지워집니다.', next: '직원을 부르기 전의 화면과 입장권 수량을 그대로 둡니다.' },
      { title: '무료 입장 확인 창의 버튼이 잘리지 않게', now: '창을 끝까지 내려도 마지막 버튼 두 개가 다 보이지 않습니다.', next: '화면을 내리거나 글자를 키워도 버튼이 온전히 보이게 합니다.' },
    ],
  },
]

const CAFE: Area[] = [
  {
    tag: '시각',
    items: [
      { title: '고른 항목을 색이 아닌 표시로도 알리기', now: '진행 단계와 검색 결과에서 고른 메뉴를 색으로만 구분합니다.', next: "체크 표시나 '선택됨' 글자를 더합니다." },
      { title: '글자 크기를 단계별로 고르기', now: '화면 전체의 글자를 단계별로 키우는 기능이 없습니다.', next: '글자 크기를 단계별로 고를 수 있게 합니다.' },
      { title: '첫 화면에도 고대비 적용', now: '첫 화면에서는 고대비가 적용되지 않습니다.', next: '첫 화면부터 고대비를 적용합니다.' },
    ],
  },
  {
    tag: '청각',
    items: [
      { title: '음성 안내가 모든 선택지를 읽게', now: '캐어유가 음성 안내를 미흡하다고 평가했습니다.', next: '화면이 바뀔 때마다 설명하고, 원하는 선택지를 골라 들을 수 있게 합니다.' },
      { title: '다시 듣기와 음량 조절 버튼을 늘 보이게', now: "'음성 안내'를 켜야 두 버튼이 나타납니다.", next: '모든 화면에서 두 버튼을 바로 쓸 수 있게 합니다.' },
    ],
  },
  {
    tag: '인지·언어',
    items: [
      { title: '장바구니의 삭제 버튼에 이름 붙이기', now: <><mark>×</mark> 기호만 있어 무슨 버튼인지 알아보기 어렵습니다.</>, next: "버튼에 '상품 삭제'라고 적습니다." },
      { title: "'직원 부르기'를 누른 뒤 안내를 오래 보여 주기", now: '캐어유가 안내를 더 오래 보여 줘야 한다고 짚었습니다.', next: <>'곧 도와드릴게요' 같은 안내를 <mark>10초</mark> 이상 보여 줍니다.</> },
      { title: '아직 쓸 수 없는 언어 선택 숨기기', now: '언어 선택 기능이 아직 없는데 버튼이 보입니다.', next: '기능을 만들기 전까지 버튼을 보여 주지 않습니다.' },
    ],
  },
  {
    tag: '운동·조작',
    items: [{ title: '낮은 화면에서도 도움 버튼 유지', now: '낮은 화면에서 검색 자판을 열면 아래쪽 도움 버튼이 모두 사라집니다.', next: '낮은 화면에서도 도움 버튼을 늘 같은 자리에 둡니다.' }],
  },
]

const count = (areas: Area[]) => areas.reduce((n, a) => n + a.items.length, 0)

const ICON: Record<Tag, ReactNode> = {
  시각: <><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  청각: <><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.3a8 8 0 0 1 0 11.4" /></>,
  '인지·언어': <><path d="M4 5h16v11H11l-4.5 3.8V16H4V5Z" /><path d="M8 9h8M8 12.2h5" /></>,
  '운동·조작': <><path d="M9 12.5V5.2a1.6 1.6 0 0 1 3.2 0v5.6l5.3 1.1c1.2.3 1.9 1.3 1.7 2.5l-.8 4.1c-.2 1.2-1.2 2-2.4 2h-3.6c-.8 0-1.5-.4-2-1l-4.2-5.2c-.9-1.2.7-2.6 1.8-1.7L9 13.6" /></>,
}

function AreaIcon({ tag }: { tag: Tag }) {
  return (
    <svg className="aicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICON[tag]}
    </svg>
  )
}

function FixText({ it }: { it: Fix }) {
  return (
    <dl>
      <div><dt>현재</dt><dd>{it.now}</dd></div>
      <div className="is-next"><dt>개선</dt><dd>{it.next}</dd></div>
    </dl>
  )
}

// 상자 없이 선으로 나눈 목록(12/30 Rom). 휴대폰은 제목을 누르면 글이 펼쳐지고, 태블릿과 컴퓨터는 제목 옆에 글이 다 보입니다.
// 눌러서 펼치는 목록인 것을 알 수 있게 openFirst가 있으면 첫 항목만 펼쳐 둡니다.
function Areas({ name, areas, openFirst = false }: { name: string; areas: Area[]; openFirst?: boolean }) {
  const wide = useWide('(min-width: 48rem)')
  return (
    <section className="areas">
      <h5>{name} <span>{count(areas)}개</span></h5>
      {areas.map((a, ai) => (
        <div key={a.tag} className="area">
          <h6><AreaIcon tag={a.tag} />{a.tag}</h6>
          <ul>
            {a.items.map((it, i) => (
              <li key={it.title}>
                {wide ? (
                  <><b>{it.title}</b><FixText it={it} /></>
                ) : (
                  <details open={openFirst && ai === 0 && i === 0}>
                    <summary>
                      <b>{it.title}</b>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </summary>
                    <FixText it={it} />
                  </details>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

// 지표 40개: 네모 하나가 지표 하나. 나머지는 '판단불가'와 '해당없음'을 더한 수입니다(고궁 19+6, 카페 24+4).
const TOTAL = 40
function Gauge({ name, fix, ok, good }: { name: string; fix: number; ok: number; good: string[] }) {
  const rest = TOTAL - fix - ok
  return (
    <section className="gauge">
      <h5>{name}</h5>
      <p className="gauge__big"><strong>{fix}개</strong> 지표를 고쳐야 합니다</p>
      <div className="gauge__cells" role="img" aria-label={`지표 ${TOTAL}개 가운데 개선 필요 ${fix}개, 기준 충족 ${ok}개, 판단 불가 또는 해당 없음 ${rest}개`}>
        {Array.from({ length: TOTAL }, (_, i) => (
          <i key={i} className={i < fix ? 'is-fix' : i < fix + ok ? 'is-ok' : 'is-rest'} />
        ))}
      </div>
      <dl className="gauge__key">
        <div><dt><i className="is-fix" />개선 필요</dt><dd>{fix}개</dd></div>
        <div><dt><i className="is-ok" />기준 충족</dt><dd>{ok}개</dd></div>
        <div className="gauge__sum"><dt>화면만 보고 판단한 지표</dt><dd>{fix + ok}개 / {TOTAL}개</dd></div>
        <div><dt><i className="is-rest" />판단 불가·해당 없음</dt><dd>{rest}개</dd></div>
      </dl>
      <h6>캐어유가 꼽은 강점</h6>
      <ul className="gauge__good">
        {good.map((g) => <li key={g}>{g}</li>)}
      </ul>
    </section>
  )
}

function StepTitle({ no, step, children }: { no: string; step: string; children: ReactNode }) {
  return (
    <h3>
      <span className="stepno">{no} · {step}</span>
      {children}
    </h3>
  )
}

// 요약 숫자. 5.1의 항목 수, 5.2의 검증 카드 수, 5.3의 질문 수와 같아야 합니다.
const KPI = [
  { step: '1단계 진단', n: 16, unit: '건', what: '고칠 항목', of: '고궁 7 · 카페 9' },
  { step: '2단계 검증', n: 3, unit: '건', what: '실제 기기에서 다시 확인', of: '카페 2 · 공통 1' },
  { step: '3단계 실행', n: 5, unit: '개', what: 'GA4로 답할 질문', of: '공통 3 · 전용 2' },
]

const TOP3 = ['큰 글자를 모든 글자에 적용', '고대비 화면의 알림 창도 잘 보이게', '직원을 불러도 고른 내용 유지']

const CHECKS: { title: string; who: string; on?: number; big?: string; label: string; why: string; how: string }[] = [
  { title: '화면 글자가 잘 보이는지', who: '카페', on: 4, label: '글자가 잘 보였다', why: '개선 후 화면을 휴대폰이나 컴퓨터로 사용한 11명 가운데 4명만 글자가 잘 보였다고 답했습니다.', how: '실제 크기의 화면에서 다시 확인' },
  { title: '남은 시간 알림 창이 재촉하는 느낌을 주는지', who: '카페', on: 6, label: '재촉받는 느낌이 든다', why: '화면 사진만 본 11명 가운데 6명이 재촉받는 느낌이 든다고 답했습니다.', how: '실제 사용 환경에서 다시 확인' },
  { title: '실제 기기에 연결해도 잘 작동하는지', who: '공통', big: '고궁과 카페 모두', label: '캐어유의 조언', why: '캐어유가 두 키오스크 모두 실제 기기에 연결해 다시 시험해야 한다고 조언했습니다.', how: '실제 기기에 연결해 시험' },
]

// 카드 제목은 기록으로 답하려는 질문입니다. 두 키오스크에 같은 질문은 한 카드에 묶습니다.
// 고궁은 임시로 채운 내용입니다(12/29 Rom 요청). 시제품(cfk-app.vercel.app/kiosk-tour)에 실제로 있는 버튼과 단계로만 적었고,
// 고궁 팀의 GA4 자료를 받으면 바꿉니다.
// 카드마다 제목 한 줄, 내용 세 줄로 맞춥니다(12/29 Rom). 공통은 고궁·카페·기록, 전용은 화면·버튼·기록입니다.
type Question = { q: string; who: '공통' | '고궁 전용' | '카페 전용'; icon: ReactNode; rows: [string, string][] }
const QUESTIONS: Question[] = [
  {
    q: '발권과 주문을 끝까지 마치나요?',
    who: '공통',
    icon: <path d="M5 21V4M5 4.5h12.5l-2.8 4 2.8 4H5" />,
    rows: [['고궁', '표 종류 선택부터 발권 완료까지'], ['카페', '주문 시작부터 결제까지'], ['기록', '그만둔 화면, 화면마다 머문 시간']],
  },
  {
    q: '도움 기능을 쓰나요?',
    who: '공통',
    icon: <><circle cx="12" cy="12" r="9.5" /><circle cx="12" cy="7.2" r="1.1" /><path d="M7.5 10.2l4.5 1 4.5-1M12 11.2v3M9.6 18l2.4-3.8 2.4 3.8" /></>,
    rows: [['고궁', '선명하게, 화면 내리기, 큰 글자, 음성 안내'], ['카페', '큰 글씨, 고대비, 낮은 화면, 음성 안내'], ['기록', '켠 횟수, 켜 둔 시간']],
  },
  {
    q: '어디에서 혼자 하기 어려워하나요?',
    who: '공통',
    icon: <><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15L6 16.5Z" /><path d="M10 20.8h4M12 5V3" /></>,
    rows: [['고궁', "'직원 도움' 버튼"], ['카페', "'직원 부르기' 버튼"], ['기록', '버튼을 누른 화면']],
  },
  {
    q: '무료 입장 대상인지 미리 알아보나요?',
    who: '고궁 전용',
    icon: <><path d="M3.5 7h17v3.2a1.9 1.9 0 0 0 0 3.6V17h-17v-3.2a1.9 1.9 0 0 0 0-3.6V7Z" /><path d="m9.2 12 2 2 3.6-3.8" /></>,
    rows: [['화면', '첫 화면'], ['버튼', "'무료 입장 대상자인지 궁금하신가요?'"], ['기록', '누른 횟수, 자가진단을 마친 횟수']],
  },
  {
    q: '이전 화면으로 돌아가는 버튼을 찾나요?',
    who: '카페 전용',
    icon: <path d="M9 6 4 11l5 5M4.5 11H15a5 5 0 0 1 0 10h-2.5" />,
    rows: [['화면', '온도와 수량을 고르는 화면 등'], ['버튼', "'메뉴로 돌아가기' 같은 이전 버튼"], ['기록', '버튼을 누른 때']],
  },
]

function QuestionBody({ e }: { e: Question }) {
  return (
    <>
      <div className="events__top">
        <svg className="aicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {e.icon}
        </svg>
        <span className={e.who === '공통' ? 'who' : 'who who--only'}>{e.who}</span>
      </div>
      <h4>{e.q}</h4>
      <dl className="facts3">
        {e.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </>
  )
}

// 휴대폰은 4장 '개선 방법'처럼 한 장씩 넘기는 카드, 태블릿과 컴퓨터는 다섯 장을 한눈에 봅니다(12/29 Rom).
function Questions() {
  const wide = useWide('(min-width: 48rem)')
  if (!wide)
    return (
      <div className="story story--ask events events--deck">
        <CardDeck title="GA4로 답할 질문" cards={QUESTIONS.map((e) => ({ kind: 'ask', topic: 0, title: e.q, face: <QuestionBody e={e} /> }))} />
      </div>
    )
  return (
    <ul className="events">
      {QUESTIONS.map((e) => <li key={e.q}><QuestionBody e={e} /></li>)}
    </ul>
  )
}

const ADVICE_FILES = [
  { src: 'advice-palace.pdf', name: '고궁_NIA자문결과.pdf', size: '2MB' },
  { src: 'advice-cafe.pdf', name: '카페_NIA자문결과.pdf', size: '1.5MB' },
  { src: 'advice-careyou.pdf', name: '고궁·카페_캐어유자문결과.pdf', size: '0.2MB' },
]

export function Ending() {
  return (
    <article className="chapter" id="homework">
      <ChapterBand num="5" title="앞으로의 계획" />

      <Scene>
        <p className="lead">
          NIA와 캐어유의 자문으로 찾은 고칠 점을 실제 기기와 실제 사용 환경에서 검증하고, GA4로 사용 기록을 모아 다음 개선에 반영할 계획입니다.
        </p>
        <ol className="kpi">
          {KPI.map((k) => (
            <li key={k.step}>
              <span className="kpi__step">{k.step}</span>
              <strong>{k.n}<small>{k.unit}</small></strong>
              <b>{k.what}</b>
              <span>{k.of}</span>
            </li>
          ))}
        </ol>
      </Scene>

      <Scene id="hw-advice">
        <StepTitle no="5.1" step="1단계">전문가 자문 진단 결과</StepTitle>

        <section className="plan">
          <h4>(1) 자문 기관 및 역할</h4>
          <dl className="orgs">
            <div>
              <dt>NIA <small>한국지능정보사회진흥원</small></dt>
              <dd>배리어프리 키오스크 제작과 기술을 컨설팅하는 공공기관입니다.</dd>
            </div>
            <div>
              <dt>캐어유</dt>
              <dd>고령층에게 디지털 기기 사용법을 가르치고 교육용 키오스크를 만드는 기업입니다.</dd>
            </div>
          </dl>
        </section>

        <section className="plan">
          <h4>(2) NIA·캐어유 진단 비교 요약</h4>
          <p>NIA는 「무인정보단말기 접근성 표준」의 40개 지표로 진단했습니다. 네모 하나가 지표 하나입니다.</p>
          <div className="gauges">
            <Gauge name="고궁 키오스크" fix={12} ok={3} good={['네 단계 진행 표시', "모든 화면에 있는 '직원 도움' 버튼", '늘 같은 자리에 있는 이전 버튼']} />
            <Gauge name="카페 키오스크" fix={4} ok={8} good={['남은 시간 안내', '결제 직전 금액 확인 창', '카드 넣는 그림', '큰 주문번호']} />
          </div>
          <aside className="views">
            <b>카페를 본 두 기관의 의견</b>
            <p>색상 구분은 의견이 달랐습니다. 캐어유는 기준을 충족한다고 보았고, NIA는 고쳐야 한다고 보았습니다. 음성 안내는 캐어유도 미흡하다고 평가했습니다.</p>
          </aside>
        </section>

        <section className="plan">
          <h4>(3) 개선 필요 항목</h4>
          <p>고칠 항목은 고궁 7개, 카페 9개입니다. 두 기관의 의견을 함께 모았으므로 위의 지표 수와는 다릅니다.</p>
          <section className="top3">
            <h5>가장 먼저 고칠 3가지 <span>고궁</span></h5>
            <ol>{TOP3.map((t) => <li key={t}>{t}</li>)}</ol>
            <p>NIA가 고궁 종합 진단에서 짚은 문제 가운데 골랐습니다.</p>
          </section>
          <Areas name="고궁 키오스크" areas={PALACE} openFirst />
          <Areas name="카페 키오스크" areas={CAFE} />
        </section>
      </Scene>

      {/* 카페로 적은 두 항목은 모두 카페 설문(Q28, Q21)에서 나온 수치입니다. */}
      <Scene id="hw-device">
        <StepTitle no="5.2" step="2단계">실제 기기와 실사용 환경 검증</StepTitle>
        <p className="lead">글자 크기와 남은 시간 알림은 실제 기기에서 다시 검증해야 합니다. 카페 설문에서는 휴대폰, 컴퓨터, 화면 사진으로만 확인했습니다.</p>
        <ul className="checks">
          {CHECKS.map((c) => (
            <li key={c.title}>
              <h4>{c.title}</h4>
              <div className="checks__fig">
                {c.on ? (
                  <DotSet dots={[{ survey: 'cafe', total: 11, on: c.on, caption: c.label, label: `11명 가운데 ${c.on}명이 '${c.label}'고 답함` }]} />
                ) : (
                  <p className="checks__big"><span>{c.label}</span>{c.big}</p>
                )}
              </div>
              <dl className="facts3">
                <div><dt>대상</dt><dd>{c.who}</dd></div>
                <div><dt>근거</dt><dd>{c.why}</dd></div>
                <div><dt>확인 방법</dt><dd>{c.how}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </Scene>

      <Scene id="hw-usage">
        <StepTitle no="5.3" step="3단계">GA4 사용 기록 기반 행동 분석</StepTitle>
        <p className="lead">GA4는 웹 화면에서 어떤 버튼을 눌렀는지 모아 보여 주는 구글의 분석 도구입니다. <span className="nextline">GA4로 아래와 같은 내용을 수집할 예정입니다.</span></p>
        <Questions />
      </Scene>

      {/* 자문 파일은 이메일과 이름을 지운 것만 올립니다(12/23 Rom). 원본은 저장소에 넣지 않습니다. */}
      <Scene id="hw-files">
        <section className="plan plan--files">
          <h4>부록: 자문 결과 파일</h4>
          <ul className="files">
            {ADVICE_FILES.map((f) => (
              <li key={f.src}>
                <a href={`${import.meta.env.BASE_URL}files/${f.src}`} download={f.name}>
                  <span>
                    <b>{f.name}</b>
                    <small>PDF {f.size}</small>
                  </span>
                  <span className="files__go">내려받기</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Scene>
    </article>
  )
}
