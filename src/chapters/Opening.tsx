import { Placeholder } from '../components/parts'

// 시작 파트 (v2 새 구성, 12/21 Rom): 본문이 자리 잡힌 뒤에 정합니다.
// v1 0장의 표지·관람약자·연표·현장 지도는 대문(프로젝트 소개)이 가져갑니다.
// v1 0장에 남은 재료 후보: 6.4% 장면, 2025 서울 통계, 두 곳을 고른 이유.
const HOME = 'https://code-for-korea.github.io/barrier-free-kiosk/'

export function Opening() {
  return (
    <article className="chapter chapter--first opening" id="opening">
      <h1 className="opening__title">모두의 키오스크</h1>
      <Placeholder>시작 파트는 본문을 옮긴 뒤에 정해요. (v1의 표지·배경은 대문으로 넘어가요)</Placeholder>
      <p className="opening__home">
        <a className="homelink" href={HOME}>
          프로젝트 소개 보기
        </a>
      </p>
    </article>
  )
}
