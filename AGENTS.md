# AGENTS.md — onboarding-todo-web

이 저장소를 고칠 때 지키는 규칙. 규칙이 바뀌면 같은 PR에서 이 파일도 고친다.

## 프로젝트

- TODO 서비스의 Frontend. 빌드 도구 없이 HTML + JavaScript(ES Module)를 그대로 내려준다.
- 서버는 `onboarding-todo-server`(FastAPI)에 있고, 두 저장소는 아래 "API 계약"으로만 이어진다.

## 구조와 책임

| 파일 | 하는 일 | 두지 않는 것 |
|---|---|---|
| `index.html` | 화면 뼈대 · 스타일 | JavaScript 코드 |
| `js/config.js` | 서버 주소 `API_BASE` — 여기 한 곳에만 | — |
| `js/api.js` | 서버에 닿는 유일한 곳 (`fetch`) | 화면(DOM) |
| `js/app.js` | 화면 그리기 · 버튼 처리 | `fetch` · 서버 주소 |
| `tests/api.test.js` | 가짜 `fetch`로 Method · 주소 · 본문 확인 | 진짜 서버 호출 |

- 새 요청은 `api.js`에 함수를 더하고 `app.js`가 그 함수를 부른다.

## API 계약

- `/todos` · `/todos/{id}`, JSON 키는 snake_case, 날짜는 `YYYY-MM-DD`.
- PATCH에는 바꿀 값만 보낸다. 없는 값은 `""`로 보내지 않고 키를 뺀다 — 빈 날짜는 서버가 422로 막는다.
- 4xx · 5xx는 `check()`가 오류로 던져 화면에 보인다. 삼키지 않는다.
- 계약이 바뀌면 서버가 배포된 **뒤에** 이 저장소를 Merge한다. 순서가 바뀌면 배포된 화면이 깨진다.

## Git · PR

- Issue 하나 = Branch 하나 = PR 하나. `main`은 PR로만 바뀌고 Squash Merge한다.
- Branch `type/#번호-설명` · Commit `#번호 type: 내용` · PR 제목 `[#번호] 내용` · 본문에 `Closes #번호`.

## 테스트 · 실행 · 배포

```bash
node --test                    # CI의 test Job과 같다
python3 -m http.server 5500    # http://localhost:5500 — 서버는 8000번에 띄워 둔다
```

- `api.js`의 함수를 더하거나 보내는 본문을 바꾸면 `tests/api.test.js`에 확인을 더한다.
- `main`에 Merge하면 Cloudflare Pages가 배포한다. 빌드 단계는 없다.

## 하지 말 것

- npm 패키지 · 프레임워크 · 빌드 도구를 더하지 않는다.
- 서버에서 받은 글자를 `innerHTML`로 넣지 않는다. `textContent`를 쓴다.
- 요청하지 않은 스타일 정리 · 파일 이동을 섞지 않는다.
- 테스트를 지우거나 skip해서 통과시키지 않는다.

## 끝났다고 말하기 전에

- [ ] `node --test`가 전부 통과하고 바뀐 요청의 테스트가 있다
- [ ] `fetch`는 `api.js`에만 있다
- [ ] 브라우저에서 직접 눌러 봤다 — 성공과 실패 메시지 둘 다
