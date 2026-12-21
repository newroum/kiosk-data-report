import { Crowd } from '../components/Crowd'
import { DotGrid } from '../components/DotGrid'
import { Deck } from '../components/Deck'
import { MethodTag } from '../components/Fix'
import { ChapterBand, Closing, Finding, Footnote, NewCopy, Scene, Speaker, StageHead } from '../components/parts'
import { ch1, ch3 } from '../data/numbers'

// 고궁 키오스크 (v2 새 구성, 12/21 Rom)
// 세 칸: 문제(함께투어) → 고친 화면 → 결과(고궁 전·후 설문).
// 문장은 v1의 1·2·3장에서 그대로 옮겼습니다. 새로 쓴 문장에는 <NewCopy>를 붙여 Rom 확인을 기다립니다.
// 문제 칸의 멈출 자리 네 곳: 야간관람 안내 / 무료 대상 / 글자 / 수량 버튼과 단체 요금. 단계 표시는 뺐습니다.
// 숫자 규칙: 같은 주제에 숫자를 두 번 붙이지 않습니다.
//  - 글자: 문제 칸은 함께투어 11/18(글자가 더 크거나 굵었으면), 결과 칸은 고궁 전·후 설문 13명 → 3명. 응답자가 다른 설문이라 잇지 않습니다(12/21 Rom).
//  - 무료 대상: 함께투어 13/18은 12/21에 원자료로 다시 셈. 오답 없이 고른 5명은 모두 '심하지 않은 장애인의 동행 보호자'만 골랐고
//    '수요일 외국인'을 고른 사람은 없어서, 수요일 무료 규정이 어느 쪽이든 숫자가 같습니다.
//  - '쉬웠다고 답한 12명 중 11명' 장면은 야간관람 카드와 같은 문항이라 겹쳐서 뺐고, 그 카드에 한 문장으로 넣었습니다.
//  - 단체 요금 '확실히 이해 7명'(고궁 전·후 설문)은 결과 칸으로 옮겼습니다.
export function Palace() {
  return (
    <article className="chapter chapter--palace" id="palace">
      <ChapterBand num="2" title="고궁 키오스크">
        <p className="band__lead">
          <NewCopy>입장권 한 장을 사는 길을 따라가며, 어디서 막혔고 어떻게 고쳤고 무엇이 달라졌는지 봐요.</NewCopy>
        </p>
      </ChapterBand>

      {/* ── 문제 ── */}
      <StageHead current={1} title="입장권을 사는 길에서 막힌 곳" id="palace-problem" />
      <Scene>
        <p>50~70대 18명과 함께 고궁 발권기와 박물관 카페 키오스크를 직접 사용해 봤어요.</p>
        <Footnote>
          <NewCopy>2026년 8월, 51~73세 18명이 두 키오스크를 직접 사용한 뒤 답했습니다.</NewCopy>
        </Footnote>
        <img className="scene-photo" src={`${import.meta.env.BASE_URL}img/field-palace-kiosk.webp`} alt="고궁 키오스크. 입장권 수량을 고르는 화면이 켜져 있고, 옆에 한복 무료 입장 안내문이 붙어 있다." loading="lazy" />
      </Scene>

      <Scene id="ch1-palace">
        <Speaker kind="reader" who="시니어 인물 (기대하는 표정)">
          입장권 한 장 사는 건 금방이겠지?
        </Speaker>
        <p className="scene-lead">
          먼저 관람의 첫 관문, 고궁 키오스크예요. 막힌 곳을 한 장씩 넘겨 볼게요.
        </p>
        <Deck
          tone="problem"
          label="고궁 키오스크에서 막힌 곳 네 장"
          cards={[
            {
              where: '입장권을 고른 뒤',
              title: '무료 대상 안내',
              rect: [10, 35.5, 80, 33.5],
              shot: { src: 'palace-before-free.webp', ratio: 1280 / 720, alt: "고치기 전 고궁 키오스크 화면 위에 알림 창이 뜬 모습을 다시 만든 그림. 알림 창에 '무인발권기는 무료티켓만 구입이 불가능합니다. 유인 매표소를 이용 하시기 바랍니다.'라고 적혀 있다." },
              says: [{ kind: 'reader', text: '경로우대는 첫 화면에서 미리 알려 주면 좋을 텐데.' }],
              children: (
                <>
                  <p>18명 중 13명이 무료 관람 대상을 제대로 가려내지 못했어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceFree.count} label="18명 중 13명이 무료 관람 대상을 제대로 가려내지 못했어요." />
                  <p className="sub">
                    무료 입장권은 발권기에서 뽑을 수 없어요. 그런데 고르고 나서야 매표소로 가라는 알림 창이 떠요.
                  </p>
                </>
              ),
            },
            {
              where: '화면 맨 위 안내문',
              title: '야간관람 안내',
              rect: [4, 12.5, 90, 9],
              shot: { src: 'palace-before-full.webp', ratio: 1280 / 720, alt: '고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다.' },
              says: [{ kind: 'reader', text: '야간관람 제외? 밤에는 사용할 수 없다는 건가?' }],
              children: (
                <>
                  <p>18명 중 16명이 '(야간관람 제외)'의 뜻을 맞히지 못했어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceNight.count} label="18명 중 16명이 '(야간관람 제외)'의 뜻을 맞히지 못했어요." />
                  <p className="sub">
                    밤에 오는 관람객은 미리 예매한 입장권만 뽑을 수 있고, 발권기에서 새로 살 수는 없다는 뜻이에요.
                  </p>
                  <p className="sub">
                    <NewCopy>발권이 쉬웠다고 답한 12명 가운데서도 11명이 맞히지 못했어요.</NewCopy>
                  </p>
                </>
              ),
            },
            {
              where: '수량 고르기',
              title: '수량 버튼과 단체 요금',
              rect: [54, 52.5, 38.5, 6],
              shot: { src: 'palace-before-full.webp', ratio: 1280 / 720, alt: '고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다.' },
              says: [{ kind: 'reader', text: '단체로 오면 할인된다고 처음부터 알려 줘야지.' }],
              children: (
                <>
                  <p>입장권 3장을 사는 네 가지 방법을 모두 찾은 사람은 18명 중 2명이었어요.</p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceQty.count} label="입장권 3장을 사는 네 가지 방법을 모두 찾은 사람은 18명 중 2명이었어요." />
                  <p className="sub">
                    '0' 버튼은 수량을 지우는 버튼인데, 화면에는 숫자만 적혀 있어요. 입장권은 10명부터 단체 요금으로
                    할인되는데, 화면에는 이 안내가 없어요.
                  </p>
                </>
              ),
            },
            {
              where: '입장권 줄',
              title: '글자',
              rect: [7.5, 52.5, 47, 6],
              shot: { src: 'palace-before-full.webp', ratio: 1280 / 720, alt: '고궁 키오스크의 관람권 선택 화면을 다시 만든 그림. 위쪽에 결제 안내문이 있고, 가운데에 단계 표시와 입장권 종류별 수량 버튼이 있다.' },
              says: [{ kind: 'reader', text: '글자가 작아서 읽기가 힘들어…' }],
              children: (
                <>
                  <p>
                    <NewCopy>18명 중 11명이 글자가 더 크거나, 더 굵고 읽기 편했으면 좋겠다고 답했어요.</NewCopy>
                  </p>
                  <DotGrid survey="tour" total={18} on={ch1.palaceTextWish.count} label="18명 중 11명이 글자가 더 크거나, 더 굵고 읽기 편했으면 좋겠다고 답했어요." />
                  <p className="sub">입장권 이름과 가격, 설명이 한 줄에 작게 붙어 있어요.</p>
                </>
              ),
            },
          ]}
        />
      </Scene>

      <Scene>
        <Speaker kind="reader" who="시니어 인물 (고개를 갸웃하는 모습)">
          그럼 화면을 어떻게 바꾸면 될까?
        </Speaker>
      </Scene>

      {/* ── 고친 화면 ── */}
      <StageHead current={2} title="막힌 곳을 이렇게 고쳤어요" id="palace-fix" />
      <Scene>
        <p className="scene-lead">
          <NewCopy>같은 네 곳을 고친 화면으로 다시 넘겨 볼게요.</NewCopy>
        </p>
        <p className="aside-note">고친 화면은 저희 팀이 직접 만든 시제품이에요.</p>

        <Deck
          tone="fixed"
          label="고궁 키오스크의 고친 화면 네 장"
          cards={[
            {
              where: '첫 화면',
              title: '무료 대상 안내',
              rect: [20, 70.5, 60, 4.8],
              shot: { src: 'palace-after-home.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 첫 화면. '시작하기' 버튼 아래에 '무료 입장 대상자인지 궁금하신가요?' 버튼이 있다." },
              children: (
                <>
                  <MethodTag>알아야 할 것은 먼저</MethodTag>
                  <p>입장권을 고르기 전에, 첫 화면에서 무료 입장 대상인지 알아볼 수 있어요.</p>
                </>
              ),
            },
            {
              where: '입장권 고르기',
              title: '야간관람 안내',
              rect: [6, 63, 88, 9],
              shot: { src: 'palace-after-ticket-type.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 입장권 종류 화면. 현장 구매와 사전 예매 버튼 아래에 '현장 09:00~18:00에 카드결제 가능', '예매 18:00~23:00에 예매한 티켓 가능'이 적혀 있다." },
              children: (
                <>
                  <MethodTag>쉬운 우리말로</MethodTag>
                  <p>결제 안내에 붙어 있던 괄호를 떼어 내고, 언제 무엇을 할 수 있는지 문장으로 적었어요.</p>
                </>
              ),
            },
            {
              where: '수량 고르기',
              title: '수량 버튼과 단체 요금',
              rect: [9.5, 25.5, 86, 22],
              shot: { src: 'palace-after-group.webp', ratio: 960 / 540, alt: '고궁 키오스크 시제품의 수량 선택 화면. 개인 관람표와 단체 관람표 탭이 있고, 10명을 고르자 단체 관람표로 바뀌었다.' },
              children: (
                <>
                  <MethodTag>버튼에 이름과 할 일을</MethodTag>
                  <p>뜻을 짐작해야 하는 버튼을 없애고, 하나 빼기와 하나 더하기만 남겼어요.</p>
                  <p className="sub">요금이 바뀌는 순간에, 바꿀지 물어봐요.</p>
                </>
              ),
            },
            {
              where: '어느 화면에서나',
              title: '글자',
              rect: [49.5, 92.5, 24, 7],
              shot: { src: 'palace-after-bigtext.webp', ratio: 960 / 540, alt: "고궁 키오스크 시제품의 수량 선택 화면. 아래 도움 버튼 줄에서 '큰글자'가 켜져 있다." },
              children: (
                <>
                  <MethodTag>막히면 바로 도움 기능을</MethodTag>
                  <p>처음부터 글자를 키우고, 더 크게 보고 싶으면 '큰글자'를 누르면 돼요.</p>
                </>
              ),
            },
          ]}
        />
        <Speaker kind="reader" who="시니어 인물 (궁금해하는 표정)">
          정말 더 쉬워졌을까?
        </Speaker>
      </Scene>

      {/* ── 결과 ── */}
      <StageHead current={3} title="정말 더 쉬워졌을까?" id="palace-result" />
      <Scene>
        <p className="lead">
          <NewCopy>시니어 18명에게 고치기 전 화면과 고친 화면을 모두 보여 드리고 물었어요.</NewCopy>
        </p>
        <Footnote>
          <NewCopy>
            2026년 10~11월, 동작구 자원봉사센터에서 만난 12명과 온라인으로 참여한 6명이 답했습니다. 동작구
            응답자는 설명을 들은 뒤 답했습니다.
          </NewCopy>
        </Footnote>
        <Crowd
          survey="palace"
          total={18}
          steps={[
            { text: '고궁 키오스크를 사용해 본 18명', groups: [{ label: '고궁 키오스크', count: 18, tone: 'off' }] },
            {
              text: '고궁 키오스크를 사용해 본 18명 중 14명이 전보다 편해졌다고 답했어요.',
              groups: [
                { label: '편해졌다', count: ch3.palaceEasier.count, tone: 'on' },
                { label: '그 밖', count: 18 - ch3.palaceEasier.count, tone: 'off' },
              ],
            },
            {
              text: "좋아진 점으로는 '화면 구성이 더 명확해졌다'를 가장 많이(18명 중 13명) 골랐어요.",
              groups: [
                { label: '화면 구성이 더 명확해졌다', count: ch3.palaceClearerLayout.count, tone: 'on' },
                { label: '고르지 않음', count: 18 - ch3.palaceClearerLayout.count, tone: 'off' },
              ],
            },
          ]}
        />
        <Speaker kind="reader" side="right" who="시니어 인물 (편안한 표정)">
          이번엔 어디에 뭐가 있는지 한눈에 보여.
        </Speaker>
      </Scene>

      <Scene id="s3-2">
        <h4 className="result-topic">야간관람 안내</h4>
        <Finding>
          <p>괄호를 빼고 시간을 문장으로 적은 화면을 본 18명 중 11명이 야간관람 이용 방법을 맞혔어요.</p>
          <DotGrid
            survey="palace"
            total={18}
            on={ch3.palaceNight.count}
            label="고궁 키오스크 18명 중 11명이 야간관람 이용 방법을 맞혔어요."
          />
        </Finding>
      </Scene>

      <Scene>
        <h4 className="result-topic">무료 대상 안내</h4>
        <Finding>
          <p>
            <NewCopy>
              고친 화면에서 좋아진 점으로 무료 입장 조건을 알기 쉬워진 것을 고른 분은 18명 중 9명이었어요.
            </NewCopy>
          </p>
          <DotGrid
            survey="palace"
            total={18}
            on={ch3.palaceFreeClear.count}
            label="고친 화면에서 좋아진 점으로 무료 입장 조건을 알기 쉬워진 것을 고른 분은 18명 중 9명이었어요."
          />
        </Finding>
      </Scene>

      <Scene id="s3-4">
        <h4 className="result-topic">단체 요금</h4>
        <Finding>
          <p>
            <NewCopy>고치기 전에는 입장권 요금을 확실히 이해했다고 답한 사람이 18명 중 7명이었어요.</NewCopy>
          </p>
          <DotGrid
            survey="palace"
            total={18}
            on={ch1.palaceGroupSure.count}
            caption="고치기 전 화면을 사용한 뒤"
            label="고치기 전에는 입장권 요금을 확실히 이해했다고 답한 사람이 18명 중 7명이었어요."
          />
          <p>
            10명이 되면 단체 요금으로 바꿀지 묻는 화면을 사용해 본 18명 중 17명이, 단체 요금은 10명부터라는 걸
            맞혔어요.
          </p>
          <DotGrid
            survey="palace"
            total={18}
            on={ch3.palaceGroupFrom10.count}
            caption="고친 화면을 사용한 뒤"
            label="고궁 키오스크 18명 중 17명이 단체 요금은 10명부터라는 걸 맞혔어요."
          />
        </Finding>
        <Speaker kind="reader" who="시니어 인물 (고개를 끄덕이는 표정)">
          결제하기 전에 할인된 걸 먼저 보여 주니까 좋다.
        </Speaker>
      </Scene>

      <Scene id="s3-5">
        <h4 className="result-topic">글자</h4>
        <Finding>
          <p>
            고치기 전에는 18명 중 13명이 글자를 키워 달라고 했어요. 글자를 키우고 '큰글자' 버튼을 단 뒤에는, 아직 글자가
            작다고 답한 사람이 18명 중 3명이었어요.
          </p>
          <DotGrid
            survey="palace"
            total={18}
            on={ch3.palaceTextBefore.count}
            none={ch3.palaceTextBefore.noAnswer}
            caption="고치기 전 화면을 사용한 뒤"
            label="고치기 전 화면을 사용한 뒤 18명 중 13명이 글자를 키워 달라고 했어요. 1명은 답하지 않았어요."
          />
          <DotGrid
            survey="palace"
            total={18}
            on={ch3.palaceTextAfter.count}
            none={ch3.palaceTextAfter.noAnswer}
            caption="고친 화면을 사용한 뒤"
            label="글자를 키우고 '큰글자' 버튼을 단 뒤 아직 글자가 작다고 답한 사람은 18명 중 3명이었어요. 1명은 답하지 않았어요."
          />
          <p className="note">회색으로 칠한 사람은 답하지 않은 분이에요.</p>
        </Finding>
        <Closing>
          <NewCopy>고궁 키오스크에서는 글자와 단체 요금 안내가 눈에 띄게 달라졌어요.</NewCopy>
        </Closing>
      </Scene>
    </article>
  )
}
