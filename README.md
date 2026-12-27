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
- [ ] 컴포넌트 분리
- [x] PageHeader 분리: title, description props로 제목과 설명 표시
- [x] Button 분리: 추가·저장·취소·수정·삭제 버튼에 공통 적용
- [x] EmptyState 분리: 할 일이 없을 때 공통 안내 표시
- [x] ErrorState 분리: 추가·수정 폼의 에러 안내에 공통 적용
- [ ] 라우팅
- [ ] Supabase 또는 Firebase 원격 CRUD
- [ ] 로딩·에러·빈 상태 처리
- [ ] 배포

## 현재 데이터 저장 방식

현재는 React state에 저장하므로 새로고침하면 목록이 초기화됩니다.
이후 원격 데이터베이스를 연결할 예정입니다.

## 제출 링크

- GitHub: https://github.com/pjy0802-source/react-todo-spa
- 배포 URL: 준비 중