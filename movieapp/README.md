# Movieapp 복원 프로젝트

movieapp.zip의 JS/CSS 소스맵에서 앱 코드와 스타일을 복원했습니다. 원래 package.json과 개발 설정은 ZIP에 없어 Vite 기반으로 새로 구성했습니다. JSX를 포함한 파일은 .jsx 확장자를 사용합니다. 원본 ZIP 및 기존 배포 폴더는 변경하지 않았습니다. 메뉴 PNG는 빌드 JS에 포함된 이미지에서 복구했습니다.

## 실행

VS Code에서 이 폴더를 열고 터미널에서:

```powershell
npm install
npm run dev
```

터미널에 표시되는 http://127.0.0.1:5173/ 주소로 접속하세요. Live Server를 사용하지 않습니다. 이미 설치했다면 npm run dev만 실행하세요. 종료는 Ctrl+C입니다.

## 수정 위치

- src/pages/Home.jsx: 첫 화면
- src/components/Header.jsx: 상단 메뉴
- src/pages/Movies.jsx: 현재 상영 영화
- src/pages/TopMovies.jsx: 인기 영화
- src/pages/Upcoming.jsx: 개봉 예정 영화
- src/pages/MovieDetail.jsx: 상세 화면
- src/App.jsx: 페이지 경로
- src/index.css, src/home.css: 스타일
- src/nowPlayingMovies.js, src/topRatedMovies.js, src/upcomingMovies.js: 목록별 영화 데이터

## 빌드

```powershell
npm run build
npm run preview
```

결과는 dist 폴더에 생성됩니다. 상세 주소는 #/movie/영화ID 형식을 사용합니다. 주소를 복사해 새 탭에서 열거나 새로고침해도 앱에 포함된 영화 데이터를 읽습니다. dist의 파일을 같은 폴더 구조로 정적 서버에 올릴 수 있습니다.

## 복원 범위

소스맵에 포함되지 않은 원본 package.json, lockfile, 테스트, 개발 설정과 Git 기록은 복구할 수 없어 실행 설정을 재작성했습니다. 데이터는 원본에 포함된 고정 영화 목록이며, 포스터는 외부 TMDB 주소를 사용하므로 인터넷 연결이 필요합니다. /index.html 접근은 홈으로 이동하도록 추가했습니다.

## 이 노트북에서 바로 실행

의존성 설치가 완료된 상태에서는 start-local.cmd를 더블클릭하면 됩니다. 실행 창을 열어 둔 채 http://127.0.0.1:5173/ 에 접속하세요. 이 파일은 현재 PC의 Codex 번들 Node를 사용합니다. 다른 PC에서는 Node.js/npm 설치 후 위의 npm 명령을 사용하세요. 설치 재현용 pnpm-lock.yaml도 포함됩니다.
