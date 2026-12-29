# React Todo SPA

React로 만드는 할 일 관리 서비스입니다.

미션: 버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기

## 기술 스택

- React
- Vite
- JavaScript
- CSS

## 로컬 실행 방법

프로젝트 폴더에서 아래 명령어를 실행합니다.

npm install
npm run dev

터미널에 표시되는 Local 주소로 접속합니다.

## 진행 상황

- [x] React 프로젝트 생성
- [x] 할 일 입력 및 입력 미리보기
- [x] 할 일 추가
- [x] 목록과 개수 표시
- [x] 완료 체크 기능 동작 확인
- [x] 삭제 기능
- [x] 수정 기능
- [x] 컴포넌트 분리
- [x] PageHeader 분리: title, description props로 제목과 설명 표시
- [x] Button 분리: 추가·저장·취소·수정·삭제 버튼에 공통 적용
- [x] EmptyState 분리: 할 일이 없을 때 공통 안내 표시
- [x] ErrorState 분리: 추가·수정 폼의 에러 안내에 공통 적용
- [x] 라우팅
- [x] Supabase 또는 Firebase 원격 CRUD
- [x] 로딩·에러·빈 상태 처리
- [x] 배포
- [x] useTodos 커스텀 훅으로 데이터 조회·갱신 분리
- [x] 목록·등록 페이지에서 원격 등록
- [x] 목록·수정 페이지에서 제목 원격 수정
- [x] 완료 체크·해제 원격 저장
- [x] 삭제 후 새로고침해도 삭제 상태 유지
- [x] 저장 중 버튼 비활성화 및 요청 실패 안내

## 현재 데이터 저장 방식

Supabase의 todos 테이블에 데이터를 저장합니다.
새로고침하면 원격 데이터를 다시 불러옵니다.

useTodos 훅이 조회·등록·수정·삭제를 담당하고,
요청 성공 후 React state에 결과를 반영합니다.

현재는 로그인 없이 함께 사용하는 공용 학습용 목록입니다.
방문자는 등록된 할 일을 조회·등록·수정·삭제할 수 있습니다.

## 제출 링크

- GitHub: https://github.com/pjy0802-source/react-todo-spa
- 배포 URL: https://react-todo-spa.vercel.app/
## 재사용 컴포넌트

- PageHeader: 페이지 제목과 설명
- Button: 공통 버튼
- Input: 텍스트 입력칸
- EmptyState: 빈 데이터 안내
- ErrorState: 에러 안내
- TodoForm: 할 일 추가 폼
- TodoEditForm: 할 일 수정 폼
- TodoItem: 할 일 항목과 동작 버튼

## 페이지 라우트

- / : 홈
- /todos : 할 일 목록
- /todos/new : 할 일 등록
- /todos/:id : 할 일 상세
- /todos/:id/edit : 할 일 수정
- 그 외 주소 : Not Found 안내

## 상태와 데이터 흐름

할 일 목록은 App의 state에서 관리하고 페이지에 props로 전달합니다.
입력값과 입력 에러는 해당 폼을 사용하는 페이지에서 관리합니다.
사용자 이벤트가 상태를 변경하면 React가 변경된 화면을 렌더링합니다.

데이터는 Supabase에 저장합니다.
useTodos 훅이 원격 데이터를 불러와 React state에 반영하므로,
브라우저를 새로고침해도 저장한 데이터가 유지됩니다.

## 환경변수 설정

프로젝트 최상위의 .env.example을 복사해 .env.local을 만듭니다.
아래 변수에 본인 Supabase 프로젝트의 값을 입력합니다.

- VITE_SUPABASE_URL
- VITE_SUPABASE_PUBLISHABLE_KEY

설정 후 개발 서버를 재시작합니다.
.env.local은 Git에 포함하지 않습니다.