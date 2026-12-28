// 맨 아래: 조사 안내와 만든 사람들
// 정보를 밝히는 자리라 명사로 끝맺는 짧은 줄로 씁니다(Rom 결정 12/16). 숫자 옆 꼬리표 이름과 같은 이름을 씁니다.
// 4장 근거 표시 'NIA 자문'이 이곳(id method)으로 이어집니다.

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
  {
    name: '바깥 통계',
    lines: ['과학기술정보통신부, 『2025년 키오스크 정보접근성 현황 조사』', '서울AI재단, 『2025년 서울시민 디지털역량실태조사』(2026)'],
  },
]

const CREDITS: Row[] = [
  { name: '주관', lines: ['코드포코리아'] },
  { name: '후원', lines: ['아름다운재단 공익콘텐츠 제작 지원사업'] },
  { name: '고궁 키오스크 팀', lines: ['플루잇토 PM·기획·디자인·QA', '진호 개발', '슬기로운 생활 제안·행정 지원·개발'] },
  { name: '카페 키오스크 팀', lines: ['새롬 기획·디자인·퍼블리싱', '도윤 개발·코드 검토·QA'] },
  { name: '웹 데이터 리포트', lines: ['김새롬', '플루잇토'] },
  { name: '함께한 곳', lines: ['동작구 자원봉사센터(설문 진행)', 'NIA(자문)', '캐어유(자문)'] },
  { name: '고마운 분들', lines: ['함께투어와 설문에 참여해 주신 시니어 참여자분들'] },
]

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
      {/* 12/17 Rom: 표지 아래에 있던 '코드포코리아 · 2026년 12월'을 맨 아래 카피라이트로 옮김 */}
      <footer className="sitefoot">
        <p>© 코드포코리아 · 2026년 12월</p>
      </footer>
    </article>
  )
}
