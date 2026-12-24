// 퀴즈 Q8, Q9에 나온 '가'와 '나' 화면을 다시 그린 그림. 글과 글자 크기의 차이는 사용자가 보낸 퀴즈 화면 녹화(2026-12-24)를 따랐습니다.
export function OrderCard({ packed = false }: { packed?: boolean }) {
  return (
    <div className={`qs ${packed ? 'qs--packed' : ''}`}>
      <b>포장</b>
      <p>구매한 제품 포장할게요</p>
      <small>일회용품 컵 제공, 기타 일회용품 필요시 직원에게 요청</small>
    </div>
  )
}

export function IdleCard({ helpful = false }: { helpful?: boolean }) {
  return (
    <div className="qs qs--idle">
      {helpful ? <b>아직 주문중이시죠?</b> : <i>✓</i>}
      <small>{helpful ? '30초 후 첫 화면으로 돌아갑니다. 어려운 점이 있을 시 직원의 도움을 받아보세요.' : '서비스 이용이 없어 홈으로 이동합니다. 이용시간을 연장하시겠습니까?'}</small>
      <div>
        <span>{helpful ? '직원호출' : '아니요'}</span>
        <span>{helpful ? '계속 주문' : '네'}</span>
      </div>
    </div>
  )
}
