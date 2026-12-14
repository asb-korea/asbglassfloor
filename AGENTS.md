# AI 작업 규칙 (AGENTS.md)

Codex·GPT 같은 AI 코딩 도구가 이 저장소에서 일하기 전에 읽는 파일이다. Claude Code도 같은 저장소에서 일한다.
이 저장소는 **공개**다. 여기에 쓰는 모든 것은 누구나 볼 수 있다.

## 누구와 일하나

- 주인은 주식회사 글로브(ASB KOREA) 대표다. 개발자가 아니다.
- 답과 PR 설명은 쉬운 한국어로, 표를 써서 쓴다. 답을 먼저 쓰고, 할 일은 "무엇이 문제 → 무엇을 바꿀지"로 쓴다.
- 화면이 바뀌는 수정은 바뀌기 전/후 시안을 먼저 보여 주고 대표 OK를 받은 뒤 만든다.
- 숫자, 인증, 회사 정보는 원본 그대로 쓴다. 확인 안 된 숫자는 쓰지 않는다. 새 문구는 제안으로 보여 준다.

## 작업 순서

1. 열린 PR부터 본다. 같은 파일을 고치는 PR이 있으면 손대지 말고 대표에게 알린다.
2. 최신 `main`에서 `gpt/<짧은-설명>` 브랜치를 만든다.
3. 고친 뒤 `npm run lint`와 `npm run build`를 통과시킨다. 화면을 바꿨으면 컴퓨터 폭과 폰 폭(390px)에서 확인한다.
4. PR을 연다. 설명에는 무엇을, 왜, 어떻게 확인했는지, 바뀌는 화면을 적는다.
5. **여기서 멈춘다.** 병합과 운영 확인은 대표가 승인한 뒤 Claude가 한다.
6. 끝에 기록용 한 줄(날짜, PR 번호, 바뀐 것, 남은 것)을 적는다.

## 하지 말 것

| 하지 말 것 | 이유 |
|---|---|
| `main`에 직접 푸시, PR 병합 | `main`에 들어가면 바로 운영 사이트(www.globecorp.co.kr)가 바뀐다 |
| Vercel 배포·설정 변경 | 대표 승인 뒤 Claude가 한다 |
| 비밀번호, API 키, `.env`, 메일 주소, 가격, 내부 자료를 커밋 | 공개 저장소다 |
| 비밀번호·확인 코드를 묻거나 입력 | 로그인은 대표가 직접 한다 |
| 문의 양식을 실제로 보내 보기 | 실제 메일이 나간다 |
| 인증 표현, 회사 주소 표기 바꾸기 | 대표 요청이 있을 때만 |
| 제품·사례 소개 밖의 새 홍보 문구(정책, 예산, 인증 주장) | 대표 확인 없이 넣지 않는다 |
| 검색 노출용 글 상자·문단을 새로 추가 | 지금 디자인을 유지한다. 필요하면 기존 사진 설명·바닥글·메타데이터에 한 줄로 |

## 이 저장소: 글라스 홈페이지 (www.globecorp.co.kr)

- Next.js 16(App Router), React 19, Tailwind CSS 4, framer-motion.
- `main`은 보호돼 있어 PR로만 바뀐다. PR마다 Vercel 미리보기가 생긴다(Vercel 로그인 필요).

| 무엇 | 어디 |
|---|---|
| 전체 틀, 바닥글, 회사 정보 데이터(JSON-LD) | `src/app/layout.tsx`, `src/components/Footer.tsx` |
| 홈 | `src/app/page.tsx`, 제품 사진 두 칸은 `src/components/ProductShowcase.tsx` |
| 페이지 제목·설명 | 각 `page.tsx`/`layout.tsx`의 `metadata`, 공통 함수 `src/lib/seo.ts` |
| 검색엔진용 페이지 목록 | `src/app/sitemap.ts`, `src/app/robots.ts` |
| 시공 사례 | `src/data/referenceProjects.ts` |
| 문의 메일 | `src/app/api/contact/route.ts` |
| 없는 주소 안내(404) | `src/app/not-found.tsx` |

### 화면 규칙

- 홈 검색 제목·설명·사이트 이름은 대표가 2026-12-11에 정하고 2026-12-14에 제목을 바꿨다(제목 "ASB 스마트코트 | 종목별 LED 라인이 변경되는 체육관 플로어 시스템", 사이트 이름 "ASB 스마트코트 · 글로브"). 대표 요청 없이 바꾸지 않는다.
- 네이버 연관 채널(검색 칸 아래 블로그·유튜브·인스타그램 버튼)은 `src/app/layout.tsx`의 따로 떨어진 Organization 데이터에서 나온다. 바닥글 SNS 링크를 바꾸면 이것도 같이 바꾼다.
- 한글 줄에 `font-light`(300)를 쓰지 않는다. 가는 대체 글꼴로 나와 흐려 보인다.
- 본문은 `break-keep`(단어 중간에서 안 끊음)을 쓴다. 폰 폭에서 한 단어만 다음 줄로 넘어가지 않는지 본다.

### 파일 규칙

- `public/`에 새로 넣는 파일 이름은 영문 소문자, 숫자, 하이픈만 쓴다. **한글 파일명은 Vercel에서 깨진다.**
- 영상은 1080p H.264(faststart), 사진은 JPG나 WebP로 줄여서 넣는다. 저장소가 이미 크다(약 1.4GB).

### 문의 양식

- 메일 설정은 Vercel 환경변수에만 있다: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`, `CONTACT_EXTRA_RECEIVERS`. 코드에 값을 넣지 않는다.

### 예전 문서

- `README.md`, `DEPLOYMENT_GUIDE.md`는 예전 안내다. 작업과 배포는 이 파일의 규칙을 따른다.
