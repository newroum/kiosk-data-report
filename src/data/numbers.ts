// 리포트에 쓰는 숫자는 모두 이 파일에 모읍니다.
// 집계한 값만 적습니다. 응답자 한 사람 한 사람의 답(원자료)은 이 저장소에 올리지 않습니다.
// 숫자를 바꿀 때는 원자료로 다시 센 뒤 '확인한 날'을 함께 고칩니다.

export type Survey = 'palace' | 'cafe'

export const surveys = {
  palace: { label: '고궁 전·후 설문', total: 18 },
  cafe: { label: '카페 개선 후 설문', total: 11 },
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
  // 3-3
  cafeAddMore: { survey: 'cafe', count: 7, total: 11 }, // Q20
  cafeLowScreen: { survey: 'cafe', count: 7, total: 11 }, // Q16 (정답만 고른 사람)
  // 3-4
  palaceGroupFrom10: { survey: 'palace', count: 17, total: 18 }, // 개선 후 Q6
  palaceGroupPrice: { survey: 'palace', count: 12, total: 18 }, // 개선 후 Q5 (화면에 적힌 2,300원)
  cafeNextStep: { survey: 'cafe', count: 11, rightAway: 7, total: 11 }, // Q26
  // 3-5
  palaceTextBefore: { survey: 'palace', count: 13, noAnswer: 1, total: 18 }, // 개선 전 Q8
  palaceTextAfter: { survey: 'palace', count: 3, noAnswer: 1, total: 18 }, // 개선 후 Q8
  cafeBigTextKnown: { survey: 'cafe', count: 10, total: 11 }, // Q07
  cafeBigTextHelped: { survey: 'cafe', count: 8, total: 10 }, // Q11 (눌러 본 10명 중)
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
