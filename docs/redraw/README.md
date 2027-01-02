# 다시 그린 화면

개선 전 화면 가운데 전체 화면 사진이 없거나 흐린 것을 코드로 다시 그린 원본입니다.

- `cafe-before-cart.html`: 장바구니(주문내역 상세보기) 화면. 720×1286으로 띄워 찍은 뒤, 아래 광고 부분(세로 967px부터)은 `public/img/cafe-before-cart.webp` 사진에서 그대로 잘라 붙여 `public/img/cafe-before-cart-redraw.webp`를 만들었습니다.
- 짜임은 장바구니 전체 화면 사진에서, '(R)아이스 아메리카노'와 '얼음 보통,변경안함,보통' 줄은 자른 사진(`cafe-before-option.webp`)에서 가져왔습니다. '닫기' 버튼은 사진과 달리 왼쪽이 잘리지 않게 그렸습니다(2026-12-22 Rom).
- `palace-before.html`: 고궁 관람권 선택 화면. 원래 그림(720×1280)이 흐려서 글자, 색, 자리를 똑같이 맞춰 다시 그렸습니다. 글은 원본의 맞춤법까지 그대로 둡니다. 1800×3200으로 띄워 찍으면 `public/img/palace-before-full.webp`, `body`에 `free` 클래스를 붙여 찍으면 알림 창이 뜬 `palace-before-free.webp`가 됩니다. 알림 창 둘레에 비치던 잘라 붙인 흔적은 그리지 않았습니다.
- `cafe-before-help.html`: 카페 첫 화면 구석의 도움 기능 버튼. 흐린 사진에서 글과 버튼을 지운 바탕(`cafe-help-bg.webp`) 위에 같은 글과 버튼을 다시 그렸습니다. 1800×870으로 찍어 `public/img/cafe-before-help.webp`를 만들었습니다.
- `quiz-cup.html`, `quiz-zoom.html`: 퀴즈의 컵 그림과 확대 버튼 그림. 1989×714, 1860×864로 바탕을 투명하게 찍어(컵은 둘레의 빈 바탕을 잘라 내고) `public/img/quiz-ask-cup.webp`, `quiz-ask-zoom.webp`를 만들었습니다. 확대 버튼 그림의 글꼴은 Pretendard SemiBold를 `P.woff2`로 두고 씁니다.
- 글꼴은 이 폴더에서 `npm i --no-save @fontsource/noto-sans-kr`로 받습니다. 원래 사진과 그림은 이 파일들을 바꾸기 전 커밋(cd57199)에 있습니다.
- 개선 전 그림의 로고(고궁의 궁능유적본부, 카페 광고의 PASCUCCI)는 알아볼 수 없게 흐리게 했습니다(2027-01-02 Rom).
