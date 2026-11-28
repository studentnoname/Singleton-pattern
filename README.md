# Singleton 패턴 실습

TypeScript를 이용하여 Singleton 패턴을 구현하고, 동일한 객체가 반환되는지와 객체 내부의 상태가 공유되는지 확인하기 위해 실습을 진행하였다.

본 실습은 단일 프로세스 및 단일 스레드 환경을 기준으로 작성하였다.

## 1. 개발 및 실행 환경

- 운영체제: Windows
- 언어: TypeScript 7.0.2
- 실행 환경: Node.js v24.20.0
- 패키지 관리 도구: npm 11.19.0

## 2. 파일 구성

- `test.ts`: Singleton 패턴 구현 및 동일 인스턴스 비교, 상태 공유 확인 코드

## 3. 실행 방법

Node.js와 npm이 설치된 환경에서 저장소를 내려받은 후 `test.ts`가 존재하는 폴더에서 다음 명령어를 실행한다.
첫 실행 시 TypeScript 컴파일러를 다운로드하기 위해 인터넷 연결이 필요하다.

```powershell
npm.cmd exec --yes --package=typescript@7.0.2 -- tsc --strict --target ES2022 --module commonjs --outDir dist test.ts
node dist/test.js
```

## 4. 실행 결과

```text
동일한 인스턴스인가: true
변경 전 두 번째 변수의 카운터: 0
첫 번째 변수로 증가시킨 후 두 번째 변수의 카운터: 1
```

## 5. Singleton 구현 방식

생성자를 `private`으로 선언하여 클래스 외부에서 `new`를 이용한 객체 생성을 제한하였다.

`getInstance()`를 처음 호출하면 객체를 생성하고 `SingletonClass` 내부의 정적 필드인 `instance`에 저장한다.

이후 `getInstance()`를 다시 호출하면 이미 생성된 객체가 존재하므로 새로운 객체를 생성하지 않고 저장된 객체를 반환한다.

두 변수를 `===`로 비교하였을 때 `true`가 출력되었으므로 두 변수가 동일한 객체를 참조하고 있음을 확인하였다.

또한 첫 번째 변수에서 `increment()`를 호출한 후 두 번째 변수에서 카운터를 읽었을 때 값이 0에서 1로 변경되었으므로 두 변수가 하나의 인스턴스를 공유하고 있음을 확인하였다.
