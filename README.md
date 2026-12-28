# onboarding-todo-web-week5

SSCCOps Maintainer Onboarding 5회차(Framework Migration)를 시작할 때 쓰는 화면 코드입니다.
4회차까지 완성한 HTML, JavaScript 화면이고, 5회차에서 이 코드를 Next.js로 옮깁니다.
서버는 [onboarding-todo-server-week5](https://github.com/bell-person-ii/onboarding-todo-server-week5)에 있습니다.

## 들어 있는 것

- TODO 목록, 등록, 수정, 완료, 삭제 화면과 마감일 입력
- 설정(`js/config.js`), API 호출(`js/api.js`), 화면(`js/app.js`)으로 나눈 구조
- API 호출 테스트와 GitHub Actions(`ci.yml`)
- `AGENTS.md`

서버에 있는 우선순위(`priority`)는 화면에 나오지 않습니다. 4회차에서 서버에만 추가한 기능입니다.

## 시작하기

1. 이 페이지 위쪽의 **Use this template → Create a new repository**를 누릅니다.
2. 이름은 `onboarding-todo-web`으로 합니다. 이미 있는 이름이면 다른 이름을 써도 됩니다.
3. 서버를 먼저 8000번 포트로 실행합니다. 방법은 서버 README에 있습니다.
4. 만든 Repository를 내려받아 실행합니다. 테스트에는 Node.js 22 이상이 필요합니다.

```bash
git clone https://github.com/<내 아이디>/onboarding-todo-web.git
cd onboarding-todo-web

node --test                       # 전부 통과하는지 확인
python3 -m http.server 5500       # http://localhost:5500 (Windows: python -m http.server 5500)
```

## 배포하기

- `js/config.js`의 `API_BASE`는 `http://localhost:8000`으로 되어 있습니다. 배포하려면 자신의 Render 서버 주소로 바꾸세요.
- 서버의 `ALLOWED_ORIGINS`에 화면을 배포한 주소를 추가하세요. 빠뜨리면 화면에 `Failed to fetch`가 나옵니다.
- `main` 보호 규칙은 복사되지 않으니 다시 설정하세요.
- Cloudflare Pages를 처음 설정한다면 [3회차 안내](https://github.com/sscc-lab/onboarding-todo-web)를 참고하세요.

## 5회차 3단계에서 쓰는 Next.js 버전

16.5.3 이상을 쓰세요. 16.0부터 16.4.0까지는 원격 코드 실행 취약점이 있습니다([GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw)). `package.json`에 더 낮은 버전이 있으면 아래 명령으로 올립니다.

```bash
npm install next@16.5.3 eslint-config-next@16.5.3
npm audit     # found 0 vulnerabilities
```
