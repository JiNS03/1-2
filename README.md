# 🎲 룰북 — 보드게임 룰 설명 + 점수 계산 (React SPA)

보드게임 카페 칠판 컨셉의 사이트입니다. 룰을 **준비 · 진행 방법 · 승리 조건**으로 정리해서 보여 주고,
게임마다 맞는 방식으로 **점수를 계산**한 뒤 결과를 **기록장**에 저장합니다. 데이터는 Supabase에 저장됩니다.

- **배포 URL**: https://jins03-1-2.vercel.app
- **저장소**: https://github.com/JiNS03/1-2

## 기술 스택
| 구분 | 사용 |
|---|---|
| UI | React 18.3 (JavaScript, 함수 컴포넌트 + Hooks) |
| 라우팅 | React Router 6 |
| 빌드 | Vite 5 |
| 백엔드 | Supabase (PostgreSQL, `@supabase/supabase-js`) |
| 스타일 | 순수 CSS (`src/styles/global.css`, CSS 변수) |
| 테스트 | Vitest + Testing Library (jsdom) |
| 배포 | Vercel |

## 실행 방법
```bash
git clone https://github.com/JiNS03/1-2.git
cd 1-2
npm install
cp .env.example .env      # VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY 입력
npm run dev               # http://localhost:5173
npm test                  # 테스트
npm run build             # 배포용 빌드 (dist/)
```
- `.env`가 비어 있으면 **브라우저 메모리의 임시 데이터(예시 6개)** 로 동작하고 화면 위에 안내 띠가 보입니다.
- Supabase 준비: SQL Editor에서 `supabase/schema.sql` → `supabase/seed.sql` 순서로 실행합니다.
- `.env`는 `.gitignore`에 들어 있어 커밋되지 않습니다. 배포 환경에서는 Vercel 대시보드의 Environment Variables에 같은 두 값을 등록합니다.

## 라우트 (8개)
| 경로 | 페이지 | 내용 |
|---|---|---|
| `/` | HomePage | 소개 + 최근 등록된 룰 3개 |
| `/games` | GameListPage | 목록 + 검색 · 카테고리 · 난이도 · 인원 필터 |
| `/games/:id` | GameDetailPage | [룰 보기] / [점수 계산] 탭 (`?tab=score`) + 수정 · 삭제 |
| `/records` | RecordsPage | 점수 기록장 (게임별 필터 `?game=`) · 메모 수정 · 삭제 |
| `/games/new` | GameNewPage | 룰 등록 폼 |
| `/games/:id/edit` | GameEditPage | 룰 수정 폼 |
| `/about` | AboutPage | 서비스 소개 · 데이터 흐름 |
| `*` | NotFoundPage | 잘못된 주소 |

모든 라우트는 공통 `Layout`(헤더 네비게이션 + 푸터) 안에 그려집니다. Vercel에서 새로고침해도 404가 나지 않도록 `vercel.json`에서 모든 경로를 `index.html`로 돌립니다.

## 폴더 구조
```
src/
├─ main.jsx, App.jsx        라우터 · 전역 Provider · 라우트 표
├─ pages/                   라우트 단위 화면 (데이터를 가져오고 상태를 고른다)
├─ components/              재사용 UI (props만 받아서 그린다)
├─ hooks/                   useAsync · useGames · useGame · useMutation · useGameForm
├─ context/                 ToastContext (전역 알림)
├─ lib/                     supabase 클라이언트 · gamesApi(CRUD) · 검증 · 필터 · 포맷 (순수 함수)
└─ styles/global.css
supabase/                   schema.sql (테이블 · 정책), seed.sql (예시 데이터)
tests/                      단위 · 컴포넌트 · 앱 흐름 테스트
```

## 재사용 컴포넌트 (17개)
| 컴포넌트 | props로 달라지는 것 |
|---|---|
| `Button` | `variant`(primary/secondary/danger/ghost), `to`(링크), `loading`(스피너 + 비활성화) |
| `Spinner` | `size` |
| `Field` | `as`(input/textarea/select), `error`, `hint`, `required` |
| `Loading` · `ErrorState` · `EmptyState` | 메시지, `onRetry`, `icon`, `action` |
| `AsyncView` | `status` · `isEmpty`에 따라 로딩/에러/빈/내용 중 하나를 그린다 |
| `Badge` · `DifficultyBadge` | `tone`, `level` |
| `GameMeta` | `game`, `compact` |
| `GameCard` · `GameList` | `game`, `games` |
| `FilterBar` | `filter`, `onChange`, `onReset`, 결과 개수 |
| `RuleSteps` · `RuleBook` | 룰 내용, `preview`(미리보기 모드) |
| `GameForm` | `initialValues`, `submitLabel`, `submitting`, `submitError`, `onSubmit` |
| `ConfirmDialog` | `open`, `pending`, `error`, `onConfirm` |
| `Toast` · `PageHeader` | `type`/`message`, `title`/`actions` |

