// 리포트에 쓰는 숫자는 모두 이 파일에 모읍니다.
// 집계한 값만 적습니다. 응답자 한 사람 한 사람의 답(원자료)은 이 저장소에 올리지 않습니다.
// 숫자를 바꿀 때는 원자료로 다시 센 뒤 '확인한 날'을 함께 고칩니다.

export type Survey = 'palace' | 'cafe' | 'tour' | 'observe' | 'quiz'

export const surveys = {
  palace: { label: '고궁 개선 전·후 설문', total: 18 },
  cafe: { label: '카페 개선 후 설문', total: 11 },
  tour: { label: '함께투어', total: 18 }, // 1장: 고궁 발권기와 박물관 카페 키오스크를 직접 사용해 본 18명
  quiz: { label: '청주 박람회 퀴즈', total: 66 }, // 2026년 8월, 50~70대
  observe: { label: '관찰', total: 0 }, // 현장 관찰에서 나온 내용. 사람 수를 세지 않습니다.
} as const

// 확인한 날: 2026-12-10 (3-1~3-3), 2026-12-11 (3-4, 3-5)
export const ch3 = {
  // 3-1
  palaceEasier: { survey: 'palace', count: 14, total: 18 }, // 개선 후 Q3 4~5점
  palaceClearerLayout: { survey: 'palace', count: 13, total: 18 }, // 개선 후 Q4
  cafeEasier: { survey: 'cafe', count: 6, same: 5, harder: 0, total: 11 }, // Q06
  // 3-2
  cafeLargestToday: { survey: 'cafe', count: 7, total: 11 }, // Q18 '특대'
  cafeLargestUsual: { survey: 'cafe', count: 5, total: 11 }, // Q33 '벤티'
  palaceNight: { survey: 'palace', count: 11, total: 18 }, // 개선 후 Q7
  // 개선 후 Q7을 설명 여부로 나눔. 동작구 12명은 진행자에게 야간관람 설명을 듣고 답함, 온라인 6명은 설명 없이 답함 (확인한 날: 2026-12-22)
  palaceNightTold: { survey: 'palace', count: 10, total: 12 },
  palaceNightUntold: { survey: 'palace', count: 1, total: 6 },
  // 개선 후 Q4 '무료 입장 조건을 명확히 이해함'을 좋아진 점으로 고름. 동작구 9 + 온라인 0 (확인한 날: 2026-12-21)
  palaceFreeClear: { survey: 'palace', count: 9, total: 18 },
  // 3-3
  cafeAddMore: { survey: 'cafe', count: 7, total: 11 }, // Q20
  cafeLowScreen: { survey: 'cafe', count: 7, total: 11 }, // Q16 (정답만 고른 사람)
  // 3-4
  palaceGroupBefore: { survey: 'palace', count: 7, total: 18 }, // 개선 전 Q4 5점(명확히 이해). 동작구 5 + 온라인 2. 4점 2 · 3점 1 · 2점 3 · 1점 5 (확인한 날: 2026-12-22)
  palaceGroupFrom10: { survey: 'palace', count: 17, total: 18 }, // 개선 후 Q6. 동작구 11 + 온라인 6(6명 모두 맞힘) (확인한 날: 2026-12-22)
  palaceGroupPrice: { survey: 'palace', count: 12, total: 18 }, // 개선 후 Q5 (화면에 적힌 2,300원)
  cafeNextStep: { survey: 'cafe', count: 11, rightAway: 7, total: 11 }, // Q26
  cafeSizeBasic: { survey: 'cafe', count: 8, total: 11 }, // Q17 장바구니 '크기-기본'의 뜻을 맞힘('컵 크기가 기본이다'). 나머지 3명은 '가장 흔하게 팔리는 원두로 만든 커피다' (확인한 날: 2026-12-22)
  // 3-5
  palaceTextBefore: { survey: 'palace', count: 13, noAnswer: 1, total: 18 }, // 개선 전 Q8
  palaceTextAfter: { survey: 'palace', count: 3, noAnswer: 1, total: 18 }, // 개선 후 Q8
  cafeBigTextKnown: { survey: 'cafe', count: 10, total: 11 }, // Q07
  cafeBigTextHelped: { survey: 'cafe', count: 8, total: 10 }, // Q11 (눌러 본 10명 중)
  // Q22 켜 본 9명(끝까지 4 + 켰다가 끔 5) 중 Q23 '많이·조금 도움' 8명(많이 4, 조금 4). A01은 '조금 도움'과 '도움이 안 됐다'를 함께 골랐으나 끝까지 들었고·음성 안내를 꼭 있었으면 하는 기능으로 골라 '도움이 됐다'로 셈(Rom 12/16). 1명(A04)은 '오히려 방해'
  cafeVoiceHelped: { survey: 'cafe', count: 8, total: 9 },
} as const

