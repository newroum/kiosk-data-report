# kiosk-data-report

모두의 키오스크 데이터 리포트 「제1편 · 공공 문화예술 공간의 시니어」의 웹 페이지입니다.

- 리포트 보기: https://newroum.github.io/kiosk-data-report/
- 아름다운재단 '공익 콘텐츠 제작 지원사업'의 지원을 받아 만들었습니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist 폴더에 빌드
```

`main`에 올리면 GitHub Actions가 GitHub Pages로 배포합니다. 저장소 Settings → Pages → Source는 **GitHub Actions**로 맞춰 두었습니다(2026-12-12).

## 폴더

| 위치 | 내용 |
|---|---|
| `src/chapters/` | 장마다 파일 하나. 문장은 구성안 문서에서 확정된 것만 옮깁니다 |
| `src/components/` | 공통 부품: 점 그림, 진행 표시, 출처 꼬리표, 말풍선, 화면 그림 |
| `src/data/numbers.ts` | 리포트에 쓰는 숫자. 집계값만 적습니다 |
| `src/styles.css` | 배치 |
| `src/design.css` | 색, 글자 크기, 카드. `styles.css`를 덮어씁니다 |
| `src/wide.css` | 컴퓨터 화면(폭 1280px 이상)의 글자 크기와 배치 |
| `public/img/` | 화면 캡처 |

## 지킬 것

- **설문 원자료와 응답자 정보는 이 저장소에 올리지 않습니다.** 집계한 숫자만 `src/data/numbers.ts`에 적습니다. `.gitignore`가 csv·xlsx 같은 원자료 형식을 막아 둡니다.
- %는 쓰지 않고 'OO명 중 OO명'과 점 그림으로 보여 줍니다.
- 서로 다른 설문의 숫자를 더하거나 화살표로 잇지 않습니다.
- 개선 전·후 부분에서는 기관 이름 대신 '고궁 키오스크', '카페 키오스크'라고 부릅니다.
