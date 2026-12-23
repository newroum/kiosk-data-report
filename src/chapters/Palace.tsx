import { DotGrid } from '../components/DotGrid'
import { FocusScroll } from '../components/FocusScroll'
import { MethodTag } from '../components/Fix'
import { Bridge, ChapterBand, Finding, Footnote, Scene, Speaker, StageHead } from '../components/parts'
import { ch1, ch3 } from '../data/numbers'

// 고궁 키오스크 (v2 새 구성, 12/21 Rom)
// 세 칸: 문제(함께투어) → 개선 → 결과(고궁 전·후 설문).
// 문장은 12/22 문장 편집안(Rom 확정)대로입니다. 본문·각주 합니다체, 말풍선만 말하는 그대로.
// 문제 칸과 개선 칸은 고정 화면(FocusScroll)입니다(12/22 Rom): 세로로 읽으면 화면이 그 자리로 움직여 크게 보입니다.
// 문제 칸 = 연한 회색 바탕·검은 띠 '개선 전 화면'(화면은 원래 색, 12/22 Rom), 개선 칸 = 라임 바탕·원래 색 화면·라임 띠 '개선 후 화면'.
// 문제 칸의 멈출 자리 다섯 곳(12/22 Rom, 화면 위에서 아래): 야간관람 안내 / 무료 입장 대상 안내 / 글자 / 수량 버튼 / 단체 요금. 단계 표시는 뺐습니다.
// 점의 뜻(12/23 Rom): 칠한 점의 수는 늘 바로 위 문장이 말하는 사람 수와 같습니다. 해낸 사람은 색 점(got), 막히거나 불편을 말한 사람은 검은 점.
// 단체 요금 문제 카드에는 점 그림이 없습니다: 3명은 빈칸에 스스로 적은 사람이라, 나머지 15명이 불편하지 않았다는 뜻이 아니기 때문입니다.
// 숫자 규칙: 같은 주제에 숫자를 두 번 붙이지 않습니다.
//  - 글자: 문제 칸은 함께투어 11/18(글자가 더 크거나 굵었으면), 결과 칸은 고궁 전·후 설문 13명 → 3명. 응답자가 다른 설문이라 잇지 않습니다(12/21 Rom).
//  - 무료 대상: 함께투어 13/18은 12/21에 원자료로 다시 셈. 오답 없이 고른 5명은 모두 '심하지 않은 장애인의 동행 보호자'만 골랐고
//    '수요일 외국인'을 고른 사람은 없어서, 수요일 무료 규정이 어느 쪽이든 숫자가 같습니다.
//  - '쉬웠다고 답한 12명 중 11명' 장면은 야간관람 카드와 같은 문항이라 겹쳐서 뺐고, 그 카드에 한 문장으로 넣었습니다.
//  - 결과 칸(12/22 Rom): 빈 점 그림 장면과 말풍선을 뺐고, '좋아진 점' 13명·9명을 한 장면으로 합쳤습니다. 숫자 그림은 점 그림 하나로 통일.
//  - 단체 요금 결과는 같은 18명의 개선 전 답(명확히 이해했다고 답한 7명)과 개선 후 답(10명부터인 것을 맞힌 17명)을 나란히 둡니다(12/22 13시 Rom, 새벽에 뺐던 7명을 다시 넣음).
//    앞은 스스로 평가한 답이고 뒤는 정답 문항이라 '늘었다'고 쓰지 않고, 무엇을 물었는지 문장과 점 이름에 드러냅니다.
//  - 결과 칸은 데이터가 말하는 만큼만 씁니다(12/22 Rom). 동작구 12명은 진행자에게 단체 요금·야간관람 설명을 듣고 답했고, 온라인 6명은 설명 없이 답했습니다.
//    야간관람 11명은 설명을 들은 12명 중 10명 + 설명 없이 답한 6명 중 1명으로 나눠 보여 줍니다. 단체 요금 17명에는 온라인 6명이 모두 맞혔다는 한 줄을 붙입니다.
//    맺음 문장은 뺐습니다(Rom이 더 생각하기로 함).
export function Palace() {
  return (
    <article className="chapter chapter--palace" id="palace">
      <ChapterBand num="2" title="고궁 키오스크">
        <p className="band__lead">
          입장권 한 장을 사는 동안 멈춘 곳과 바꾼 화면, 달라진 점입니다.
        </p>
      </ChapterBand>

      {/* ── 문제 ── */}
      <StageHead current={1} title="입장권을 사다가 멈춘 곳" id="palace-problem" />
      <Scene>
        <p>시니어 18명과 함께 고궁 키오스크를 직접 사용해 봤습니다.</p>
        <Footnote>
          2026년 8월, 51~73세 18명이 고궁 키오스크와 카페 키오스크를 사용한 뒤 응답했습니다.
        </Footnote>
        <img className="scene-photo" src={`${import.meta.env.BASE_URL}img/field-palace-kiosk.webp`} alt="고궁 키오스크. 입장권 수량을 고르는 화면이 켜져 있고, 옆에 한복 무료 입장 안내문이 붙어 있다." loading="lazy" />
      </Scene>

      <Scene id="ch1-palace">
        <Speaker kind="reader" who="할머니 (기대하는 표정)" senior={{ person: 'grandma', mood: 'hopeful' }}>
          입장권 한 장 사는 건 금방이겠지?
        </Speaker>
        <p className="scene-lead">
          고궁 키오스크는 관람의 첫 관문입니다. 시니어 참여자가 멈춘 다섯 곳입니다.
        </p>
        <FocusScroll
          tone="before"
          tint
          label="고궁 키오스크에서 멈춘 곳 다섯 곳"
          steps={[
            {
              title: '야간관람 안내',
              rect: [21.5, 17.2, 25.5, 4],
              focus: [3, 12, 64, 10.5],
              shot: { src: 'palace-before-full.webp', ratio: 1280 / 720, alt: '고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다.' },
              says: ['야간관람 제외? 밤에는 사용할 수 없다는 건가?'],
              children: (
                <>
                  <p>'(야간관람 제외)'의 의미를 제대로 파악한 사람은 <strong>18명 중 2명</strong>에 그쳤습니다.</p>
                  <DotGrid survey="tour" got total={18} on={ch1.palaceNightKnown.count} label="'(야간관람 제외)'의 의미를 제대로 파악한 사람은 18명 중 2명에 그쳤습니다." />
                  <p className="sub">
                    야간관람 입장권은 키오스크에서 살 수 없고, 미리 예매한 입장권만 발권할 수 있다는 뜻입니다.
                  </p>
                  <p className="sub">
                    발권이 쉬웠다고 답한 12명 중에서도 의미를 제대로 파악한 사람은 1명에 그쳤습니다.
                  </p>
                </>
              ),
            },
            {
              title: '무료 입장 대상 안내',
              rect: [18, 40.5, 64, 15.5],
              focus: [14, 38, 72, 20.5],
              shot: { src: 'palace-before-free.webp', ratio: 1280 / 720, alt: "개선 전 고궁 키오스크 화면 위에 알림 창이 뜬 모습을 다시 만든 그림. 알림 창에 '무인발권기는 무료티켓만 구입이 불가능합니다. 유인 매표소를 이용 하시기 바랍니다.'라고 적혀 있다." },
              says: ['경로우대는 첫 화면에서 미리 알려 주면 좋을 텐데.'],
              children: (
                <>
                  <p>무료 입장 대상을 정확히 고른 사람은 <strong>18명 중 5명</strong>에 그쳤습니다.</p>
                  <DotGrid survey="tour" got total={18} on={ch1.palaceFreeKnown.count} label="무료 입장 대상을 정확히 고른 사람은 18명 중 5명에 그쳤습니다." />
                  <p className="sub">
                    무료 입장권은 키오스크에서 발권할 수 없습니다. 그런데 이 사실은 입장권을 고른 뒤에야 알림 창으로 알려 줍니다.
                  </p>
                </>
              ),
            },
            {
              title: '글자',
              rect: [7.5, 52.5, 47, 6],
              focus: [6, 51, 50, 9],
              shot: { src: 'palace-before-full.webp', ratio: 1280 / 720, alt: '고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다.' },
              says: ['글자가 작아서 읽기가 힘들어…'],
              children: (
                <>
                  <p>
                    <strong>18명 중 11명</strong>이 글자가 더 크거나, 더 굵고 읽기 편하면 좋겠다고 답했습니다.
                  </p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceTextWish.count} label="18명 중 11명이 글자가 더 크거나, 더 굵고 읽기 편하면 좋겠다고 답했습니다." />
                  <p className="sub">입장권 이름과 가격, 설명이 한 줄에 작은 글자로 붙어 있습니다.</p>
                </>
              ),
            },
            {
              title: '수량 버튼',
              rect: [54, 52.5, 38.5, 6],
              focus: [50, 51, 45, 9],
              shot: { src: 'palace-before-full.webp', ratio: 1280 / 720, alt: '고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다.' },
              says: ['세 장 사려면 어떤 걸 눌러야 하지?'], // 연출로 넣은 말(12/23 Rom)
              children: (
                <>
                  <p>입장권 3장을 고르는 버튼 순서 네 가지를 모두 맞힌 사람은 <strong>18명 중 2명</strong>에 그쳤습니다.</p>
                  <DotGrid survey="tour" got total={18} on={ch1.palaceQty.count} label="입장권 3장을 고르는 버튼 순서 네 가지를 모두 맞힌 사람은 18명 중 2명에 그쳤습니다." />
                  <p className="sub">
                    '0' 버튼은 수량을 지우는 버튼이지만 버튼에는 숫자만 적혀 있습니다.
                  </p>
                </>
              ),
            },
            {
              title: '단체 요금',
              rect: [7.5, 52, 84.5, 22.5],
              focus: [5, 51, 90, 24.5],
              shot: { src: 'palace-before-full.webp', ratio: 1280 / 720, alt: '고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다.' },
              says: ['단체로 오면 할인된다고 처음부터 알려 줘야지.'],
              children: (
                <>
                  <p>10명부터 단체 요금으로 할인된다는 안내가 화면 어디에도 없습니다.</p>
                  <p className="sub">
                    18명 중 3명이 단체 할인 안내가 없거나 부족하다고 설문에 직접 적었습니다.
                  </p>
                </>
              ),
            },
          ]}
        />
      </Scene>

      <Scene>
        <Speaker kind="reader" who="할머니 (고개를 갸웃하는 모습)" senior={{ person: 'grandma', mood: 'puzzled' }}>
          그럼 화면을 어떻게 바꾸면 될까?
        </Speaker>
      </Scene>

      {/* ── 개선 ── */}
      <StageHead current={2} title="문제가 발견된 다섯 곳을 이렇게 바꿨습니다" id="palace-fix" />
      <Scene>

        <FocusScroll
          tone="after"
          tint
          label="고궁 키오스크의 개선 후 화면 다섯 곳"
          steps={[
            {
              title: '야간관람 안내',
              rect: [6, 63, 88, 9],
              focus: [5, 62, 60, 10.5],
              shot: { src: 'palace-after-ticket-type.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 입장권 종류 화면. 현장 구매와 사전 예매 버튼 아래에 '현장 09:00~18:00에 카드결제 가능', '예매 18:00~23:00에 예매한 티켓 가능'이 적혀 있다." },
              children: (
                <>
                  <MethodTag>쉬운 우리말로</MethodTag>
                  <p>결제 안내 끝에 붙어 있던 '(야간관람 제외)'를 빼고, 언제 무엇을 할 수 있는지 문장으로 적었습니다.</p>
                </>
              ),
            },
            {
              title: '무료 입장 대상 안내',
              rect: [20, 70.5, 60, 4.8],
              focus: [16, 67, 68, 11],
              shot: { src: 'palace-after-home.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 첫 화면. '시작하기' 버튼 아래에 '무료 입장 대상자인지 궁금하신가요?' 버튼이 있다." },
              children: (
                <>
                  <MethodTag>알아야 할 것은 먼저</MethodTag>
                  <p>입장권을 고르기 전, 첫 화면에서 무료 입장 대상인지 확인할 수 있습니다.</p>
                </>
              ),
            },
            {
              title: '글자',
              rect: [49.5, 92.5, 24, 7],
              focus: [36, 91, 52, 9],
              shot: { src: 'palace-after-bigtext.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 수량 선택 화면. 아래 도움 버튼 줄에서 '큰글자'가 켜져 있다." },
              children: (
                <>
                  <MethodTag>막히면 바로 도움 기능을</MethodTag>
                  <p>기본 글자를 키웠고, 더 크게 보려면 '큰글자' 버튼을 누르면 됩니다.</p>
                </>
              ),
            },
            {
              title: '수량 버튼',
              rect: [70.5, 42.5, 21, 6],
              focus: [50, 40, 48, 10],
              shot: { src: 'palace-after-group.webp', ratio: 960 / 540, alt: '고궁 키오스크 시제품의 수량 선택 화면. 개인 관람표와 단체 관람표 탭이 있고, 10명을 고르자 단체 관람표로 바뀌었다.' },
              children: (
                <>
                  <MethodTag>고를 것은 하나씩</MethodTag>
                  <p>뜻을 짐작해야 하는 버튼을 없애고, 하나 빼기와 하나 더하기 버튼만 남겼습니다.</p>
                </>
              ),
            },
            {
              title: '단체 요금',
              rect: [12, 37.1, 76, 25.8],
              focus: [8, 35, 84, 30],
              // 12/23 Rom: 10명이 되는 순간 뜨는 알림 창. 시제품에서 개인 관람표를 10명까지 올려 그대로 찍음
              shot: { src: 'palace-after-group-modal.webp', ratio: 1920 / 1080, alt: "고궁 키오스크 시제품의 수량 선택 화면 위에 알림 창이 뜬 모습. '10명이상의 관람객은 단체 관람표로 700원 할인된 가격으로 표를 구매하실 수 있어요. 단체 관람표로 발권하시겠습니까?'라고 묻고, '취소'와 '단체 관람' 버튼이 있다." },
              children: (
                <>
                  <MethodTag>알아야 할 것은 먼저</MethodTag>
                  <p>수량이 10명이 되면 단체 요금으로 바꿀지 묻습니다.</p>
                </>
              ),
            },
          ]}
        />
        <Speaker kind="reader" who="할머니 (궁금해하는 표정)" senior={{ person: 'grandma', mood: 'curious' }}>
          정말 더 쉬워졌을까?
        </Speaker>
      </Scene>

      {/* ── 결과 ── */}
      <StageHead current={3} title="개선 후 달라진 점" id="palace-result" />
      <Scene>
        <p className="lead">
          개선 효과는 설문을 따로 열어 확인했습니다. 시니어 18명이 개선 전 화면과 개선 후 화면을 모두 사용한 뒤 응답했습니다.
        </p>
        <Footnote>
          2026년 10~11월, 동작구 자원봉사센터에서 만난 12명과 온라인 참여자 6명이 응답했습니다. 동작구 참여자는 진행자에게 단체 요금과 야간관람 설명을 들은 뒤 답했습니다.
        </Footnote>
      </Scene>

      <div className="results">
      <Scene>
        <Finding>
          <p><strong>18명 중 14명</strong>이 개선 전보다 편해졌다고 답했습니다.</p>
          <DotGrid
            survey="palace"
            total={18}
            on={ch3.palaceEasier.count}
            label="18명 중 14명이 개선 전보다 편해졌다고 답했습니다."
          />
        </Finding>
        <Finding>
          <p>좋아진 점으로는 '화면 구성이 명확해짐'을 고른 사람이 <strong>13명</strong>으로 가장 많았습니다.</p>
          <DotGrid
            survey="palace"
            total={18}
            on={ch3.palaceClearerLayout.count}
            label="좋아진 점으로 '화면 구성이 명확해짐'을 고른 사람은 18명 중 13명이었습니다."
          />
        </Finding>
      </Scene>

      {/* 결과 이름표는 문제·개선 카드 이름과 같고, 순서도 같습니다: 야간관람 안내 → 무료 입장 대상 안내 → 글자 → 단체 요금 (12/22 Rom). 수량 버튼은 개선 후 설문에 문항이 없어 결과가 없습니다. */}
      <Scene id="s3-2">
        <h4 className="result-topic">야간관람 안내</h4>
        <Finding>
          <p>
            야간관람 이용 방법을 맞힌 사람은 대부분 설명을 함께 들은 사람이었습니다. 설명을 들은 <strong>12명 중에서는 10명</strong>이, 설명 없이 답한 <strong>6명 중에서는 1명</strong>이 맞혔습니다.
          </p>
          <div className="dots-pair">
            <DotGrid
              survey="palace"
              total={ch3.palaceNightTold.total}
              on={ch3.palaceNightTold.count}
              caption="설명을 들은 12명"
              label="야간관람 설명을 들은 12명 중에서는 10명이 맞혔습니다."
            />
            <DotGrid
              survey="palace"
              total={ch3.palaceNightUntold.total}
              on={ch3.palaceNightUntold.count}
              caption="설명 없이 답한 6명"
              label="설명 없이 답한 6명 중에서는 1명이 맞혔습니다."
            />
          </div>
        </Finding>
      </Scene>

      <Scene>
        <h4 className="result-topic">무료 입장 대상 안내</h4>
        <Finding>
          <p><strong>18명 중 9명</strong>이 무료 입장 조건을 명확히 이해하게 됐다고 답했습니다.</p>
          <DotGrid
            survey="palace"
            total={18}
            on={ch3.palaceFreeClear.count}
            label="18명 중 9명이 무료 입장 조건을 명확히 이해하게 됐다고 답했습니다."
          />
        </Finding>
      </Scene>

      <Scene id="s3-5">
        <h4 className="result-topic">글자</h4>
        <Finding>
          <p>
            개선 전 화면에서는 <strong>18명 중 13명</strong>이 글자를 키워 달라고 답했습니다. 개선 후 화면에서는 글자가 아직 작다고 답한 사람이 <strong>3명</strong>으로 줄었습니다.
          </p>
          <div className="dots-pair">
            <DotGrid
              survey="palace"
              stuck
              total={18}
              on={ch3.palaceTextBefore.count}
              none={ch3.palaceTextBefore.noAnswer}
              caption="개선 전 화면 사용 후"
              label="개선 전 화면에서는 18명 중 13명이 글자를 키워 달라고 답했습니다. 1명은 응답하지 않았습니다."
            />
            <DotGrid
              survey="palace"
              stuck
              total={18}
              on={ch3.palaceTextAfter.count}
              none={ch3.palaceTextAfter.noAnswer}
              caption="개선 후 화면 사용 후"
              label="개선 후 화면에서는 글자가 아직 작다고 답한 사람이 18명 중 3명이었습니다. 1명은 응답하지 않았습니다."
            />
          </div>
          <p className="note">검은 점은 글자가 작다고 답한 사람, 회색은 응답하지 않은 사람입니다.</p>
        </Finding>
      </Scene>

      <Scene id="s3-4">
        <h4 className="result-topic">단체 요금</h4>
        <Finding>
          <p>
            개선 전 화면을 사용한 뒤 단체 요금을 명확히 이해했다고 답한 사람은 <strong>18명 중 7명</strong>이었습니다. 개선 후 화면에서는 <strong>18명 중 17명</strong>이 단체 요금이 10명부터 적용된다는 것을 맞혔습니다.
          </p>
          <div className="dots-pair">
            <DotGrid
              survey="palace"
              total={18}
              on={ch3.palaceGroupBefore.count}
              caption="개선 전 화면: 명확히 이해했다고 답함"
              label="개선 전 화면을 사용한 뒤 단체 요금을 명확히 이해했다고 답한 사람은 18명 중 7명이었습니다."
            />
            <DotGrid
              survey="palace"
              total={18}
              on={ch3.palaceGroupFrom10.count}
              caption="개선 후 화면: 10명부터인 것을 맞힘"
              label="개선 후 화면에서는 18명 중 17명이 단체 요금이 10명부터 적용된다는 것을 맞혔습니다."
            />
          </div>
          <p className="sub">개선 후 화면에서는 설명을 듣지 않은 온라인 참여자 6명도 모두 맞혔습니다.</p>
        </Finding>
      </Scene>
      </div>

      <Bridge>고궁을 둘러본 뒤, 쉬어 가려고 카페에 들렀습니다.</Bridge>
    </article>
  )
}
