import { ChapterBand, MethodHead, ProgressSteps, Scene, Speaker } from '../components/parts'

// 4장. 시니어 사용자를 위한 권고안
// 문장은 구성안 문서의 '장면별 전문'에서 확정된 것만 옮깁니다. 여기서 고쳐 쓰지 않습니다.
// 2장이 '우리가 두 곳에서 해 본 것'이라면, 4장은 '다른 곳도 하면 좋은 것'입니다.
// 새 숫자는 넣지 않고, 근거는 앞 장으로 이어지는 표시로만 보여 줍니다.

type Evidence = { label: string; href: string }

type Recommendation = {
  num: number
  title: string
  drawing: string // Rom이 그릴 작은 그림 (2·3장의 방법 그림과 같은 것)
  text: string
  questions: string[]
  evidence: Evidence[]
}

const NIA: Evidence = { label: 'NIA 자문', href: '#method' }

const RECOMMENDATIONS: Recommendation[] = [
  {
    num: 1,
    title: '쉬운 우리말로',
    drawing: '어려운 말이 쉬운 말로 바뀌는 모습',
    text: '꼭 알아야 할 조건은 괄호나 작은 글자에 숨기지 말고, 문장으로 풀어 써야 해요. 고른 내용도 읽자마자 뜻을 알 수 있는 말이면 좋아요.',
    questions: [
      '괄호 속에 꼭 알아야 할 조건이 숨어 있지 않나요?',
      '장바구니만 보고 무엇을 골랐는지 알 수 있나요?',
      '한국어 화면인데 영어로만 적힌 버튼은 없나요?',
    ],
    evidence: [
      { label: '1장 고궁 ①', href: '#ch1-palace' },
      { label: '1장 카페 ③', href: '#ch1-cafe' },
      { label: '3장 방법 1', href: '#s3-2' },
      NIA,
    ],
  },
  {
    num: 2,
    title: '버튼에 이름과 할 일을',
    drawing: '이름표가 붙은 버튼',
    text: '그림이나 기호, 숫자만 있는 버튼에는 이름을 붙여야 해요. 이름에는 누르면 무슨 일이 생기는지 적고, 단계 표시는 실제로 거치는 단계와 맞추면 좋아요.',
    questions: [
      '글자 없이 그림이나 기호, 숫자만 있는 버튼은 없나요?',
      "'닫기'처럼 누른 뒤에 어떻게 될지 모르는 이름은 없나요?",
      '단계 표시가 실제로 거치는 단계와 같나요?',
    ],
    evidence: [
      { label: '1장 카페 ①④⑤', href: '#ch1-cafe' },
      { label: '1장 고궁 ②⑤', href: '#ch1-palace' },
      { label: '3장 방법 2', href: '#s3-3' },
      NIA,
    ],
  },
  {
    num: 3,
    title: '알아야 할 것은 먼저, 고를 것은 하나씩',
    drawing: '하나씩 차례로 놓인 선택지',
    text: '무료 대상이나 요금 같은 조건은 고르기 전에 알려 주고, 요금이 바뀌면 바로 그 순간에 알려야 해요. 한 화면에서는 한 가지만 묻는 게 좋아요.',
    questions: [
      '다 고른 뒤에야 "매표소로 가세요" 같은 안내가 뜨지 않나요?',
      '인원이 늘어 요금이 바뀔 때 화면이 알려 주나요?',
      '한 화면에서 한 가지씩만 묻나요?',
    ],
    evidence: [
      { label: '1장 고궁 ③⑥', href: '#ch1-palace' },
      { label: '1장 카페 ③', href: '#ch1-cafe' },
      { label: '3장 방법 3', href: '#s3-4' },
    ],
  },
  {
    num: 4,
    title: '막히면 바로 도움 기능을',
    drawing: '도움 버튼을 누르는 손',
    text: '큰 글씨·고대비·음성 안내·직원 부르기 같은 도움 버튼은 모든 화면의 같은 자리에, 이름과 함께 두어야 해요. 글자는 처음부터 크게 보여 주는 게 좋아요.',
    questions: [
      '알림 창이 떠 있을 때도 도움 버튼을 누를 수 있나요?',
      '음성 안내를 멈추고 다시 들을 수 있나요?',
      '도움을 부른 뒤에도 하던 화면이 그대로 남아 있나요?',
    ],
    evidence: [
      { label: '1장 고궁 ④', href: '#ch1-palace' },
      { label: '1장 카페 ⑥', href: '#ch1-cafe' },
      { label: '3장 방법 4', href: '#s3-5' },
      NIA,
    ],
  },
]

export function Chapter4() {
  return (
    <article className="chapter" id="ch4">
      {/* 4-1 */}
      <ChapterBand num="4" title="시니어 사용자를 위한 권고안">
        <ProgressSteps current="all" />
      </ChapterBand>
      <Scene>
        <Speaker kind="reader" who="시니어 인물 (궁금해하는 표정)">
          다른 키오스크도 이렇게 바뀔 수 있을까?
        </Speaker>
        <p className="lead">
          앞서 시니어 참여자들이 고치기 전 화면과 고친 화면을 사용해 보며 알게 된 것을 네 가지 권고로 묶었어요.
          권고마다 붙인 질문으로, 다른 키오스크도 바로 점검해 볼 수 있어요.
        </p>
        {/* 네 권고를 미리 보여 주는 목차. 누르면 그 권고로 내려갑니다. */}
        <ol className="rec-summary" aria-label="네 가지 권고">
          {RECOMMENDATIONS.map((r) => (
            <li key={r.num}>
              <a href={`#s4-${r.num + 1}`}>
                <span className="rec-summary__num">권고 {r.num}</span>
                <span className="rec-summary__title">{r.title}</span>
                <span className="rec-summary__arrow" aria-hidden="true">↓</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="footnote">
          *NIA(한국지능정보사회진흥원)의 자문과 「무인정보단말기 접근성 표준」을 참고했습니다.
        </p>
      </Scene>

      {/* 4-2 ~ 4-5 */}
      {RECOMMENDATIONS.map((r) => (
        <Scene key={r.num} id={`s4-${r.num + 1}`}>
          <MethodHead label="권고" num={r.num} title={r.title} drawing={r.drawing} />
          <div className="rec">
            <p className="rec__text">{r.text}</p>
            {/* 빈 네모 칸은 눌러서 체크되지 않는 그림입니다. */}
            <ul className="checklist" aria-label="점검 질문">
              {r.questions.map((q) => (
                <li key={q}>
                  <span className="checklist__box" aria-hidden="true" />
                  {q}
                </li>
              ))}
            </ul>
            <p className="evidence">
              <span className="evidence__label">근거</span>
              {r.evidence.map((e) => (
                <a key={e.label} className="evidence__chip" href={e.href}>
                  {e.label}
                </a>
              ))}
            </p>
          </div>
        </Scene>
      ))}

      {/* 4-6 */}
      <Scene>
        <p className="bridge">하지만 화면을 고치는 것만으로는 풀리지 않는 일도 남아 있어요.</p>
        <Speaker kind="reader" who="시니어 인물 (생각하는 표정)">
          그럼 아직 남은 건 뭘까?
        </Speaker>
      </Scene>
    </article>
  )
}
