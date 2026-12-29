# Jay

## 연습용 회원가입 페이지

이메일 형식, 비밀번호 길이, 비밀번호 확인 일치 여부를 검사하는 페이지입니다. 입력한 내용은 전송되거나 저장되지 않습니다.

- 실행: `index.html`을 브라우저에서 엽니다.

### 테스트

Node.js 20 이상이 필요합니다. 처음 한 번만 준비합니다.

```
npm install
npx playwright install chromium
```

- `npm test`: 전체 테스트
- `npm run test:unit`: 입력 검사 규칙만 (준비 과정 없이 실행 가능)
- `npm run test:e2e`: 브라우저 화면 동작만

PR을 만들거나 수정할 때, 그리고 `main`에 합쳐질 때 GitHub Actions가 전체 테스트를 자동으로 실행합니다.
