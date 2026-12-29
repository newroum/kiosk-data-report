import type { ReactNode } from 'react'
import { ChapterBand, Notes, Ref, Scene } from '../components/parts'

// 결말 '앞으로의 계획' (12/29 Rom: '남은 숙제'와 '앞으로의 개선 계획'을 합치고, 진단 → 검증 → 실행 순서로 다시 짬)
// 1단계 전문가 자문, 2단계 실제 기기와 실제 사용 환경, 3단계 GA4 사용 기록. 자문 파일은 맨 끝 부록에 둡니다.
// 수치와 사실은 자문 결과 파일(NIA 고궁·카페 2026.11.25, 캐어유 2026.11.24)과 설문(src/data/numbers.ts)에서만 옮깁니다.
// '기관이 운영으로 풀어야 할 일'은 뺐습니다(12/29 Rom: 다른 분이 가져감).

// 표: 휴대폰에서는 한 줄이 카드 하나가 되고, 칸마다 열 이름이 붙습니다.
// 화면 배치를 바꿔도 화면 낭독기가 표로 읽도록 role을 적습니다.
function DataTable({ name, cols, rows, className = '' }: { name: string; cols: string[]; rows: ReactNode[][]; className?: string }) {
  return (
    <table className={`dtable ${className}`} role="table" aria-label={name}>
      <thead role="rowgroup">
        <tr role="row">
          {cols.map((c) => (
            <th key={c} role="columnheader" scope="col">{c}</th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row, r) => (
          <tr key={r} role="row">
            {row.map((cell, i) =>
              i === 0 ? (
                <th key={i} role="rowheader" scope="row">{cell}</th>
              ) : (
                <td key={i} role="cell" data-label={cols[i]}><div>{cell}</div></td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

type Area = { tag: '시각' | '청각' | '인지·언어' | '운동·조작'; items: { title: string; line: string }[] }

// 고칠 대상으로 나눕니다. 시각: 보이는 것 / 청각: 소리로 듣는 것 / 인지·언어: 말과 안내 / 운동·조작: 누르고 이어 가는 것
const PALACE: Area[] = [
  {
    tag: '시각',
    items: [
      { title: '큰 글자를 모든 글자에 적용', line: '지금은 큰 글자를 켜면 상품 금액이 오히려 작아집니다.' },
      { title: '고대비 화면의 알림 창도 잘 보이게', line: '할인 안내 창의 글자와 버튼이 바탕색에 묻혀 읽기 어렵습니다.' },
    ],
  },
  {
    tag: '청각',
    items: [{ title: '음성 안내 조절 기능 추가', line: '다시 듣기, 멈춤, 음량 조절 버튼을 모든 화면에 넣습니다.' }],
  },
  {
    tag: '인지·언어',
    items: [{ title: "'LANGUAGE' 버튼을 '언어 변경'으로", line: '한국어 화면에서는 버튼 이름도 한국어로 적습니다.' }],
  },
  {
    tag: '운동·조작',
    items: [
      { title: '남은 시간을 미리 알리기', line: "시간이 끝나기 20초 전부터 알리고, '시간 연장' 버튼을 함께 보여 줍니다." },
      { title: '직원을 불러도 고른 내용 유지', line: '지금은 시간이 지나면 첫 화면으로 돌아가고, 고른 입장권 수량이 지워집니다.' },
      { title: '무료 입장 확인 창의 버튼이 잘리지 않게', line: '창을 끝까지 내려도 마지막 버튼 두 개가 다 보이지 않습니다.' },
    ],
  },
]

const CAFE: Area[] = [
  {
    tag: '시각',
    items: [
      { title: '고른 항목을 색이 아닌 표시로도 알리기', line: "지금은 진행 단계와 검색 결과에서 고른 메뉴를 색으로만 구분하므로, 체크 표시나 '선택됨' 글자를 더합니다." },
      { title: '글자 크기를 단계별로 고르기', line: '지금은 화면 전체의 글자를 단계별로 키우는 기능이 없습니다.' },
      { title: '첫 화면에도 고대비 적용', line: '지금은 첫 화면에서 고대비가 적용되지 않습니다.' },
    ],
  },
  {
    tag: '청각',
    items: [
      { title: '음성 안내가 모든 선택지를 읽게', line: '화면이 바뀔 때마다 설명하고, 원하는 선택지를 골라 들을 수 있게 합니다.' },
      { title: '다시 듣기와 음량 조절 버튼을 늘 보이게', line: "지금은 '음성 안내'를 켜야 두 버튼이 나타납니다." },
    ],
  },
  {
    tag: '인지·언어',
    items: [
      { title: "장바구니의 '×' 버튼에 '상품 삭제'라고 적기", line: '지금은 기호만 있어 무슨 버튼인지 알아보기 어렵습니다.' },
      { title: "'직원 부르기'를 누른 뒤 안내를 오래 보여 주기", line: "'곧 도와드릴게요' 같은 안내를 10초 이상 보여 줍니다." },
      { title: '아직 쓸 수 없는 언어 선택 숨기기', line: '언어 선택 기능을 만들기 전까지 버튼을 보여 주지 않습니다.' },
    ],
  },
  {
    tag: '운동·조작',
    items: [{ title: '낮은 화면에서도 도움 버튼 유지', line: '지금은 낮은 화면에서 검색 자판을 열면 아래쪽 도움 버튼이 모두 사라집니다.' }],
  },
]

function Areas({ name, areas }: { name: string; areas: Area[] }) {
  return (
    <section className="areas">
      <h5>
        {name} <span>{areas.reduce((n, a) => n + a.items.length, 0)}개</span>
      </h5>
      <dl>
        {areas.map((a) => (
          <div key={a.tag}>
            <dt>{a.tag}</dt>
            <dd>
              <ul>
                {a.items.map((it) => (
                  <li key={it.title}>
                    <b>{it.title}</b>
                    <p>{it.line}</p>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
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
          NIA와 캐어유의 자문으로 놓친 부분을 확인했습니다. 1단계에서 자문 진단을 정리하고, 2단계에서 실제 기기와 실제 사용 환경에서 검증합니다. 3단계에서는 GA4로 실제 사용 기록을 모아 분석하고 다음 개선에 반영할 계획입니다.
        </p>
      </Scene>

      <Scene id="hw-advice">
        <StepTitle no="5.1" step="1단계">전문가 자문 진단 결과 <span className="nowrap">(고궁·카페)</span></StepTitle>

        <section className="plan">
          <h4>(1) 자문 기관 및 역할</h4>
          <dl className="advisors">
            <div>
              <dt>NIA(한국지능정보사회진흥원)</dt>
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
          <p>
            NIA는 고궁에서 12개, 카페에서 4개 지표를 고쳐야 한다고 진단했습니다. 「무인정보단말기 접근성 표준」의 40개 지표 가운데 화면만 보고 판단할 수 있었던 지표만 센 결과입니다.
          </p>
          <DataTable
            name="NIA와 캐어유의 진단 비교"
            className="dtable--compare"
            cols={['구분', 'NIA 판단 가능 지표', '기준 충족', '개선 필요', '캐어유가 꼽은 강점', '비고']}
            rows={[
              ['고궁', <><strong>15개</strong> / 40개</>, <strong>3개</strong>, <strong>12개</strong>, "네 단계 진행 표시, 모든 화면에 있는 '직원 도움' 버튼, 늘 같은 자리에 있는 이전 버튼", '없음'],
              ['카페', <><strong>12개</strong> / 40개</>, <strong>8개</strong>, <strong>4개</strong>, '남은 시간 안내, 결제 직전 금액 확인 창, 카드 넣는 그림, 큰 주문번호', <>음성 안내는 캐어유도 미흡하다고 평가. 색상 구분은 두 기관의 의견이 다름<Ref n={5} /></>],
            ]}
          />
          <Notes start={5} items={['카페 키오스크의 색상 구분을 두고 캐어유는 기준을 충족한다고 보았고, NIA는 고쳐야 한다고 보았습니다.']} />
        </section>

        <section className="plan">
          <h4>(3) 개선 필요 항목</h4>
          <p>
            고칠 항목은 고궁 7개, 카페 9개입니다. 두 기관의 의견을 함께 모았으므로 위 표의 지표 수와는 다릅니다. 무엇을 고치는지에 따라 네 영역으로 나눴습니다.
          </p>
          <Areas name="고궁 키오스크" areas={PALACE} />
          <Areas name="카페 키오스크" areas={CAFE} />
        </section>
      </Scene>

      {/* 카페로 적은 두 항목은 모두 카페 설문(Q28, Q21)에서 나온 수치입니다. */}
      <Scene id="hw-device">
        <StepTitle no="5.2" step="2단계">실제 기기와 실사용 환경 검증</StepTitle>
        <p className="lead">글자 크기와 남은 시간 알림은 실제 기기에서 다시 검증해야 합니다. 카페 설문에서는 휴대폰, 컴퓨터, 화면 사진으로만 확인했습니다.</p>
        <DataTable
          name="실제 기기에서 검증할 항목"
          className="dtable--check"
          cols={['검증 항목', '대상', '근거', '확인 방법']}
          rows={[
            ['화면 글자가 잘 보이는지', '카페', <>개선 후 화면을 휴대폰이나 컴퓨터로 사용한 11명 중 <strong>4명</strong>만 글자가 잘 보였다고 답함</>, '실제 크기의 화면에서 다시 확인'],
            ['남은 시간 알림 창이 재촉하는 느낌을 주는지', '카페', <>화면 사진만 본 11명 중 <strong>6명</strong>이 재촉받는 느낌이 든다고 답함</>, '실제 사용 환경에서 다시 확인'],
            ['실제 기기에 연결해도 잘 작동하는지', '공통', '캐어유가 두 키오스크 모두 다시 시험해야 한다고 조언함', '실제 기기에 연결해 시험'],
          ]}
        />
      </Scene>

      <Scene id="hw-usage">
        <StepTitle no="5.3" step="3단계">GA4 사용 기록 기반 행동 분석</StepTitle>
        <p className="lead">
          GA4는 웹 화면에서 어떤 버튼을 눌렀는지 모아 보여 주는 구글의 분석 도구입니다. 카페 키오스크 시제품에서 네 가지를 먼저 확인할 계획입니다.
        </p>
        <DataTable
          name="GA4로 측정할 항목"
          className="dtable--measure"
          cols={['확인 항목', '측정 내용', '목적']}
          rows={[
            ['주문 완료 여부', '주문을 그만둔 화면, 화면마다 머문 시간', '주문을 끝까지 마치는지 확인'],
            ['이전 버튼 사용', "'메뉴로 돌아가기' 같은 이전 버튼을 누른 때", '이전 화면으로 돌아가는 버튼을 찾는지 확인'],
            ['도움 기능 사용', '큰 글씨, 고대비, 낮은 화면, 음성 안내를 켠 횟수와 켜 둔 시간', '도움 기능을 쓰는지 확인'],
            ['직원 호출', "'직원 부르기'를 누른 화면", '혼자 하기 어려운 곳을 확인'],
          ]}
        />
        {/* 고궁 키오스크에서 모을 기록은 자료를 받으면 여기에 넣습니다(12/24 Rom: 그때까지 빈 자리 문구를 숨김). */}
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
