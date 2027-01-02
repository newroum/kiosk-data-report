// 맨 아래: 조사 안내와 만든 사람들
// 정보를 밝히는 자리라 명사로 끝맺는 짧은 줄로 씁니다(Rom 결정 12/16). 숫자 옆 꼬리표 이름과 같은 이름을 씁니다.
// 4장 근거 표시 'NIA 자문'이 이곳(id method)으로 이어집니다.

import type { ReactNode } from 'react'
import { Notes } from '../components/parts'
import { kcaSenior } from '../data/numbers'

const NOTICE_URL = 'https://www.law.go.kr/행정규칙/디지털취약계층의정보접근및이용편의증진을위한고시'
const GUIDE_URL = 'https://smart.seoul.go.kr/board/41/7241/board_view.do'

// 본문의 작은 번호 1~5와 같은 순서입니다. 본문 아래에 있으면 헷갈려서 맨 아래로 모았습니다(12/30 Rom)
const SOURCES: ReactNode[] = [
  <>
  서울AI재단, <a href="https://saif.or.kr/research-report" target="_blank" rel="noreferrer">『2025년 서울시민 디지털역량실태조사』</a>(2026), 19세 이상 서울시민 5,500명(55세 이상 2,500명) 가운데 키오스크 이용자의 응답.
  </>,
  <>
  한국소비자원, <a href="https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE10476759" target="_blank" rel="noreferrer">『고령소비자 비대면 거래 실태조사』</a>(2020), 65세 이상 키오스크 이용자 {kcaSenior.total}명, 복수 응답 가운데 일부.
  </>,
  <>
  한국소비자원, <a href="https://clik.nanet.go.kr/clikr-collection/policyinfo/207/1037/2022/CLIKC6337614063940252_attach_1.pdf" target="_blank" rel="noreferrer">『키오스크(무인정보단말기) 이용 실태조사』</a>(2022), 38-46쪽. 당시 기준은 글자 높이 12mm, 화면 높이 1,220mm입니다.
  </>,
  <>
  <a href={NOTICE_URL} target="_blank" rel="noreferrer">「디지털취약계층의 정보 접근 및 이용 편의 증진을 위한 고시」</a>(과학기술정보통신부고시 제2026-1호, 2026. 1. 22. 시행), 별표 5, <span className="nowrap">7.h(방법 1)</span>, 7.f(방법 2), 7.c(방법 3), 3.g(방법 4).
  </>,
  <>
  서울디지털재단, <a href={GUIDE_URL} target="_blank" rel="noreferrer">『고령층 친화 디지털 접근성 표준: 무인정보단말기(키오스크) 적용가이드』</a>(2021), 11-12쪽.
  </>,
]

type Row = { name: string; lines: string[] }

const SURVEYS: Row[] = [
  { name: '현장 조사', lines: ['2026년 4~5월', '박물관·미술관·고궁·공연장 11곳, 키오스크 12대 직접 사용'] },
  {
    name: '함께투어',
    lines: [
      '2026년 8월',
      '시니어 18명(51~73세, 여성 11명·남성 7명)',
      '고궁 키오스크·카페 키오스크 사용 후 응답, 운영진 관찰',
    ],
  },
  {
    name: '고궁 개선 전·후 설문',
    lines: [
      '2026년 10~11월',
      '시니어 18명(57~76세, 여성 17명·남성 1명)',
      '개선 전·개선 후 화면 사용 후 응답, 이 중 12명은 진행자에게 단체 요금·야간관람 설명을 들은 뒤 응답',
    ],
  },
  {
    name: '카페 개선 후 설문',
    lines: ['2026년 11월', '시니어 11명(50~70대)', '개선 후 화면을 휴대폰·컴퓨터로 사용 후 응답'],
  },
  { name: '전문가 자문', lines: ['NIA', '「무인정보단말기 접근성 표준」으로 두 시제품 화면 점검', '캐어유', '고궁·카페 시제품 화면 검토'] },
]

const CREDITS: Row[] = [
  { name: '주관', lines: ['코드포코리아'] },
  { name: '후원', lines: ['아름다운재단 공익 콘텐츠 제작 지원사업'] },
  { name: '고궁 키오스크 팀', lines: ['플루잇토 PM·기획·디자인·QA', '진호 개발', '슬기로운 생활 제안·행정 지원·개발'] },
  { name: '카페 키오스크 팀', lines: ['새롬 기획·디자인·퍼블리싱', '도윤 개발·코드 검토·QA'] },
  { name: '웹 데이터 리포트', lines: ['김새롬', '플루잇토'] },
  { name: '함께한 곳', lines: ['동작구 자원봉사센터(설문 진행)', 'NIA(자문)', '캐어유(자문)'] },
  { name: '고마운 분들', lines: ['함께투어와 설문에 참여해 주신 시니어 참여자분들'] },
]

// 시제품의 디자인과 코드(2027-01-02 Rom). 주소를 받으면 url에 넣습니다. 비어 있으면 '준비 중'으로 보입니다.
type Share = { name: string; links: { label: string; url: string }[] }
const SHARES: Share[] = [
  { name: '고궁 키오스크', links: [{ label: 'Figma 디자인', url: '' }, { label: 'GitHub 코드', url: '' }] },
  { name: '카페 키오스크', links: [{ label: 'Figma 디자인', url: '' }, { label: 'GitHub 코드', url: 'https://github.com/Code-for-Korea/senior-cafe-kiosk-design' }] },
  { name: '웹 데이터 리포트', links: [{ label: 'GitHub 코드', url: 'https://github.com/newroum/kiosk-data-report' }] },
]

function ShareLinks() {
  return (
    <section className="share">
      <h2>공유 자료</h2>
      <ul>
        {SHARES.map((s) => (
          <li key={s.name}>
            <h3>{s.name}</h3>
            <p>
              {s.links.map((l) =>
                l.url ? (
                  <a key={l.label} className="share__go" href={l.url} target="_blank" rel="noreferrer" aria-label={`${s.name} ${l.label}, 새 창에서 열림`}>
                    {l.label}
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                    </svg>
                  </a>
                ) : (
                  <span key={l.label} className="share__go share__go--wait">{l.label} 준비 중</span>
                ),
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function List({ rows }: { rows: Row[] }) {
  return (
    <dl className="colophon__list">
      {rows.map((r) => (
        <div key={r.name}>
          <dt>{r.name}</dt>
          <dd>
            {r.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Method() {
  return (
    <article className="chapter colophon" id="method">
      <h2>조사 안내</h2>
      <List rows={SURVEYS} />
      <h2>만든 사람들</h2>
      <List rows={CREDITS} />
      <ShareLinks />
      <section className="sources">
        <h2>출처</h2>
        <Notes items={SOURCES} />
      </section>
      {/* 12/17 Rom: 표지 아래에 있던 '코드포코리아 · 2026년 12월'을 맨 아래 카피라이트로 옮김 */}
      <footer className="sitefoot">
        <p className="sitefoot__fund">이 리포트는 아름다운재단 '공익 콘텐츠 제작 지원사업'의 지원을 받아 만들었습니다.</p>
        <p>© 코드포코리아 · 2026년 12월</p>
      </footer>
    </article>
  )
}
