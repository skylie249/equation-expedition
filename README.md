# 방정식 원정대 · 조선 수학 RPG

일차·이차방정식을 풀어 요괴를 물리치고, 상평통보(냥)를 모아 수학 기호 영웅(√ π Σ ± ∠ ∫ eˣ Δ θ λ ∞)을 영입하는 조선풍 수학 RPG예요.
인터넷 없이도 돌아가는 웹 게임(PWA)이에요. 태블릿·PC·폰 브라우저에서 "홈 화면에 추가"로 설치할 수 있어요.

## 저장

이 기기 브라우저(localStorage `equation_expedition_final_v1`)에만 저장해요. 새 버전이 나와도 진행은 그대로예요.
저장 형식을 바꿀 때는 `build-src/head.html`의 `SAVE_V`를 올리고 `MIGRATE[새 번호]`에 바뀐 부분만 고치는 함수를 넣어요.

## 배포

main에 푸시하면 Vercel·Cloudflare가 연결되어 있으면 자동으로 배포돼요(빌드 설정 없이 루트의 `index.html`을 그대로 씀).
게임을 고친 뒤에는 `sw.js`의 `VERSION`을 올려야 설치된 기기에서 새 버전을 받아요.

## 만든 방법

- `build-src/page.html`: 받은 원본 파일 그대로
- `python3 build-src/build.py`(처음 한 번 `npm i -D tailwindcss@3`)로 `index.html`을 만들어요.
  - Tailwind CDN 대신 미리 만든 CSS를 넣어 인터넷 없이도 모양이 같아요.
  - 매니페스트·아이콘·service worker, 플레이 시간 제한(`playtime.js`), 저장 버전, 눈 지킴이(20분마다 20초 눈 쉬기)를 붙여요.
- 글꼴(Gowun Batang·Jua·Noto Sans KR)은 인터넷이 될 때 한 번 받으면 service worker가 저장해 두고 그 뒤로는 오프라인에서도 써요.
- 아이콘: `node build-src/icons.js`(Playwright)