// 0장: 바깥 통계. 우리 설문이 아니므로 %로 적습니다.
// 2025년 숫자는 서울AI재단 「2025년 서울시민 디지털역량실태조사」 본문 표와 맞춰 봄 (확인한 날: 2026-12-12)
export const ch0 = {
  textResizable: 6.4, // 과학기술정보통신부, 2025년 키오스크 정보접근성 현황 조사 (키오스크 83만 대 가운데)
  troubleAdult: 16.3, // 불편 경험 있음, 성인(19~54세), 키오스크 이용자 기준
  troubleSenior: 63.3, // 불편 경험 있음, 55세 이상
  reasons: [
    { name: '선택 사항 고르기 어려움', value: 50.9 },
    { name: '뒷사람 눈치', value: 47.2 },
    { name: '어려운 용어', value: 38.0 },
    { name: '도움 요청 수단 없음', value: 32.3 },
  ],
} as const

// 한국소비자원 『키오스크(무인정보단말기) 이용 실태조사』(2022) (확인한 날: 2026-12-30, 보고서 PDF와 소비자24 요약)
// 서울·경기의 키오스크 20대를 2022년 5~8월에 점검한 결과(38~47쪽). 다섯 줄은 '함께 필요한 기능' 다섯 가지와 순서가 같습니다.
export const kca = {
  total: 20,
  text: 14, // 글자 높이 12mm(당시 기준)보다 작음, 40쪽
  voice: 20, // 시각장애인이 접근하기 어려움. 점자 표시와 음성 안내 부족, 38·42쪽
  hearing: 5, // 청각장애인이 접근하기 어려움. 주차장 기기의 '호출' 버튼이 전화로만 연결됨, 42~43쪽
  height: 17, // 터치스크린이 1,220mm보다 높음, 43쪽
  words: 7, // 'SOLD OUT', 'BACK', 'CALL' 등 영어나 외국어 표기, 46쪽
} as const

// 한국소비자원 『고령소비자 비대면 거래 실태조사』(2020). 키오스크를 이용해 본 65세 이상 245명 가운데 '그림·글씨가 잘 안 보임'을 고른 비율(108명, 복수 응답)
// (확인한 날: 2026-12-30, 천지일보·투데이신문 기사)
export const kcaSenior = { total: 245, hardToSee: 44.1 } as const

// 보건복지부 2024년 장애인차별금지법 이행 실태조사(2025. 8. 8. 발표). 맞춤형 편의 기능이 없거나 부족해 키오스크를 사용하기 어려웠다고 답한 비율
// (확인한 날: 2026-12-30, 노컷뉴스·미디어생활·환경일보 기사. 보고서 원문은 못 봄)
export const mohw = { wheelchair: 78.5, visual: 77.1, hearing: 38.0 } as const

// 청주 박람회 퀴즈(2026년 8월 27~28일, 66명): 문항마다 맞히지 못한 사람 수. 무응답 없음 (확인한 날: 2026-12-22, 원자료로 셈)
export const quiz = {
  height: 30, // Q4 높이조절 방식이 다른 키오스크. 맞힌 사람 36
  staff: 23, // Q5 직원 호출. 틀린 23명 모두 '음성 혹은 화상으로 직원과 얘기할 수 있다'를 고름. 맞힌 사람 43
  words: 22, // Q7 뜻이 틀린 외래어(드라이브 스루). 맞힌 사람 44
  wordsToGo: 16, // 틀린 22명 중 '투고: 포장'을 고름
  cup: 21, // Q6 가장 큰 용기(벤티). 맞힌 사람 45
  cupTall: 18, // 틀린 21명 중 '톨'을 고름
  // 아래는 2026-12-24에 원자료로 셈
  zoom: 23, // Q3 확대보기와 가+의 설명 중 틀린 것. 맞힌 사람 43
  zoomRight: 16, // 틀린 23명 중 맞는 설명인 '확대보기는 돋보기처럼 특정 구역을 크게'를 고름
  cupAndWords: 15, // 컵 크기를 틀린 21명 중 외래어 뜻(Q7)도 틀림
  // Q8·Q9 두 화면 중 하나 고르기(정답 없음). 두 문항 모두 '나' 37명, '가' 29명. 두 문항에서 모두 같은 쪽을 고른 사람은 44명
  pickMore: 37,
  pickLess: 29,
} as const

