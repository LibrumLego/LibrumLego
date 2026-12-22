![Jimin Kook — Web & AI Full-Stack Developer](portfolio-banner.svg)

<div align="center">
  <h2>화면 뒤의 상태까지 챙겨, 끝까지 동작하는 서비스를 만듭니다.</h2>
  <p>Next.js·React·TypeScript·Supabase·OpenAI로 웹 서비스와 AI 활용 도구를 설계·구현·검증하는 신입 웹·AI 풀스택 개발자 <b>국지민</b>입니다.</p>
  <p>
    <a href="https://github.com/LibrumLego/zeta-setting-check"><b>제타 설정 반영 점검기</b></a> ·
    <a href="https://github.com/LibrumLego/applyguard-agent-portfolio"><b>ApplyGuard</b></a> ·
    <a href="https://tubetopost.vercel.app/demo"><b>TubeToPost Demo</b></a> ·
    <a href="https://emoticonphoto.com/"><b>이모티콘 사진관</b></a> ·
    <a href="https://github.com/LibrumLego/LibrumLego/tree/main/projects/corevia"><b>Corevia W07</b></a> ·
    <a href="https://wongok-borderless.vercel.app"><b>원곡 보더리스 Live</b></a>
  </p>
  <kbd>삼일PwC AX인재전쟁 상위 5%</kbd>&nbsp;
  <kbd>앱인토스 출시: 일단보류</kbd>&nbsp;
  <kbd>52곳 · 6개 언어 라이브</kbd>
</div>

---

## 제타 설정 반영 점검기 · zeta 대화 설정 대조 크롬 확장

**개인 · Chrome MV3 사이드 패널 · 177개 테스트 통과** — JavaScript · Chrome Extension(MV3 · Side Panel) · Node Test

AI 채팅(zeta) 플레이 중 정해 둔 호칭·관계·등장 금지 설정을 AI 대사가 어겼는지, 근거 구절과 설정 원문을 나란히 보여 주는 크롬 확장입니다.

- 폼·칩과 텍스트 편집기를 동기화해 호칭·관계·등장 금지·별칭 규칙을 관리하고, `지금 선택한 대화 가져오기`와 `Alt+Shift+Z`로 iframe 줄바꿈과 화자 이름 줄을 그대로 수집
- 모순 의심·판단 보류·충돌 없음 3단계 판정, 바로잡기 문구 복사, 반복 표현 감지, 2회 이상·‘대화 속 약속’ 호칭 추천을 외부 서버 전송 없이 로컬에서 처리
- 실제 zeta 방 AI 대사 36개 표본에서 호칭 이탈 1건 검출·오탐 0건, 초기 보류 28건→0건으로 개선
- DOM 없이 동작하는 순수 판정 엔진과 `node --test` 177개 자동 테스트로 회귀 검증