**페이지와 UI 분리 기준**
- 페이지(`pages/`)는 훅으로 데이터를 가져오고, 저장/삭제를 부르고, 이동(navigate)을 결정합니다.
- 컴포넌트(`components/`)는 데이터를 어디서 가져오는지 모르고 props만으로 그립니다.
- 예를 들어 `GameForm`은 등록과 수정이 같이 쓰고, 어디에 저장할지는 `onSubmit`으로 부모가 정합니다.

## 상태 설계
| 상태 | 위치 | 이유 |
|---|---|---|
| 서버 데이터 (목록 · 상세) + `status` · `error` | `useGames()`, `useGame(id)` (내부 `useAsync`) | 조회 흐름을 페이지 밖으로 분리, 모든 화면이 같은 모양으로 씀 |
| 필터 (`query`, `category`, `difficulty`, `players`) | `GameListPage` | `FilterBar`(입력)와 `GameList`(결과)가 함께 써야 해서 **공통 부모로 끌어올림** |
| 폼 입력값 · touched · submitted | `useGameForm` (GameForm 안) | 폼 안에서만 필요. 입력값이 미리보기(`RuleBook`)로 **props로 내려감** |
| 저장/삭제 진행 중 · 실패 | `useMutation()` (페이지) | 버튼 비활성화 · 에러 표시를 페이지마다 같은 방식으로 |
| 알림(토스트) 목록 | `ToastContext` (전역) | 저장 후 다른 페이지로 이동해도 알림이 남아야 함 |

### useEffect와 데이터 요청 (`src/hooks/useAsync.js`)
```js
useEffect(() => {
  let ignore = false;                       // 늦게 도착한 응답을 버리기 위한 표시
  setState(... "loading");
  fetcher().then(data => !ignore && setState(... "success"))
           .catch(err  => !ignore && setState(... "error"));
  return () => { ignore = true; };          // cleanup: id가 바뀌거나 화면을 떠나면
}, [...deps, reloadKey]);
```
- `useGames()`는 deps가 `[]`라서 화면이 처음 나타날 때 한 번 요청합니다.
- `useGame(id)`는 deps가 `[id]`라서 주소의 id가 바뀌면 다시 요청합니다.
- "다시 시도" 버튼은 `reloadKey`를 1 올려 같은 요청을 다시 실행합니다.

### 로딩 · 에러 · 빈 상태 통일
모든 핵심 화면(홈, 목록, 상세, 수정)이 `AsyncView` 하나를 거쳐서 같은 순서로 상태를 보여 줍니다.

| 상태 | 화면 |
|---|---|
| 로딩 | 스피너 + "불러오는 중입니다…" |
| 에러 | "요청에 실패했습니다. 다시 시도하세요." + 다시 시도 버튼 |
| 빈 데이터 | "표시할 데이터가 없습니다." + 등록 버튼 |
| 필터 결과 0개 | "조건에 맞는 게임이 없습니다." + 필터 초기화 |
| 없는 id | "해당 게임을 찾을 수 없습니다." |

## 이벤트 → 상태 → 렌더링 (명확한 지점)
1. **필터 변경 → 목록 변경**: `FilterBar` onChange → `setFilter` → `useMemo(filterGames)` → 카드 개수 · "6개 중 2개" 표시
2. **입력 → 실시간 미리보기**: 폼 입력 → `values` 변경 → 오른쪽 `RuleBook`이 같은 값으로 다시 그려짐 (줄마다 번호 목록, 글자 수 표시)
3. **저장 · 삭제 성공 → 알림 + 이동**: 제출 → `useMutation.run` → 성공 시 `toast.show()` + `navigate()`
4. **제출 중 → 버튼 비활성화**: `pending` true → 버튼에 스피너와 "저장 중…", 입력칸 비활성화
5. **검증 실패 → 에러 표시**: 제출 → `submitted` true → 필드 아래 에러 + 상단 "잘못된 항목 n개"

### 하나의 기능이 연결되는 흐름 (룰 등록)
`/games/new` **라우팅** → `GameNewPage`가 `GameForm` **컴포넌트**를 그림 → 입력이 `useGameForm`의 **state**에 쌓임 → 제출 **이벤트** → 검증 통과 시 `gamesApi.create`(Supabase insert) → 성공하면 토스트를 띄우고 `/games/:id`로 이동 → `useGame(id)`가 새 데이터를 불러와 **렌더링**

## CRUD (Supabase)
`src/lib/gamesApi.js` 한 곳에 모았습니다. 페이지와 훅은 저장소가 Supabase인지 몰라도 됩니다.

| 동작 | 호출 | 성공 후 |
|---|---|---|
| 목록 | `select * order by created_at desc` | 카드 목록 |
| 상세 | `select … eq(id).maybeSingle()` | 룰 본문, 없으면 "찾을 수 없음" |
| 등록 | `insert(...).select().single()` | 알림 → 새 룰 상세로 이동 |
| 수정 | `update(...).eq(id)` | 알림 → 상세로 이동 |
| 삭제 | 확인 대화상자 → `delete().eq(id)` | 알림 → 목록으로 이동 |

