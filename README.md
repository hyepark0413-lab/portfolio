# 박혜은 | 웹 퍼블리싱 · 프론트엔드 포트폴리오

[포트폴리오 보기](https://hyxxun0413.dothome.co.kr/profile_page/profile.html) · [프로필 페이지 코드](profile_page/)

## 웹 프로젝트

| 프로젝트 | 구현한 내용 | 바로가기 |
| --- | --- | --- |
| **GODIVA** | 모바일부터 PC까지 반응형으로 구성했습니다. 상품명 검색, 목록·상세 이동, 장바구니 수량 변경을 구현했습니다. | [데모](https://hyxxun0413.dothome.co.kr/responsive_phe_origin/Renter_phe.html) · [코드](responsive_phe_origin/) · [기획서](profile_page/pdf/responsive.pdf) |
| **BOE** | React로 가구 갤러리를 구성하고, 포인터로 드래그해 다음 이미지를 볼 수 있도록 만들었습니다. | [데모](https://hyxxun0413.dothome.co.kr/boe_react_cdn/index.html) · [코드](boe_react_cdn/) |
| **SMART HOME WALLPAD** | 월패드의 기기·에너지·보안 화면을 구성하고, 홈에서 퀵 모드를 전환할 수 있도록 만들었습니다. | [데모](https://hyxxun0413.dothome.co.kr/wallpad_react/home.html) · [코드](wallpad/) · [기획서](profile_page/pdf/wallpad.pdf) |
| **SEOUL VINYL** · 팀 프로젝트 | 음반 탐색과 매거진 화면을 담당했습니다. | [데모](https://hyxxun0413.dothome.co.kr/teamproject/main.html) · [코드](teamproject/) · [기획서](profile_page/pdf/teamproject.pdf) |

## 모바일 프로젝트

| 프로젝트 | 구현한 내용 | 바로가기 |
| --- | --- | --- |
| **WORLD OF HYATT** | 호텔 검색에서 객실 선택까지 이어지는 모바일 화면을 구성했습니다. PC에서는 기기 프레임 안에서 같은 화면을 체험할 수 있습니다. | [PC 데모](https://hyxxun0413.dothome.co.kr/m_dev_phe1/mdev_phe.html) · [프레임 코드](m_dev_phe1/) · [모바일 코드](mobile_update/) · [기획서](profile_page/pdf/mobile.pdf) |
| **TODO CRUD** | 할 일을 추가·수정·완료·삭제할 수 있고, 새로고침 후에도 목록이 유지됩니다. | [데모](https://hyepark0413-lab.github.io/todocrud_test/) · [코드](todocrud/) |
| **MOVIE CHART** | 상영작·인기작·개봉 예정작을 나눠 보여주고, 각 영화의 상세 화면으로 연결했습니다. | [데모](https://hyxxun0413.dothome.co.kr/movieapp/) · [코드](movieapp/) |

## 로컬에서 열기

- 저장소를 받은 뒤 로컬 웹 서버의 루트로 열고 [프로필 페이지](profile_page/profile.html)에서 프로젝트로 이동할 수 있습니다.
- TODO CRUD와 MOVIE CHART의 개발 서버 실행 방법은 각 폴더의 [TODO CRUD 안내](todocrud/README.md)와 [MOVIE CHART 안내](movieapp/README.md)에 있습니다.
- HYATT와 SEOUL VINYL의 회원 기능을 로컬에서 실행하려면 PHP·MySQL과 DB 설정이 필요합니다. 각 프로젝트의 `php/` 폴더에 스키마가 있습니다. DB 접속값은 `HYATT_DB_*`, `SEOUL_VINYL_DB_*` 환경변수로 설정합니다. 각 접두어 뒤에 `HOST`, `USER`, `PASSWORD`, `NAME`을 붙입니다.