[Code](https://github.com/LibrumLego/zeta-setting-check)

## ApplyGuard · 신입 개발자용 지원 준비 AI 에이전트

<img src="assets/applyguard-today.jpg" width="320" align="right" alt="공고 7건 중 볼 2건만 위로 올린 ApplyGuard 화면">

**개인 · 2026 LangChain Personal Agent Hackathon 출품작 · 47개 테스트 통과** — Python · LangChain Deep Agents · LangGraph · OpenAI · Streamlit

새 채용 공고를 대신 걸러 보고, 사실만 담은 자기소개 초안을 준비한 뒤, 기록을 바꾸기 직전에 멈춰 승인을 받는 AI 에이전트입니다.

- 공고 판단과 초안 검사는 항상 같은 결과를 내는 규칙 도구가, 도구 호출 순서와 설명은 LLM이 맡도록 역할을 분리
- 상태를 바꾸는 도구 2종에만 `interrupt_on` 승인을 걸고, 서브에이전트에는 읽기 도구만 제공
- 프로필에 없는 경력·수상·자격증은 기본으로 차단하고, 막을 문장 100개와 통과할 문장 105개로 회귀 검증
- 직접 만든 상황 10종을 실제 모델로 3회씩 실행해 30회 모두 기대대로 동작, 승인 없이 바뀐 데이터 0회

[Code](https://github.com/LibrumLego/applyguard-agent-portfolio)

<br clear="right">

## TubeToPost · YouTube 자막 기반 한국어 블로그 초안 웹 서비스

**개인 · 소스·로그인 없는 데모 공개 · 설계·구현·검증** — Next.js 16 · React 19 · TypeScript · Tailwind v4 · Supabase(Auth/Postgres/Edge Functions) · OpenAI

YouTube 자막을 검수·편집 가능한 한국어 블로그 초안으로 바꾸는 웹 서비스입니다.

- Supabase PostgreSQL에 비동기 작업 상태를 저장하고 attempt·lease 검증과 트랜잭션으로 완료 처리
- revision 기반 저장 충돌(409) 처리, RLS·요청 제한·모델 호출 전 비용 예약 구현
- 자막 공급자 장애와 자막 미제공을 구분해 진단 정보를 기록하고, 만료·중단 작업 복구와 제한된 재시도 구현
- lint·타입 검사·프로덕션 빌드·Deno 워커 테스트·회귀 스크립트로 동작 확인

[Demo](https://tubetopost.vercel.app/demo) · [Code](https://github.com/LibrumLego/tubetopost)

## 이모티콘 사진관 · 카카오톡 이모티콘 제안 전 검수 웹 도구

**개인 · 무료 웹 도구 공개 · 운영 시작 단계** — HTML · CSS · JavaScript · Canvas · Cloudflare Pages

카카오톡 이모티콘 PNG를 제안 전에 점검하는 무료 웹 도구입니다. 이미지는 서버로 보내지 않고 브라우저 안에서만 처리합니다.

- 개수·크기·용량·형식·투명 배경·움직이는 WebP 프레임 규격 검수 및 실제 크기·비슷한 짝·테마 갤러리·인쇄/PDF 제공
- 커스텀 도메인 연결, Cloudflare Pages 보안 헤더·CSP, sitemap·robots.txt, 구글 서치콘솔·네이버 서치어드바이저 등록
- Umami 익명 기능별 이벤트 통계 적용

[Live](https://emoticonphoto.com/) · [Demo](https://emoticonphoto.com/?demo) · [Code](https://github.com/LibrumLego/emoticon-photostudio)

## Corevia W07 · 거래처 판매장려금 합산 승인 시스템

**개인 제출작 · AX인재전쟁 ONLINE 삼일PwC 회차 참가자 2,916명 중 상위 5%** — JavaScript · Node.js · HTML/CSS

업무 승인 규칙과 예외 재판정을 구현하고 시연한 대회 개인 제출작입니다.

- 관련 거래처의 월별 거래를 합산해 승인권자를 판정하고, 거래처 정보 정정 시 승인과 미완료 작업을 재판정
- 조건부 승인 지급 전 회계·자금 확인 절차 구현
- 정상 승인·조건 정정·거절 시나리오 시연(실제 지급 미수행)

[Project](https://github.com/LibrumLego/LibrumLego/tree/main/projects/corevia)

## 원곡 보더리스 · 6개 언어 관광 지도 웹 서비스

<img src="assets/wongok-home.png" width="200" align="right" alt="원곡 보더리스 홈">
<img src="assets/wongok-guide-answer.png" width="200" align="right" alt="AI 가이드 답변">

**2인 팀 · 서비스 기획과 웹 전체 구현·배포** — Next.js · TypeScript · Zustand · OpenAI · TourAPI · Vercel

안산 원곡동 다문화거리의 52개 장소를 지도·검색·AI 가이드·GPS 스탬프 투어로 연결했습니다. 2026 관광데이터 활용 공모전 출품작입니다.

- 하루 1,000건 한도의 공공 API 키를 서버 경로에 두고, 사용자별 요청 제한·허용 목록·캐시로 할당량과 키를 보호
- AI 가이드는 등록된 장소 안에서만 최대 3곳을 추천
- push·PR마다 lint·타입 검사·빌드, 운영 사이트 스모크 테스트

[Live](https://wongok-borderless.vercel.app) · [Code](https://github.com/LibrumLego/wongok-borderless-portfolio)

<br clear="right">

## 일단보류 · 구매 결정을 돕는 앱인토스 미니앱

<img src="assets/hold-home.png" width="200" align="right" alt="일단보류 홈">
<img src="assets/hold-decision.png" width="200" align="right" alt="결정 체크">

**개인 · 기획·개발·앱인토스 출시** — React 18 · TypeScript · Vite · Apps in Toss SDK · TDS

사고 싶은 물건을 담아 두고, 정해진 시간이 지난 뒤 스스로 다시 결정하게 돕습니다.

- 기한에 따른 상태를 한 함수로 계산해 모든 화면이 같은 판단을 사용
- 토스 저장소와 브라우저 저장소를 한 모듈로 감싸 실행 환경과 무관하게 동작
- 금액별 추천 보류 시간, 3문항 결정 체크, 1회 연장
- 동의 기반 알림, 광고 빈도 제한, 분석 이벤트에서 개인 기록 제외

[설계·코드 발췌](https://github.com/LibrumLego/hold-first-portfolio)

<br clear="right">

## More

| Project | |
| :--- | :--- |
| [TOMA](https://github.com/LibrumLego/Toma) | 4인 캡스톤 팀장 · 아키텍처·서버 데이터 설계 총괄, Figma 기반 팀 화면 설계·구현 · Kotlin · Jetpack Compose · OpenAI |
| [AI Wardrobe](https://github.com/LibrumLego/ai-wardrobe-portfolio) | 보유 옷 기반 AI 옷장 · Vanilla JS · IndexedDB · Vercel Serverless · OpenAI Responses API |
| [Tremor Station](https://github.com/LibrumLego/tremor-station) | 손떨림 측정 React·TS 앱인토스 미니앱 · 센서 권한과 백그라운드 전환 처리 |
| [Bullet Reclaimer](https://github.com/LibrumLego/bullet-reclaimer) | Phaser 3·TS 웹 액션 게임 · 반사 궤적 충돌 계산 |
| [AI News Insight](https://github.com/LibrumLego/ai-news-summarizer) | Next.js + AWS Lambda 뉴스 요약 · 응답 정규화와 실패 상태 처리 |

## Stack

**Frontend** React · TypeScript · Next.js · JavaScript · Zustand · Tailwind CSS<br>
**Backend & AI** Supabase (PostgreSQL · Auth · Edge Functions) · OpenAI API · Python · LangChain Deep Agents · REST API · Vercel Serverless · AWS Lambda<br>
**Workflow** Git · GitHub Actions · Vercel · Cloudflare Pages<br>
**Also** Kotlin · Jetpack Compose · Room · Apps in Toss SDK

<div align="center"><sub>JIMIN KOOK · WEB &amp; AI FULL-STACK DEVELOPER · 명지대학교 컴퓨터공학과 2027.02 졸업예정</sub></div>