### 점수 기록 (`score_records` 테이블, `src/lib/recordsApi.js`)
| 동작 | 호출 | 화면 |
|---|---|---|
| 저장 | `insert(...).select().single()` | 점수 계산 탭의 "결과 저장하고 새 게임" (메모 200자 검증 · 저장 중 표시) |
| 목록 | `select * order by created_at desc` (게임별 `eq(game_id)`) | 상세의 "지난 기록", `/records` |
| 수정 | 메모 `update(...).eq(id)` | 기록 카드의 "메모 고치기" |
| 삭제 | 확인 대화상자 → `delete().eq(id)` | 기록 카드의 "지우기" |

게임을 지우면 기록도 함께 지워집니다(`on delete cascade`).

### 점수 계산 방식 (`src/lib/scoring.js`)
| 방식 | 게임 | 계산 |
|---|---|---|
| 이긴 사람이 가져가기 | 루미큐브 · 우노 · 도미노 | 진 사람 손에 남은 점수를 이긴 사람이 가져감 (루미큐브는 진 사람 마이너스, 우노 500점 · 도미노 100점 목표, 우노 카드 점수 도우미) |
| 항목별 합산 | 스플렌더 · 하모니즈 · 보난자 | 항목 점수 × 배수 합계 (스플렌더 귀족 ×3, 15점 도달 표시) |
| 라운드 점수판 | 할리갈리 · 원카드 · 직접 올린 게임 | 판마다 점수 합산 (원카드는 낮을수록 1등) |
| 승패 기록 | 오목 · 체스 · 윷놀이 · 마피아 · 아발론 | 이긴 사람 · 편 · 진영을 눌러 승수 집계 (무승부 지원) |

진행 중인 점수판은 `useLocalState`(localStorage) 훅으로 새로고침해도 유지됩니다.

- DB 컬럼은 snake_case, 앱 안에서는 camelCase를 씁니다(`toGame` / `toRow`).
- 테이블에 길이 · 범위 CHECK 제약을 걸어서, 화면 검증을 우회해도 잘못된 값은 저장되지 않습니다.

## 폼 UX
- **controlled input**: 모든 입력이 `value` + `onChange`로 state와 연결됩니다.
- **필수값 검증**: 이름, 한 줄 소개, 진행 방법, 승리 조건이 필수이고, 인원 범위(최소 ≤ 최대)와 시간 범위도 검사합니다.
- **에러 표시**: 해당 필드 아래에 표시합니다. 한 번 건드린 필드부터 보여 주고, 제출을 시도하면 전체를 보여 줍니다. 상단에는 에러 개수를 요약합니다.
- **제출 중**: 버튼에 스피너와 "저장 중…"을 표시하고, 버튼과 입력칸을 비활성화합니다.
- **요청 실패**: 폼 위에 "저장에 실패했습니다. (원인)"을, 삭제 대화상자 안에는 삭제 실패를 표시합니다.

## 🎁 보너스
- **전역 상태**: `ToastContext`로 알림을 전역에서 관리합니다. value를 `useMemo`로 고정해 불필요한 리렌더를 막습니다.
- **메모이제이션**:
  - 필터 결과는 `useMemo`로 계산합니다.
  - `GameCard`는 `React.memo`로 감싸서, 필터가 바뀌어도 그대로인 카드는 다시 그리지 않습니다.
  - 핸들러는 `useCallback`으로 고정합니다.

## 테스트
`npm test` → **40개 통과** (Vitest)
- `scoring.test.jsx`: 게임별 점수 계산, 기록 CRUD, 점수판 입력 검증 → 순위 렌더링
- `lib.test.js`: 검증, 필터, DB 매핑, 임시 저장소 CRUD, 포맷
- `components.test.jsx`:
  - `AsyncView`의 4가지 상태
  - `GameForm`의 검증 · 미리보기 · 제출 중 · 실패 표시
  - `FilterBar`
- `app.test.jsx`: 라우팅부터 렌더링까지 전체 흐름
  - 목록 로딩 → 필터 → 상세 → 삭제 + 알림
  - 등록 → 상세 이동 → 수정
  - 404

## 보안 · 저작권
- Supabase 키는 `.env`(로컬)와 Vercel 환경변수(배포)에만 둡니다. 저장소에는 `.env.example`(빈 값)만 있습니다.
- 브라우저에서는 anon key만 사용하고, service_role key는 쓰지 않습니다.
- 과제 범위라서 RLS 정책을 "누구나 읽기 · 쓰기"로 열어 두었습니다(`supabase/schema.sql`). 실제 서비스라면 Auth를 붙이고 작성자 기준 정책이 필요합니다.
- 룰 설명은 공식 룰북 문장을 옮기지 않고 직접 요약한 글입니다. 예시 데이터는 윷놀이, 오목, 체스, 마피아, 도미노, 원카드 같은 전통 · 대중 게임입니다.
