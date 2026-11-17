![Jimin Kook — Frontend Developer](portfolio-banner.svg)

<div align="center">
  <h2>화면 뒤의 상태까지 챙겨, 끝까지 동작하는 서비스를 만듭니다.</h2>
  <p>React·TypeScript로 웹 서비스와 앱인토스 미니앱을 직접 기획·개발해 출시한 신입 프론트엔드 개발자 <b>국지민</b>입니다.</p>
  <p>
    <a href="https://wongok-borderless.vercel.app"><b>원곡 보더리스 Live</b></a> ·
    <a href="https://github.com/LibrumLego/hold-first-portfolio"><b>일단보류 (앱인토스 출시)</b></a> ·
    <a href="https://chip-crown-ae1.notion.site/Frontend-Web-Portfolio-3eb694a29402815999c4f28e405c4e58"><b>Notion 포트폴리오</b></a>
  </p>
  <kbd>앱인토스 출시 2건</kbd>&nbsp;
  <kbd>52곳 · 6개 언어 라이브 서비스</kbd>&nbsp;
  <kbd>4인 캡스톤 팀장</kbd>
</div>

---

## 원곡 보더리스 · 6개 언어 관광 지도 웹 서비스

<img src="assets/wongok-home.png" width="200" align="right" alt="원곡 보더리스 홈">
<img src="assets/wongok-guide-answer.png" width="200" align="right" alt="AI 가이드 답변">

**2인 팀 · 서비스 기획과 웹 전체 구현** — Next.js · TypeScript · Zustand · OpenAI · TourAPI · Vercel

안산 원곡동 다문화거리의 52개 장소를 지도·검색·AI 가이드·GPS 스탬프 투어로 연결했습니다. 2026 관광데이터 활용 공모전 출품작입니다.

- 하루 1,000건 한도의 공공 API를 서버 경로로만 호출하고, 사용자별 요청 제한·허용 목록·캐시로 키와 할당량을 보호
- AI 가이드는 등록된 장소 안에서만 최대 3곳을 추천
- 장소 사진은 전화번호·상호·좌표를 재검증해 같은 가게일 때만 표시
- push·PR마다 lint·타입 검사·빌드, 운영 사이트 스모크 테스트

[Live](https://wongok-borderless.vercel.app) · [Code](https://github.com/LibrumLego/wongok-borderless-portfolio)

<br clear="right">

## 일단보류 · 충동구매를 멈추는 앱인토스 미니앱

<img src="assets/hold-home.png" width="200" align="right" alt="일단보류 홈">
<img src="assets/hold-decision.png" width="200" align="right" alt="결정 체크">

**개인 · 기획부터 출시·운영까지** — React 18 · TypeScript · Vite · Apps in Toss SDK · TDS

사고 싶은 물건을 담아 두고, 정해진 시간이 지난 뒤 스스로 다시 결정하게 돕습니다.

- 기한에 따른 상태를 한 함수로 계산해 모든 화면이 같은 판단을 사용
- 토스 저장소와 브라우저 저장소를 한 모듈로 감싸 실행 환경과 무관하게 동작
- 금액별 추천 보류 시간, 3문항 결정 체크, 1회 연장
- 동의 기반 알림, 광고 빈도 제한, 분석 이벤트에서 개인 기록 제외

[설계·코드 발췌](https://github.com/LibrumLego/hold-first-portfolio)

<br clear="right">

## TOMA · AI 요리 보조 Android 앱

**4인 캡스톤 팀장 · 아키텍처와 데이터 설계 총괄** — Kotlin · Jetpack Compose · Room · Firebase · OpenAI

텍스트·음성·사진·링크 네 가지 입력을 하나의 레시피 구조로 정리하도록 설계하고, 팀원들의 음성·UI 기능을 그 데이터 위에서 통합했습니다. [Repository](https://github.com/LibrumLego/Toma)

## AI Wardrobe · 보유 옷 기반 AI 옷장

**개인** — Vanilla JavaScript · IndexedDB · Vercel Serverless · OpenAI Responses API

등록한 옷 안에서만 코디를 조합하고 사용자가 확인한 뒤 저장합니다. 로컬 우선 저장과 JSON 백업, 기능별 일일 호출 제한으로 비용을 관리합니다. [Code](https://github.com/LibrumLego/ai-wardrobe-portfolio)

## More

| Project | |
| :--- | :--- |
| [Tremor Station](https://github.com/LibrumLego/tremor-station) | 손떨림 측정 React·TS 미니앱 · 센서 권한과 백그라운드 전환 처리 · 앱인토스 출시 |
| [Bullet Reclaimer](https://github.com/LibrumLego/bullet-reclaimer) | Phaser 3·TS 웹 액션 게임 · 반사 궤적 충돌 계산 · NAN 2026 해커톤 제출 |
| [AI News Insight](https://github.com/LibrumLego/ai-news-summarizer) | Next.js + AWS Lambda 뉴스 요약 · 응답 정규화와 실패 상태 처리 |

## Stack

**Main** React · TypeScript · Next.js · JavaScript · Zustand · Tailwind CSS<br>
**Integration** REST API · OpenAI API · Vercel Serverless · AWS Lambda · Firebase · Apps in Toss SDK<br>
**Workflow** Git · GitHub Actions · Vercel<br>
**Also** Kotlin · Jetpack Compose · Room

<div align="center"><sub>JIMIN KOOK · FRONTEND DEVELOPER · 명지대학교 컴퓨터공학과 2027.02 졸업예정</sub></div>
