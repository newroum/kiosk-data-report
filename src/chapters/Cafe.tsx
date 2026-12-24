import { Bridge, ChapterBand, Footnote, Scene, Speaker } from '../components/parts'
import { cafeCompare } from '../story/compare'
import { cafeStory } from '../story/data'
import { CompareStory, Facts } from '../story/StoryView'

// 카페 키오스크 (v2 새 구성, 12/21 Rom)
// 세 칸: 문제(함께투어) → 개선 → 결과(카페 개선 후 설문).
// 문장은 12/22 문장 편집안(Rom 확정)대로입니다. 본문·각주 합니다체, 말풍선만 말하는 그대로.
// 문제·개선 칸은 고궁과 같은 카드 묶음(Deck) 세 장씩이고, 두 묶음의 순서가 같습니다(12/22 Rom).
//  ① 도움 기능 버튼(12/24 Rom: 휠체어 버튼 → 도움 기능 버튼 전체) ② 옵션 낱말('보통' → 한 가지씩 묻기·'특대') ③ 장바구니 버튼(연필 그림·'닫기' → '선택 바꾸기'·'메뉴 더 고르기')
//  - '쉬웠다고 답한 7명 중 6명'은 '보통'과 같은 문항이라 옵션 낱말 카드 안 한 문장으로 넣었습니다.
//  - 문제 칸과 개선 칸은 고정 화면(FocusScroll)입니다(12/22 Rom): 세로로 읽으면 화면이 그 자리로 움직여 크게 보입니다.
//    개선 칸은 문제 칸과 같은 순서로 걷습니다(도움 기능 버튼 → 옵션 낱말 → 장바구니의 풀어 쓴 옵션 → '메뉴 더 고르기' → '선택 바꾸기').
//  - 짝 맞추기(12/22 Rom): 검은 점은 막힌 사람, 색 점은 해낸 사람. 문제 칸 문장은 '제대로 파악한 사람은 18명 중 N명에 그쳤습니다'로 쓰고, 점 그림에는 '파악하지 못한 사람'이라고 이름을 붙입니다.
//    옵션 낱말 결과는 문제('보통')와 같은 자리·같은 질문인 '크기-기본' 8명을 먼저 두고, '특대'·'벤티'를 그 아래에 둡니다.
//    '11명 모두 다음에 고를 것을 앎'은 문제 카드에 짝이 없고 스스로 답한 것이라 점 그림 없이 한 줄로만 남겼습니다. 장 끝 맺음 문장은 쓰지 않습니다.
//  - "현장 기기에서는 버튼을 눌러도 화면이 내려오지 않았습니다"는 숙제 장에만 둡니다.
//  - 도움 기능 버튼·옵션 낱말의 개선 전 사진은 전체 화면 원본이 없어 해당 자리 사진을 그대로 씁니다.
//  - 결과 칸: 빈 점 그림 장면과 말풍선을 뺐고, 숫자 그림은 점 그림 하나로 통일했습니다.
// 메뉴 분류는 뺐고, 직원 부르기는 맺음말(남은 숙제)에만 둡니다.
// 12/23 Rom: 문제·개선·결과 세 칸을 주제별로 묶어 보여 줍니다. 휴대폰은 넘기는 카드(src/story/data.tsx), 컴퓨터는 전후 비교 카드(src/story/compare.tsx).
// 다시 그린 장바구니 화면(12/22 Rom)의 원본은 docs/redraw에 있습니다.
export function Cafe() {
  return (
    <article className="chapter chapter--cafe" id="cafe">
      <ChapterBand num="3" title="카페 키오스크">
        <p className="band__lead">
          커피 한 잔을 주문하는 동안 어려웠던 점과 바꾼 방법, 그 결과입니다.
        </p>
      </ChapterBand>

      <Scene id="ch1-cafe">
        <Speaker kind="reader" who="할아버지 (기대하는 표정)" senior={{ person: 'grandpa', mood: 'hopeful' }}>
          커피 한 잔 시키는 건 좀 쉽겠지?
        </Speaker>
        <p className="scene-lead">
          카페 키오스크는 관람을 마치고 쉬어 가는 곳에 있습니다. 음료를 고르고 케이크를 추가하는 동안 시니어 참여자가 멈춘 세 곳입니다.
        </p>
        <Facts
          items={[
            ['개선 전 화면', '18명(51~73세), 2026년 8월'],
            ['개선 후 설문', '11명(50~70대), 2026년 11월. 휴대폰이나 컴퓨터로 사용'],
          ]}
        />
        <Footnote>개선 후 화면을 사용한 11명은 문제를 확인한 18명과는 다른 사람들입니다.</Footnote>
      </Scene>

      <CompareStory story={cafeStory} data={cafeCompare} />

      <Bridge>고궁과 카페에서 손본 곳을 모아 보면 크게 <span className="nowrap">다섯 가지로</span> 정리됩니다.</Bridge>
    </article>
  )
}