// 1장: 함께투어 18명(고궁 ⑥만 고궁 전·후 설문 18명).
// 구성안 문서의 확정 문장에 적힌 숫자를 옮겼습니다. 공개 전에 원자료로 한 번 더 셉니다.
export const ch1 = {
  // 1-2 고궁
  palaceNight: { count: 16, total: 18 }, // '(야간관람 제외)'의 뜻을 맞히지 못함
  palaceNightKnown: { count: 2, total: 18 }, // 뜻을 맞힘 (18 - 16)
  palaceSteps: { count: 1, total: 18 }, // 단계 표시의 뜻을 맞힘
  // 함께투어 Q11(글자와 색에서 가장 바라는 것, 2개까지)에서 '글자가 더 컸으면'(6명: G01·G02·G03·G08·G16·G18)이나
  // '글씨체가 더 굵거나 읽기 편했으면'(7명: G06·G08·G09·G11·G14·G16·G17) 가운데 하나라도 고른 사람. 둘 다 고른 2명을 한 번만 세어 11명 (확인한 날: 2026-12-21)
  palaceTextWish: { count: 11, total: 18 },
  // 무료 관람 대상을 가려내지 못함. 함께투어 Q7에서 오답 없이 고른 사람 5명(G01·G02·G04·G09·G15) → 18 - 5 = 13.
  // 다섯 명 모두 '수요일 외국인' 보기를 고르지 않아, 그 보기의 정답 여부와 상관없이 같은 숫자 (확인한 날: 2026-12-21)
  palaceFree: { count: 13, total: 18 },
  palaceFreeKnown: { count: 5, total: 18 }, // 무료 관람 대상을 오답 없이 고름
  palaceBolder: { count: 7, total: 18 }, // 글씨가 더 굵었으면
  palaceQty: { count: 2, total: 18 }, // 3장을 사는 네 가지 방법을 모두 찾음
  palaceQtyMissed: { count: 16, total: 18 }, // 네 가지를 다 고르지 못함 (18 - 2, 무응답 없음. 확인한 날: 2026-12-22)
  palaceGroupSure: { count: 7, total: 18 }, // 요금을 확실히 이해했다 (고궁 전·후 설문, 5점)
  // 1-3 카페
  cafeWheelchair: { count: 6, total: 18 }, // 휠체어 버튼의 뜻을 맞힘 (정답만 고른 사람)
  cafeWheelchairMissed: { count: 12, total: 18 }, // 맞히지 못함 (18 - 6, 무응답 없음. 확인한 날: 2026-12-22)
  cafeBotong: { count: 16, total: 18 }, // '보통'의 뜻을 맞히지 못함
  cafeBotongKnown: { count: 2, total: 18 }, // '보통'의 뜻을 맞힘 (18 - 16)
  cafeClosePicked: { count: 8, total: 18 }, // '닫기'를 고름. 나머지 10명은 연필 그림 9, 모두 비우기 1. 필수 문항이라 무응답 없음 (확인한 날: 2026-12-23, 응답 시트)
  cafeClose: { count: 10, total: 18 }, // '닫기'를 고르지 못함
  cafeStaff: { count: 14, total: 18 }, // 직원을 부르고 싶었던 적이 있음
  // 1-4
  easyButMissedPalace: { count: 11, of: 12, total: 18 }, // 발권이 쉬웠다고 답한 12명 중
  easyButMissedCafe: { count: 6, of: 7, total: 18 }, // 주문이 쉬웠다고 답한 7명 중
} as const

// 결말 '앞으로의 계획' — 확인한 날: 2026-12-15 (원자료로 다시 셈)
export const ending = {
  // 기관이 운영으로 풀어야 할 일: 12/29에 리포트에서 뺐습니다(다른 분이 가져감). 숫자는 기록으로 남깁니다
  tourCardOnly: { count: 7, total: 18 }, // 함께투어 고궁 Q2 '결제를 카드로만 할 수 있었다'(여럿 고름). 그중 3명은 기타 칸에 현금을 받아 달라고 씀
  tourCashWrote: { count: 3 },
  palaceReceipt: { count: 11, none: 1, total: 18 }, // 고궁 전·후 설문 후Q8 '영수증 발권 기능'. 동작구 9 + 온라인 2, 무응답 1(동작구 응답자 3)
  cafeStaffComes: { count: 6, voice: 5, total: 11 }, // 카페 Q25 '직원이 이 자리로 온다' 6, '기계에서 직원 목소리가 나온다' 5
  // 결말-3 실제 기기에서 다시 확인해야 할 일
  cafeTextSeen: { count: 4, notSeen: 3, total: 11 }, // 카페 Q28 '잘 보였다' 4, 보통 4, '잘 안 보였다' 2 + '전혀 안 보였다' 1
  cafeTimerRushed: { count: 6, total: 11 }, // 카페 Q21 시간 알림 창 사진을 보고 '재촉받는 느낌이 들어 초조하다'
} as const
