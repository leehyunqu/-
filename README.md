# 초 단위 시간 변환기

초를 시·분·초 형식으로 변환하는 Node.js 예제입니다. 24시간을 넘어도 시간은 계속 누적됩니다.

Node.js 24에서 별도 패키지 설치 없이 실행할 수 있습니다.

```sh
node -e "console.log(require('./duration.cjs').formatDuration(3661))"
# 01:01:01
```

입력은 0부터 `Number.MAX_SAFE_INTEGER`까지의 정수입니다. 범위를 벗어나거나 정수가 아니면 `RangeError`가 발생합니다.

## 테스트

```sh
node --test duration.test.cjs
```

GitHub Actions는 PR과 `main` 브랜치 푸시에서 같은 테스트를 실행합니다.
