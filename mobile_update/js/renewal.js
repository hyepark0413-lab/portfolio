// 마우스·터치로 누른 뒤에는 Tab 키로 이동할 때 포커스 테두리를 다시 표시
document.addEventListener('pointerdown', () => document.documentElement.classList.add('pointer-focus'), true);
document.addEventListener('keydown', event => {
  if (event.key === 'Tab') document.documentElement.classList.remove('pointer-focus');
}, true);

// 아래로 스크롤했을 때만 표시하는 상단 이동 버튼
const pageTopButton = document.createElement('button');
pageTopButton.type = 'button';
pageTopButton.className = 'page-top-button';
pageTopButton.hidden = true;
pageTopButton.setAttribute('aria-label', '맨 위로');
const pageTopIcon = document.createElement('img');
pageTopIcon.src = 'img/ui-up.svg';
pageTopIcon.alt = '';
const pageTopLabel = document.createElement('span');
pageTopLabel.textContent = 'TOP';
pageTopButton.append(pageTopIcon, pageTopLabel);
document.body.append(pageTopButton);

let previousScrollY = window.scrollY;
function updatePageTopButton() {
  const scrollY = window.scrollY;
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollY <= 0 || scrollY < Math.min(100, scrollRange / 2)) {
    pageTopButton.hidden = true;
  } else if (scrollY !== previousScrollY) {
    pageTopButton.hidden = scrollY < previousScrollY;
  }
  previousScrollY = scrollY;
}
window.addEventListener('scroll', updatePageTopButton, {passive:true});
window.addEventListener('resize', updatePageTopButton);
window.addEventListener('pageshow', updatePageTopButton);
pageTopButton.addEventListener('click', () => {
  pageTopButton.hidden = true;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top:0, behavior:reducedMotion ? 'instant' : 'smooth'});
});
updatePageTopButton();

// 메인과 서브페이지 공통 푸터
const siteFooter = document.querySelector('.site-footer');
if (siteFooter) {
  siteFooter.innerHTML = `
<section class="footer-menu">
        <ul>
          <li>기업 사이트</li>
          <li>소개</li>
          <li>인재채용<a href="https://careers.hyatt.com/"><img src="img/footer-link.svg" alt="icon_link"></a></li>
          <li>투자자 홍보<a href="https://investors.hyatt.com/"><img src="img/footer-link.svg" alt="icon_link"></a></li>
          <li>하얏트 개발<a href="https://www.hyatt.com/development/"><img src="img/footer-link.svg" alt="icon_link"></a></li>
          <li>기업 책임</li>
          <li>뉴스룸<a href="https://newsroom.hyatt.com/"><img src="img/footer-link.svg" alt="icon_link"></a></li>
        </ul>
        <ul>
          <li>추가 검색</li>
          <li>여행사</li>
          <li>기업여행</li>
          <li>레지던스</li>
          <li>상품권<a href="https://www.hyatt.com/giftcards"><img src="img/footer-link.svg" alt="icon_link"></a></li>
        </ul>
      </section>

    <section class="footer-download">
      <span>모바일 앱 다운로드</span>
        <ul>
          <li>
             <a href="https://play.google.com/store/apps/details?id=com.Hyatt.hyt">
                <img src="img/icon_playstore.png" alt="icon_playstore">
                <span>Google play</span>
             </a>
          </li>
          <li>
            <a href="https://apps.apple.com/us/app/world-of-hyatt-book-hotels/id476639005">
               <img src="img/icon_appstore.png" alt="icon_appstore">
               <span>App store</span>
            </a>
          </li>
        </ul>
      </section>
        
      <div class="footer-social">
        <span>하얏트 소식</span>
          <ul>
            <li><a href="https://www.instagram.com/hyatt" target="_blank" rel="noopener noreferrer"><img src="img/icon_insta_color@8x.png" alt="Instagram"></a></li>
            <li><a href="https://pf.kakao.com/_qDPhb" target="_blank" rel="noopener noreferrer"><img src="img/icon_kakao@8x.png" alt="카카오톡"></a></li>
            <li><a href="https://www.linkedin.com/company/hyatt" target="_blank" rel="noopener noreferrer"><img src="img/icon_linkedin@8x.png" alt="LinkedIn"></a></li>
            <li><a href="https://www.facebook.com/hyatt" target="_blank" rel="noopener noreferrer"><img src="img/icon_facebook@8x.png" alt="Facebook"></a></li>
            <li><a href="https://x.com/Hyatt" target="_blank" rel="noopener noreferrer"><img src="img/icon_x@8x.png" alt="X"></a></li>
            <li><a href="https://www.youtube.com/user/hyatt" target="_blank" rel="noopener noreferrer"><img src="img/icon_youtube@8x.png" alt="YouTube"></a></li>
          </ul>
        </div>


        <section class="footer-legal">
          <ul class="footer-policies">
            <li><a href="https://world.hyatt.com/content/gp/ko/privacy.html" target="_blank" rel="noopener noreferrer">개인정보 보호정책</a></li>
            <li><a href="https://www.hyatt.com/help/ko-KR/terms/hyatt" target="_blank" rel="noopener noreferrer">이용 약관</a></li>
            <li><a href="#">쿠키센터</a></li>
            <li><a href="https://about.hyatt.com/ko/security-safety.html" target="_blank" rel="noopener noreferrer">보안 및 안전</a></li>
          </ul>
          <ul>
            <li>본인의 개인정보를 판매 또는 공유하지 마십시오</li>
            <li>&copy; 2026 Hyatt Corporation</li>
          </ul>
        </section>
  `;
}

// 회원가입과 마이페이지 헤더는 스크롤 방향에 맞춰 표시
const scrollHeader = document.querySelector('.member-page .renew-header,.account-home .renew-header');
if (scrollHeader) {
  let previousScroll = Math.max(0, window.scrollY);
  window.addEventListener('scroll', () => {
    const currentScroll = Math.max(0, window.scrollY);
    if (currentScroll === 0) {
      scrollHeader.classList.remove('is-scroll-hidden');
    } else {
      if (Math.abs(currentScroll - previousScroll) < 4) return;
      scrollHeader.classList.toggle('is-scroll-hidden', currentScroll > previousScroll);
    }
    previousScroll = currentScroll;
  }, {passive:true});
}

const wellnessPrograms = {
  "well_c1": {
    "name": "Balinese Cuisine and Market Tour",
    "image": "well-find-c1.webp",
    "place": "발리 · 인도네시아",
    "description": "클룽쿵 시장에서 지역 식재료를 살펴보고, 전통 절구를 사용해 발리 요리를 만들어보세요."
  },
  "well_c2": {
    "name": "Goa Lawah and Seasalt Journey",
    "image": "well-find-c2.webp",
    "place": "발리 · 인도네시아",
    "description": "고아 라와 주변과 해안 지역을 둘러보고 발리의 전통 소금 문화를 살펴보는 일정입니다."
  },
  "well_c3": {
    "name": "Brunch at El Jardín de Diana",
    "image": "well-find-c3.webp",
    "place": "마드리드 · 스페인",
    "description": "엘 하르딘 데 디아나에서 도심의 분위기를 느끼며 여유로운 브런치를 즐겨보세요."
  },
  "well_f1": {
    "name": "Catch and Cook a Seafood Adventure",
    "image": "well-find-f1.webp",
    "place": "발리 · 인도네시아",
    "description": "식재료를 직접 만나고 해산물 요리 과정을 살펴보는 프로그램입니다."
  },
  "well_f2": {
    "name": "A Gentle Trail",
    "image": "well-find-f2.webp",
    "place": "우붓, 발리 · 인도네시아",
    "description": "부담 없는 걸음으로 주변의 풍경을 가까이에서 만나는 산책 일정입니다."
  },
  "well_f3": {
    "name": "A Unesco Experience",
    "image": "well-find-f3.webp",
    "place": "우붓, 발리 · 인도네시아",
    "description": "여행지의 역사와 문화유산을 중심으로 살펴보는 일정입니다."
  },
  "well_a1": {
    "name": "Evening Yoga",
    "image": "well-find-a1.webp",
    "place": "샌타로자, 캘리포니아 · 미국",
    "description": "하루를 마무리하며 호흡과 가벼운 움직임으로 몸의 긴장을 풀어보세요."
  },
  "well_a2": {
    "name": "Rent A Peloton in Your Room",
    "image": "well-find-a2.webp",
    "place": "애틀랜타, 조지아 · 미국",
    "description": "이동 시간을 줄이고 객실에서 편한 시간에 실내 사이클을 이용할 수 있는 프로그램입니다."
  },
  "well_a3": {
    "name": "Private Yoga, Taichi or Meditation",
    "image": "well-find-a3.webp",
    "place": "발리 · 인도네시아",
    "description": "요가, 태극권, 명상 중 원하는 활동을 골라 자신의 속도에 맞춰 경험해보세요."
  },
  "spa1": {
    "name": "그랜드 하얏트 쿠알라룸푸르 스파",
    "image": "spa-official-1.jpg",
    "place": "쿠알라룸푸르 · 말레이시아",
    "description": "도심 일정 사이에 휴식을 더할 수 있는 그랜드 하얏트의 스파입니다."
  },
  "spa2": {
    "name": "THE BARAI 스파",
    "image": "spa-official-2.jpg",
    "place": "후아힌 · 태국",
    "description": "해안 리조트에서 머무는 동안 여유롭게 쉬어갈 수 있는 스파입니다."
  },
  "spa3": {
    "name": "파크 하얏트 오클랜드 스파",
    "image": "spa-official-3.jpg",
    "place": "오클랜드 · 뉴질랜드",
    "description": "워터프런트의 호텔에서 여행 일정을 잠시 멈추고 몸을 돌볼 수 있습니다."
  },
  "spa4": {
    "name": "알릴라 나파 밸리 스파",
    "image": "spa-official-4.jpg",
    "place": "세인트헬레나 · 미국",
    "description": "나파 밸리 일정에 맞춰 스파 시간을 계획할 수 있습니다."
  },
  "spa5": {
    "name": "알릴라 벤타나 빅 서 스파",
    "image": "spa-official-5.jpg",
    "place": "빅 서 · 미국",
    "description": "빅 서의 자연 속에서 머무는 동안 차분히 휴식할 시간을 골라보세요."
  }
};
// 공통 메뉴, 호텔 검색, 예약 화면
const searchParams = new URLSearchParams(location.search);
const hotels = [
  {
    "id": "park-seoul",
    "address": ["강남구 테헤란로 606","서울, 대한민국, 06174"],
    "name": "파크 하얏트 서울",
    "en": "Park Hyatt Seoul",
    "city": "서울",
    "country": "대한민국",
    "brand": "파크 하얏트",
    "area": "서울 · 삼성역",
    "image": "park_seoul-property.webp",
    "purposes": [
      "출장",
      "럭셔리"
    ],
    "reason": "삼성역과 코엑스가 가까워 도심 일정 사이에 머물기 좋습니다.",
    "official": "https://www.hyatt.com/park-hyatt/en-US/selph-park-hyatt-seoul"
  },
  {
    "id": "andaz-seoul",
    "address": ["강남구 논현로 854","서울, 대한민국, 06022"],
    "name": "안다즈 서울 강남",
    "en": "Andaz Seoul Gangnam",
    "city": "서울",
    "country": "대한민국",
    "brand": "안다즈",
    "area": "서울 · 압구정",
    "image": "andaz_seoul-property.webp",
    "purposes": [
      "도심여행",
      "럭셔리"
    ],
    "reason": "압구정과 도산공원을 걸으며 서울의 일상과 문화에 가까이 다가갈 수 있습니다.",
    "official": "https://www.hyatt.com/andaz/en-US/selaz-andaz-seoul-gangnam"
  },
  {
    "id": "grand-seoul",
    "address": ["용산구 한남동 소월로 322","서울, 04347, 대한민국"],
    "name": "그랜드 하얏트 서울",
    "en": "Grand Hyatt Seoul",
    "city": "서울",
    "country": "대한민국",
    "brand": "그랜드 하얏트",
    "area": "서울 · 남산",
    "image": "grand_seoul-property.webp",
    "purposes": [
      "가족여행",
      "도심여행"
    ],
    "reason": "남산 산책과 호텔에서의 휴식을 한 일정에 담기 좋습니다.",
    "official": "https://www.hyatt.com/grand-hyatt/en-US/selrs-grand-hyatt-seoul"
  },
  {
    "id": "andaz-tokyo",
    "address": ["미나토구 도라노몬 1-23-4, 도라노몬 힐스 모리 타워","도쿄, 일본, 105-0001"],
    "name": "안다즈 도쿄",
    "en": "Andaz Tokyo Toranomon Hills",
    "city": "도쿄",
    "country": "일본",
    "brand": "안다즈",
    "area": "도쿄 · 도라노몬",
    "image": "andaz_tokyo-property.webp",
    "purposes": [
      "출장",
      "도심여행"
    ],
    "reason": "도라노몬의 업무 지구에 머물며 도시 일정을 이어가기 좋은 위치입니다.",
    "official": "https://www.hyatt.com/andaz/en-US/tyoaz-andaz-tokyo-toranomon-hills"
  },
  {
    "id": "park-tokyo",
    "address": ["신주쿠구 니시신주쿠 3-7-1-2","도쿄, 일본, 163-1055"],
    "name": "파크 하얏트 도쿄",
    "en": "Park Hyatt Tokyo",
    "city": "도쿄",
    "country": "일본",
    "brand": "파크 하얏트",
    "area": "도쿄 · 신주쿠",
    "image": "park-tokyo.webp",
    "purposes": [
      "럭셔리"
    ],
    "reason": "신주쿠에서 도시 전망과 함께 머무는 시간을 가져보세요.",
    "official": "https://www.hyatt.com/park-hyatt/en-US/tyoph-park-hyatt-tokyo"
  },
  {
    "id": "place-kyoto",
    "address": ["나카교구 쇼쇼이초 240","교토, 일본, 604-0862"],
    "name": "하얏트 플레이스 교토",
    "en": "Hyatt Place Kyoto",
    "city": "교토",
    "country": "일본",
    "brand": "하얏트 플레이스",
    "area": "교토 · 마루타마치",
    "image": "place-kyoto.webp",
    "purposes": [
      "도심여행",
      "출장"
    ],
    "reason": "마루타마치역과 연결되어 교토 중심부를 둘러보기 편합니다.",
    "official": "https://www.hyatt.com/hyatt-place/en-US/kyozk-hyatt-place-kyoto"
  },
  {
    "id": "house-shibuya",
    "address": ["시부야구 사쿠라가오카초 3-3","도쿄, 일본, 150-0031"],
    "name": "하얏트 하우스 도쿄 시부야",
    "en": "Hyatt House Tokyo Shibuya",
    "city": "도쿄",
    "country": "일본",
    "brand": "하얏트 하우스",
    "area": "도쿄 · 시부야",
    "image": "house-shibuya.webp",
    "purposes": [
      "가족여행",
      "도심여행"
    ],
    "reason": "시부야에서 여러 날 머물며 주변을 둘러볼 때 비교하기 좋은 호텔입니다.",
    "official": "https://www.hyatt.com/hyatt-house/en-US/tyoxs-hyatt-house-tokyo-shibuya/gallery"
  },
  {
    "id": "ziva-cancun",
    "address": ["Blvd. Kukulcan, Manzana 51, Lote 7","칸쿤, 멕시코, 77500"],
    "name": "하얏트 지바 칸쿤",
    "en": "Hyatt Ziva Cancun",
    "city": "칸쿤",
    "country": "멕시코",
    "brand": "하얏트 지바",
    "area": "칸쿤 · 멕시코",
    "image": "ziva-cancun.webp",
    "purposes": [
      "가족여행"
    ],
    "reason": "해변 가까이에서 가족이 함께 머무는 리조트입니다.",
    "official": "https://www.hyatt.com/ziva/en-US/canif-hyatt-ziva-cancun"
  },
  {
    "id": "zilara-cap",
    "address": ["Blvd. Zona Hotelera, Playa Juanillo","캡 카나, 도미니카 공화국, 23302"],
    "name": "하얏트 질라라 캡 카나",
    "en": "Hyatt Zilara Cap Cana",
    "city": "푼타카나",
    "country": "도미니카 공화국",
    "brand": "하얏트 질라라",
    "area": "캡 카나 · 도미니카 공화국",
    "image": "zilara-cap.webp",
    "purposes": [
      "럭셔리"
    ],
    "reason": "캡 카나 해변에 자리한 올인클루시브 리조트입니다.",
    "official": "https://www.hyatt.com/zilara/en-US/pujia-hyatt-zilara-cap-cana/gallery"
  },
  {
    "id": "regency-waikiki",
    "address": ["2424 Kalakaua Avenue","호놀룰루, 하와이, 미국, 96815-3289"],
    "name": "하얏트 리젠시 와이키키",
    "en": "Hyatt Regency Waikiki Beach Resort and Spa",
    "city": "호놀룰루",
    "country": "미국",
    "brand": "하얏트 리젠시",
    "area": "호놀룰루 · 와이키키",
    "image": "regency-waikiki.webp",
    "purposes": [
      "가족여행"
    ],
    "reason": "해변과 와이키키 중심 일정을 함께 계획하기 좋은 위치입니다.",
    "official": "https://www.hyatt.com/hyatt-regency/en-US/hnlrw-hyatt-regency-waikiki-beach-resort-and-spa"
  }
];
// 기존 브라우저 저장 기록에 남아 있는 객실 ID
const legacyRooms = [
  {id:'king',name:'디럭스 킹',capacity:2},
  {id:'twin',name:'디럭스 트윈',capacity:2},
  {id:'suite',name:'스위트',capacity:4}
];
function findRoom(hotelId,roomId) {
  const rooms=typeof hotelRoomCatalog==='undefined'?[]:hotelRoomCatalog[hotelId]?.rooms || [];
  return rooms.find(room=>room.id===roomId) || legacyRooms.find(room=>room.id===roomId);
}
function fitsParty(room,guests) {
  return !room.capacity || Number(guests)<=room.capacity;
}
const chosenHotel = hotels.find(hotel=>hotel.id===searchParams.get('hotel')) || hotels[0];
const detailFile='mobile_hotel_detail.html';
const roomFile='mobile_hotel_rooms.html';
const historyFile='mobile_mypage_reservations.html';
const completeFile='mobile_reservation_complete.html';
function pageLink(file, fields) {
  const query = new URLSearchParams(Object.entries(fields || {}).filter(([,value])=>value));
  return file + (query.size ? '?' + query : '');
}
function today() {
  // 서버에서 예약 가능 날짜를 판단하는 기준과 맞추기
  const parts=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const date=Object.fromEntries(parts.map(({type,value})=>[type,value]));
  return [date.year,date.month,date.day].join('-');
}
function followingDay(value) {
  const day=new Date(value+'T12:00:00Z');
  if (!Number.isFinite(day.valueOf())) return '';
  day.setUTCDate(day.getUTCDate()+1);
  return day.toISOString().slice(0,10);
}
function dateIsValid(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
  const day = new Date(value+'T12:00:00Z');
  return Number.isFinite(day.valueOf()) && day.toISOString().slice(0,10)===value;
}
const menu=document.querySelector('#renew-menu');
// 메인과 서브페이지 공통 햄버거 메뉴
if (menu) {
  menu.innerHTML = `
<div class="menu-heading"><strong lang="en">WORLD OF HYATT</strong><form method="dialog"><button aria-label="메뉴 닫기"><img src="img/ui-close.svg" alt=""></button></form></div>
  <p class="menu-group-label">바로가기</p><div class="menu-actions" aria-label="빠른 메뉴"><a href="mobile_hotel_search.html">호텔 찾기</a><a href="mobile_mypage_reservations.html">예약 내역</a></div>
  <p class="menu-group-label category-label">둘러보기</p><details name="hyatt-menu"><summary>호텔 · 리조트<img src="img/menu-plus.svg" class="menu-plus" alt=""><img src="img/menu-minus.svg" class="menu-minus" alt=""></summary><a href="mobile_luxury.html">Luxury</a><a href="mobile_lifestyle.html">Lifestyle</a><a href="mobile_inclusive.html">Inclusive</a><a href="mobile_classic.html">Classic</a><a href="mobile_essential.html">Essential</a></details>
  <details name="hyatt-menu"><summary>웰빙 체험<img src="img/menu-plus.svg" class="menu-plus" alt=""><img src="img/menu-minus.svg" class="menu-minus" alt=""></summary><a href="mobile_wellbeing.html">발견 · 컬렉티브</a><a href="mobile_spa_search.html">스파 · 휴식</a></details>
  <details name="hyatt-menu"><summary>다이닝 · 이벤트<img src="img/menu-plus.svg" class="menu-plus" alt=""><img src="img/menu-minus.svg" class="menu-minus" alt=""></summary><a href="mobile_dining.html">다이닝</a><a href="mobile_offers.html">프로모션</a><a href="mobile_meetings.html">미팅 · 컨벤션</a><a href="mobile_weddings.html">웨딩 · 축하행사</a></details>
  <details name="hyatt-menu"><summary>멤버십<img src="img/menu-plus.svg" class="menu-plus" alt=""><img src="img/menu-minus.svg" class="menu-minus" alt=""></summary><a href="mobile_mypage_membership.html">혜택 · 포인트</a><a href="mobile_mypage.html">마이페이지</a><a href="mobile_login.html" data-guest-menu>로그인</a><a href="mobile_signup.html" data-guest-menu>회원가입</a></details>
  <a class="menu-help" href="mobile_support.html">고객센터</a>
  `;
}
// 메뉴를 열 때 세션을 확인하고 비회원용 링크 표시 여부 갱신
const guestMenuLinks=[...(menu?.querySelectorAll('[data-guest-menu]') || [])];
let siteSession;
let previewAccounts;
function getSiteSession(refresh=false) {
  if (refresh || !siteSession) {
    siteSession=(previewAccounts
      ? previewAccounts.then(({previewRequest})=>previewRequest('session'))
      : fetch('php/account.php?action=session',{cache:'no-store'})
      .then(response=>{
        const local=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
        if (local && !response.headers.get('content-type')?.includes('application/json')) {
          // PHP를 실행하지 않는 로컬 미리보기에서만 브라우저 저장소 사용
          previewAccounts ||= import('./account-preview.js');
          return previewAccounts.then(({previewRequest})=>previewRequest('session'));
        }
        if (!response.ok) throw new Error('로그인 상태를 확인할 수 없습니다.');
        return response.json().catch(()=>{throw new Error('서버 응답을 읽을 수 없습니다. 잠시 후 다시 시도해 주세요.');});
      }))
      .catch(error=>{
        siteSession=null;
        throw error;
      });
  }
  return siteSession;
}

function updateAccountLinks(refresh=false) {
  getSiteSession(refresh).then(({member})=>{
    for (const link of document.querySelectorAll('.renew-login')) {
      link.href=member?'mobile_mypage.html':'mobile_login.html';
      link.setAttribute('aria-label',member?'마이페이지':'로그인');
    }
    guestMenuLinks.forEach(link=>{link.style.display=member?'none':'';});
  }).catch(()=>{
    guestMenuLinks.forEach(link=>{link.style.display='';});
  });
}
if (menu) updateAccountLinks();
// 뒤로 가기로 회원 정보 화면이 복원되면 세션부터 다시 확인
const memberScreen=document.querySelector('#account-greeting,#profile-form,#booking-list,#reserve-form,#confirmation');
window.addEventListener('pagehide',event=>{
  if (event.persisted && memberScreen) document.querySelector('main').style.visibility='hidden';
});
window.addEventListener('pageshow',event=>{
  if (!event.persisted) return;
  if (memberScreen) location.reload();
  else if (menu) updateAccountLinks(true);
});
const openMenuButtons=[...document.querySelectorAll('[aria-controls="renew-menu"]')];
openMenuButtons.forEach(button=>button.addEventListener('click',()=>{
  if (!menu.open) {
    updateAccountLinks(true);
    menu.showModal();
  }
  openMenuButtons.forEach(control=>control.setAttribute('aria-expanded','true'));
}));
menu?.addEventListener('close',()=>openMenuButtons.forEach(button=>button.setAttribute('aria-expanded','false')));
menu?.querySelectorAll('a[href]').forEach(link=>{
  const destination=new URL(link.href);
  if(destination.pathname===location.pathname && destination.hash===location.hash)
    link.setAttribute('aria-current','page');
});

const purposeSection=document.querySelector('.purpose-section');
purposeSection?.addEventListener('click',event=>{
  const button=event.target.closest('[data-pick]');
  if (!button) return;
  const hotel=hotels.find(item=>item.id===button.dataset.pick);
  purposeSection.querySelectorAll('[data-pick]').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===button)));
  const card=purposeSection.querySelector('.purpose-hotel');
  card.querySelector('img').src='img/'+hotel.image;
  card.querySelector('img').alt=hotel.name;
  card.querySelector('h3').textContent=hotel.name;
  card.querySelector('.renew-eyebrow').textContent=hotel.area;
  card.querySelector('.purpose-reason').textContent=hotel.reason;
  card.querySelector('a').href=pageLink(detailFile,{hotel:hotel.id});
});
const spaDirectory = [["spa1","Essa Spa · 그랜드 하얏트 쿠알라룸푸르","쿠알라룸푸르","말레이시아","그랜드 하얏트","https://www.hyatt.com/en-US/spas/Essa-Spa/home.html"],["spa2","THE BARAI 스파","후아힌","태국","언바운드 컬렉션","https://www.hyatt.com/unbound-collection/en-US/hhqub-the-barai-hua-hin/spa"],["spa3","The Spa · 파크 하얏트 오클랜드","오클랜드","뉴질랜드","파크 하얏트","https://www.hyatt.com/park-hyatt/en-US/aklph-park-hyatt-auckland/the-spa"],["spa4","Spa Alila · 알릴라 나파 밸리","세인트헬레나","미국","알릴라","https://www.hyatt.com/alila-hotels-and-resorts/en-US/apcal-alila-napa-valley/spa-alila"],["spa5","Spa Alila · 알릴라 벤타나 빅 서","빅 서","미국","알릴라","https://www.hyatt.com/alila-hotels-and-resorts/en-US/sjcal-ventana-big-sur/spa"]].map(([id,name,city,country,brand,official])=>({
  id,name,city,country,brand,image:wellnessPrograms[id].image,official,area:country+' · '+city
}));

// 스와이프 목록은 화살표를 누르면 카드 한 칸 이동
for (const strip of document.querySelectorAll('.swipe-strip')) {
  const region=strip.closest('.well-slide,.popular-destinations');
  const buttons=[...region.querySelectorAll('[data-scroll-step]')];
  function updateArrows() {
    buttons.forEach(button=>{
      const atStart=strip.scrollLeft<=2;
      const atEnd=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2;
      button.disabled=Number(button.dataset.scrollStep)<0?atStart:atEnd;
    });
  }
  buttons.forEach(button=>button.addEventListener('click',()=>{
    const distance=strip.firstElementChild?.getBoundingClientRect().width || strip.clientWidth;
    const gap=parseFloat(getComputedStyle(strip).columnGap) || 0;
    strip.scrollBy({left:(distance+gap)*Number(button.dataset.scrollStep),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }));
  strip.addEventListener('scroll',updateArrows,{passive:true});
  new ResizeObserver(updateArrows).observe(strip);
  new MutationObserver(updateArrows).observe(strip,{childList:true});
  updateArrows();
}

// 가로 카드 목록은 링크 클릭과 마우스 드래그를 구분
for (const strip of document.querySelectorAll('.hotel-search-page #destination-strip,.wellbeing-editorial .swipe-strip,.brand-directory-strip')) {
  strip.classList.add('mouse-swipe');
  let drag=null;
  strip.addEventListener('dragstart',event=>event.preventDefault());
  strip.addEventListener('pointerdown',event=>{
    if (event.pointerType!=='mouse' || event.button!==0) return;
    drag={id:event.pointerId,x:event.clientX,left:strip.scrollLeft};
  });
  strip.addEventListener('pointermove',event=>{
    if (drag?.id!==event.pointerId || !(event.buttons&1)) return;
    const delta=drag.x-event.clientX;
    if (!strip.hasPointerCapture(event.pointerId)) {
      if (Math.abs(delta)<8) return;
      strip.setPointerCapture(event.pointerId);
      strip.classList.add('is-dragging');
    }
    strip.scrollLeft=drag.left+delta;
  });
  function stopFeaturedDrag(event) {
    if (drag?.id!==event.pointerId) return;
    drag=null;
    strip.classList.remove('is-dragging');
  }
  strip.addEventListener('pointerup',stopFeaturedDrag);
  strip.addEventListener('pointercancel',stopFeaturedDrag);
  strip.addEventListener('lostpointercapture',stopFeaturedDrag);
}

for (const strip of document.querySelectorAll('.brand-directory-strip')) {
  const bar=strip.nextElementSibling;
  const thumb=bar.firstElementChild;
  function updateBrandScroll() {
    const maxScroll=strip.scrollWidth-strip.clientWidth;
    bar.hidden=maxScroll<=0;
    if(bar.hidden) return;
    thumb.style.width=(100*strip.clientWidth/strip.scrollWidth)+'%';
    const offset=Math.min(maxScroll,Math.max(0,strip.scrollLeft));
    thumb.style.transform='translateX('+(100*offset/strip.clientWidth)+'%)';
  }
  strip.addEventListener('scroll',updateBrandScroll,{passive:true});
  new ResizeObserver(updateBrandScroll).observe(strip);
  updateBrandScroll();
}

const hotelFilter = document.querySelector('#hotel-filter');
if(hotelFilter) {
  const isSpa=hotelFilter.dataset.directory==='spa';
  const directory=isSpa?spaDirectory:hotels;
  const noun=isSpa?'스파':'호텔';
  const fields=hotelFilter.elements;
  const keys=['country','city','brand','purpose'].filter(key=>fields[key]);
  const result=document.querySelector('#directory-results');
  const list=document.querySelector('#hotel-results');
  const strip=document.querySelector('#destination-strip');
  const template=document.querySelector('#hotel-row');
  const staySummary=document.querySelector('#directory-stay');
  // 숙박 검색의 날짜와 인원을 객실 선택까지 전달
  const requestedStay=Object.fromEntries(['arrival','departure','guests'].map(key=>[key,searchParams.get(key) || '']));
  let hasStay=!isSpa && validStay(requestedStay);
  const normalize=value=>value.toLowerCase().replace(/\s+/g,'');
  const names={country:'국가',city:'도시',brand:'브랜드',purpose:'목적'};
  function linkTo(item) {
    return isSpa?pageLink('mobile_wellbeing_experience.html',{program:item.id}):pageLink(detailFile,{hotel:item.id});
  }
  function regionMatches(item) {
    return fields.region.value!=='apac' || ['대한민국','일본'].includes(item.country);
  }
  function fieldMatches(item,key,value) {
    return !value || (key==='purpose'?item.purposes.includes(value):item[key]===value);
  }
  function refreshOptions() {
    for(const key of keys) {
      const selected=fields[key].value;
      const compatible=directory.filter(item=>regionMatches(item) &&
        keys.every(other=>other===key || fieldMatches(item,other,fields[other].value)));
      const options=[...new Set(compatible.flatMap(item=>key==='purpose'?item.purposes:[item[key]]))]
        .sort((a,b)=>a.localeCompare(b,'ko'));
      fields[key].replaceChildren(new Option('모든 '+names[key],''),...options.map(label=>new Option(label,label)));
      if(options.includes(selected)) fields[key].value=selected;
    }
  }
  function applySearch() {
    const query=normalize(fields.q.value.trim());
    const filtered=directory.filter(item=>regionMatches(item) &&
      keys.every(key=>fieldMatches(item,key,fields[key].value)) &&
      (!query || normalize([item.name,item.en,item.city,item.country,item.brand,isSpa?'스파 spa':''].join(' ')).includes(query)));
    result.hidden=false;
    if (staySummary) {
      staySummary.hidden=!hasStay;
      staySummary.textContent=hasStay
        ? '체크인 '+requestedStay.arrival+' · 체크아웃 '+requestedStay.departure+' · '+requestedStay.guests+'명'
        : '';
    }
    document.querySelector('#result-count').textContent=filtered.length?noun+' '+filtered.length+'곳':'조건에 맞는 '+(isSpa?'스파가':'호텔이')+' 없습니다.';
    list.replaceChildren();
    for(const item of filtered) {
      const row=template.content.firstElementChild.cloneNode(true);
      row.querySelector('img').src='img/'+item.image;
      row.querySelector('img').alt=item.name;
      const address=isSpa?[item.area,item.brand]:item.address;
      row.querySelectorAll('.hotel-card-address span').forEach((line,index)=>{
        line.textContent=address[index];
      });
      const title=row.querySelector('h2 span') || row.querySelector('h2');
      title.textContent=item.name;
      for (const detail of row.querySelectorAll('[data-hotel-detail]')) detail.href=linkTo(item);
      const link=row.querySelector('[data-result-action]') || row.querySelector('a');
      link.href=isSpa?linkTo(item):pageLink(roomFile,{
        hotel:item.id,...(hasStay?requestedStay:{})
      });
      if (!isSpa) row.querySelector('.hotel-card-photo').href=link.href;
      list.append(row);
    }
  }
  const featured=isSpa?directory:['park-seoul','andaz-tokyo','place-kyoto','ziva-cancun','grand-seoul','regency-waikiki'].map(id=>directory.find(item=>item.id===id)).filter(Boolean);
  for(const item of featured) {
    const node=document.createElement('li'), link=document.createElement('a');
    const photo=document.createElement('img'), city=document.createElement('strong'), name=document.createElement('span');
    link.href=isSpa?linkTo(item):pageLink(roomFile,{hotel:item.id});
    photo.src='img/'+item.image; photo.alt=''; photo.loading='lazy';
    city.textContent=item.city; name.textContent=item.name;
    link.append(photo,city,name); node.append(link); strip.append(node);
  }
  fields.q.value=searchParams.get('q') || '';
  fields.region.value=searchParams.get('region')==='apac'?'apac':'';
  refreshOptions();
  for(const key of keys) {
    const value=searchParams.get(key);
    if(value && [...fields[key].options].some(option=>option.value===value)) fields[key].value=value;
    refreshOptions();
    fields[key].addEventListener('change',refreshOptions);
  }
  hotelFilter.addEventListener('submit',event=>{event.preventDefault();applySearch();});
  hotelFilter.addEventListener('reset',event=>{
    event.preventDefault();
    for(const key of ['q','region',...keys]) fields[key].value='';
    refreshOptions();
    hasStay=false;
    result.hidden=true;
    list.replaceChildren();
    document.querySelector('#result-count').textContent='';
  });
  if(hasStay || fields.q.value || fields.region.value || keys.some(key=>fields[key].value)) applySearch();
}

const hotelIntro=document.querySelector('#hotel-intro');
if (hotelIntro) {
  document.title=chosenHotel.name+' | World of Hyatt';
  document.querySelector('#detail-name').textContent=chosenHotel.name;
  document.querySelector('#detail-name-en').textContent=chosenHotel.en;
  document.querySelector('#detail-area').textContent=chosenHotel.area;
  document.querySelector('#detail-description').textContent=chosenHotel.reason;
  document.querySelector('#detail-street').textContent=chosenHotel.address[0];
  document.querySelector('#detail-locality').textContent=chosenHotel.address[1];
  const photo=document.querySelector('#detail-photo');
  photo.src='img/'+chosenHotel.image;
  photo.alt=chosenHotel.name;
  document.querySelector('#park-content').hidden=chosenHotel.id!=='park-seoul';
  document.querySelector('#detail-room').href=pageLink(roomFile,{hotel:chosenHotel.id});
}

function readLocal(key,fallback) {
  try {return JSON.parse(localStorage.getItem('hyatt-renewal.'+key)) ?? fallback;}
  catch {return fallback;}
}
function writeLocal(key,value) {
  localStorage.setItem('hyatt-renewal.'+key, JSON.stringify(value));
}
function activityOwner(member) {return member?.id ? 'member:'+member.id : 'guest';}
function bookings(owner) {return readLocal('bookings',[]).filter(item=>item.owner===owner);}
function saveBooking(record,owner) {
  const all=readLocal('bookings',[]);
  const current=record.id ? all.find(item=>item.id===record.id && item.owner===owner) : null;
  if (record.id && (!current || current.cancelled)) throw new Error('변경할 수 있는 예약이 없습니다.');
  const duplicate=all.some(item=>item.id!==record.id && item.owner===owner && !item.cancelled && item.kind===record.kind &&
    (record.kind==='stay' ? item.hotel===record.hotel && item.room===record.room && item.arrival===record.arrival && item.departure===record.departure && item.guests===record.guests : item.program===record.program && item.date===record.date && item.guests===record.guests));
  if (duplicate) throw new Error('같은 조건의 예약이 이미 있습니다.');
  const id=record.id || globalThis.crypto?.randomUUID?.() || String(Date.now());
  const saved={...current,...record,id,owner};
  writeLocal('bookings',current ? all.map(item=>item.id===id?saved:item) : [saved,...all]);
  return id;
}
// 입력 오류와 서버 오류에 공통으로 쓰는 안내 팝업
let noticeDialog;
let noticeReturnFocus;
function showNotice(notice,returnFocus=document.activeElement) {
  if (noticeDialog?.open) return;
  if (!noticeDialog) {
    noticeDialog=document.createElement('dialog');
    noticeDialog.className='site-notice';
    noticeDialog.setAttribute('aria-labelledby','site-notice-title');
    noticeDialog.setAttribute('aria-describedby','site-notice-message');
    noticeDialog.innerHTML=`<h2 id="site-notice-title">확인해 주세요</h2>
      <p id="site-notice-message"></p>
      <form method="dialog"><button type="submit" autofocus>확인</button></form>`;
    noticeDialog.addEventListener('close',()=>{
      if (noticeReturnFocus?.isConnected) noticeReturnFocus.focus();
    });
    document.body.append(noticeDialog);
  }
  noticeReturnFocus=returnFocus;
  noticeDialog.querySelector('#site-notice-message').textContent=(typeof notice==='string'?notice:notice?.message) || '요청을 처리할 수 없습니다.';
  noticeDialog.showModal();
}
function onForm(id, callback) {
  const form=document.querySelector(id);
  if (!form) return;
  // 필수값이나 입력 형식이 틀리면 브라우저 말풍선 대신 공통 팝업 표시
  form.addEventListener('invalid',event=>{
    event.preventDefault();
    showNotice(event.target.validationMessage,event.target);
  },true);
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    const submit=form.querySelector('button[type="submit"],button:not([type]),input[type="submit"]');
    if (submit?.disabled) return;
    if (submit) submit.disabled=true;
    let navigating=false;
    try {
      navigating=await callback(Object.fromEntries(new FormData(form)),form)===true;
    } catch (error) {
      showNotice(error instanceof DOMException?'브라우저에서 저장할 수 없습니다.':error,submit || form);
    } finally {
      if (submit && !navigating) submit.disabled=false;
    }
  });
  window.addEventListener('pageshow',event=>{
    if (!event.persisted) return;
    const submit=form.querySelector('button[type="submit"],button:not([type]),input[type="submit"]');
    if (submit) submit.disabled=false;
  });
}
const stay={
  hotel:chosenHotel.id, arrival:searchParams.get('arrival') || '', departure:searchParams.get('departure') || '',
  guests:searchParams.get('guests') || '2', edit:searchParams.get('edit') || ''
};
function validStay(value) {
  return dateIsValid(value.arrival) && dateIsValid(value.departure) && value.arrival>=today() && value.departure>value.arrival && ['1','2','3','4'].includes(value.guests);
}
// 그룹 이름은 지점별 공식 객실명에서 나타나는 유형을 기준으로 표시
const roomGroups=[
  ['bed','베드 타입별 게스트룸'],
  ['family','패밀리룸'],
  ['view','전망 객실'],
  ['floor','하이 플로어'],
  ['corner','코너룸'],
  ['premium','디럭스·프리미엄'],
  ['club','클럽'],
  ['swim','스윔업'],
  ['junior','주니어 스위트'],
  ['suite','스위트'],
  ['master','마스터 스위트'],
  ['signature','프레지덴셜·펜트하우스']
];
function roomGroupFor(room) {
  const name=room.name;
  if (/presidential|penthouse/i.test(name)) return 'signature';
  if (/master suite|master swim.up suite/i.test(name)) return 'master';
  if (/junior suite|jr\.? suite/i.test(name)) return 'junior';
  if (/suite/i.test(name)) return 'suite';
  if (/club/i.test(name)) return 'club';
  if (/swim.up/i.test(name)) return 'swim';
  if (/family/i.test(name)) return 'family';
  if (/deluxe|premium|premier/i.test(name)) return 'premium';
  if (/high floor/i.test(name)) return 'floor';
  if (/corner/i.test(name)) return 'corner';
  if (/view|oceanfront|ocean front/i.test(name)) return 'view';
  return room.tier==='suite'?'suite':'bed';
}
const stayForm=document.querySelector('#stay-form');
if (stayForm) {
  document.querySelector('#room-hotel').textContent=chosenHotel.name;
  const fields=stayForm.elements;
  Object.keys(stay).filter(key=>fields[key]).forEach(key=>fields[key].value=stay[key]);
  const edit=document.createElement('input');
  edit.type='hidden';edit.name='edit';edit.value=stay.edit;stayForm.append(edit);
  if (!fields.guests.value) fields.guests.value='2';
  fields.arrival.min=today();
  function setCheckout() {
    fields.departure.min=followingDay(fields.arrival.value || today());
    fields.departure.setCustomValidity(fields.departure.value && fields.arrival.value && fields.departure.value<=fields.arrival.value?'체크아웃은 체크인 이후여야 합니다.':'');
  }
  [fields.arrival,fields.departure].forEach(field=>field.addEventListener('input',setCheckout));
  setCheckout();
  const list=document.querySelector('#rooms');
  const note=document.querySelector('#room-note');
  const template=document.querySelector('#room-row');
  const catalog=hotelRoomCatalog[chosenHotel.id];
  const dated=validStay(stay);
  const eligible=catalog.rooms.filter(room=>!dated || fitsParty(room,stay.guests));
  const groupNav=document.querySelector('#room-groups');
  const sectionCards=[];
  for (const [tier,title] of roomGroups) {
    const matches=eligible.filter(room=>roomGroupFor(room)===tier);
    if (!matches.length) continue;
    const section=document.createElement('section');
    section.className='room-group';
    const heading=document.createElement('h2');
    section.id='rooms-'+tier;
    heading.id=section.id+'-title';
    section.setAttribute('aria-labelledby',heading.id);
    const label=document.createElement('span');
    const beds=['킹','트윈','퀸','더블'].filter(bed=>matches.some(room=>room.bed?.startsWith(bed)));
    const groupTitle=tier==='bed' && beds.length ? beds.join('·')+' 베드' : title;
    label.textContent=groupTitle;
    const count=document.createElement('small');
    count.textContent=matches.length+'종';
    const toggle=document.createElement('button');
    toggle.type='button';
    toggle.className='room-group-toggle';
    toggle.setAttribute('aria-label',groupTitle+' 객실 목록');
    const arrow=document.createElement('img');
    arrow.src='img/room-toggle-chevron.svg';
    arrow.alt='';
    toggle.append(arrow);
    const titleLine=document.createElement('span');
    titleLine.className='room-group-title';
    titleLine.append(label,count);
    heading.append(titleLine,toggle);
    const jump=document.createElement('a');
    jump.href='#'+section.id;
    const shortTitle=tier==='signature'?'시그니처':groupTitle;
    jump.textContent=shortTitle;
    if (shortTitle!==groupTitle) jump.setAttribute('aria-label',shortTitle+' ('+groupTitle+')');
    groupNav.append(jump);
    const cards=document.createElement('ul');
    cards.id=section.id+'-cards';
    toggle.setAttribute('aria-controls',cards.id);
    function setExpanded(expanded) {
      cards.hidden=!expanded;
      toggle.setAttribute('aria-expanded',String(expanded));
    }
    setExpanded(true);
    toggle.addEventListener('click',()=>setExpanded(cards.hidden));
    jump.addEventListener('click',()=>setExpanded(true));
    for (const room of matches) {
      const row=template.content.firstElementChild.cloneNode(true);
      row.dataset.accessible=String(Boolean(room.accessible));
      row.querySelector('h3').textContent=room.name;
      row.querySelector('.room-facts').textContent=[
        room.bed,room.capacity&&'최대 '+room.capacity+'명',room.features?.[0]
      ].filter(Boolean).join(' · ');
      const details=row.querySelector('.room-features');
      for (const fact of [
        room.area&&'면적 '+room.area,room.view&&'전망 '+room.view,
        room.accessible&&'접근 가능한 객실',...(room.features||[])
      ].filter(Boolean)) {
        const item=document.createElement('li');
        item.textContent=fact;
        details.append(item);
      }
      row.querySelector('details').hidden=!details.children.length;
      row.querySelector('.room-price').textContent='₩'+room.price.toLocaleString('ko-KR')+' / 1박';
      if (dated) {
        const select=row.querySelector('.room-select');
        select.href=pageLink('mobile_reservation_confirm.html',{...stay,room:room.id});
        select.hidden=false;
      }
      setupRoomGallery(row,room);
      cards.append(row);
    }
    section.append(heading,cards);
    list.append(section);
    sectionCards.push({section,jump,count});
  }
  groupNav.hidden=sectionCards.length<2;
  if (!eligible.length) note.textContent='선택한 인원에 맞는 객실을 찾지 못했습니다.';
  const accessible=document.querySelector('#accessible-rooms');
  accessible.parentElement.hidden=!eligible.some(room=>room.accessible);
  accessible.addEventListener('change',()=>{
    for (const {section,jump,count} of sectionCards) {
      const rows=[...section.querySelectorAll('.room-card')];
      for (const row of rows) row.hidden=accessible.checked && row.dataset.accessible!=='true';
      const visible=rows.filter(row=>!row.hidden).length;
      count.textContent=visible+'종';
      section.hidden=jump.hidden=visible===0;
    }
  });
}

function setupRoomGallery(row,room) {
  if (!room.images?.length) return;
  const gallery=row.querySelector('.room-gallery');
  const track=row.querySelector('.room-photos');
  const prev=gallery.querySelector('.room-prev');
  const next=gallery.querySelector('.room-next');
  gallery.hidden=false;
  track.setAttribute('aria-label',room.name+' 객실 사진');
  for (const [index,src] of room.images.entries()) {
    const img=document.createElement('img');
    img.src=src;
    img.alt=room.name+' 사진 '+(index+1);
    img.loading='lazy';
    img.addEventListener('error',()=>{
      img.remove();
      if (track.children.length<2) {
        prev.hidden=true;
        next.hidden=true;
        track.removeAttribute('tabindex');
      }
      if (!track.children.length) gallery.hidden=true;
    });
    track.append(img);
  }
  if (room.images.length<2) return;
  track.tabIndex=0;
  prev.hidden=false;
  next.hidden=false;
  function move(step) {
    const count=track.children.length;
    if (count<2 || !track.clientWidth) return;
    const current=Math.round(track.scrollLeft/track.clientWidth);
    track.scrollTo({left:((current+step+count)%count)*track.clientWidth});
  }
  // 터치 스크롤은 브라우저에 맡기고 마우스 드래그만 처리
  let drag=null;
  track.addEventListener('pointerdown',event=>{
    if (event.pointerType!=='mouse' || event.button!==0 || track.children.length<2) return;
    drag={pointer:event.pointerId,x:event.clientX,left:track.scrollLeft};
    track.setPointerCapture(event.pointerId);
    track.classList.add('is-dragging');
  });
  track.addEventListener('pointermove',event=>{
    if (drag?.pointer===event.pointerId) track.scrollLeft=drag.left+drag.x-event.clientX;
  });
  function finishDrag(event) {
    if (drag?.pointer!==event.pointerId) return;
    const start=Math.round(drag.left/track.clientWidth);
    const delta=event.type==='pointerup'?drag.x-event.clientX:0;
    const target=start+(Math.abs(delta)>=30?Math.sign(delta):0);
    drag=null;
    track.classList.remove('is-dragging');
    track.scrollTo({left:Math.max(0,Math.min(track.children.length-1,target))*track.clientWidth});
  }
  track.addEventListener('pointerup',finishDrag);
  track.addEventListener('pointercancel',finishDrag);
  track.addEventListener('lostpointercapture',finishDrag);
  prev.addEventListener('click',()=>move(-1));
  next.addEventListener('click',()=>move(1));
  track.addEventListener('keydown',event=>{
    if (event.key!=='ArrowLeft' && event.key!=='ArrowRight') return;
    event.preventDefault();
    move(event.key==='ArrowLeft'?-1:1);
  });
}

function showSummary(list,entries) {
  list.replaceChildren();
  entries.forEach(([key,value])=>{
    const label=document.createElement('dt'), content=document.createElement('dd');
    label.textContent=key;content.textContent=value;
    list.append(label,content);
  });
}
const wellness=document.querySelector('#wellness-form');
if (wellness) {
  wellness.elements.date.min=today();
  onForm('#wellness-form',async data=>{
    if (!dateIsValid(data.date) || data.date<today()) throw new Error('날짜를 다시 확인하세요.');
    const timeField=wellness.elements.startTime;
    if (timeField && ![...timeField.options].some(option=>option.value && option.value===data.startTime)) {
      throw new Error('시작 시간을 선택하세요.');
    }
    if (!['1','2','3','4'].includes(data.guests)) throw new Error('인원을 다시 확인하세요.');
    const program=Object.hasOwn(wellnessPrograms,data.program) ? wellnessPrograms[data.program] : null;
    if(!program) throw new Error('체험을 선택하세요.');
    const {member}=await getSiteSession();
    if (member && !member.id) throw new Error('회원 정보를 확인할 수 없습니다.');
    const id=saveBooking({...data,program:program.name,kind:'wellness'},activityOwner(member));
    location.assign(pageLink(completeFile,{id,kind:'wellness'}));
    return true;
  });
}

document.querySelectorAll('.brand-slider').forEach(slider=>{
  const strip=slider.querySelector('.brand-slides');
  const count=strip.children.length;
  const indicators=[...slider.querySelectorAll('[data-slide]')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let active=0, drag=null, resumeAt=0;
  strip.style.width=(count*100)+'%';
  [...strip.children].forEach(item=>item.style.width=(100/count)+'%');
  function positionStrip(offset=0) {
    strip.style.transform='translateX(calc('+(-active*100/count)+'% + '+offset+'px))';
  }
  function showSlide(index) {
    active=(index+count)%count;
    positionStrip();
    indicators.forEach((button,i)=>{
      button.setAttribute('aria-pressed',String(i===active));
      button.parentElement.classList.toggle('idc_on',i===active);
      strip.children[i].setAttribute('aria-hidden',String(i!==active));
    });
  }
  function postpone() {resumeAt=Date.now()+7000;}
  slider.addEventListener('click',event=>{
    const button=event.target.closest('button[data-slide],button[data-step]');
    if(!button) return;
    postpone();
    showSlide(button.hasAttribute('data-slide') ? Number(button.dataset.slide) : active+Number(button.dataset.step));
  });
  strip.addEventListener('pointerdown',event=>{
    if(drag || !event.isPrimary || event.button!==0) return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,horizontal:false};
    strip.setPointerCapture(event.pointerId);
    postpone();
  });
  strip.addEventListener('pointermove',event=>{
    if(event.pointerId!==drag?.id) return;
    const distance=event.clientX-drag.x;
    if(!drag.horizontal) {
      if(Math.abs(distance)<8 || Math.abs(distance)<=Math.abs(event.clientY-drag.y)) return;
      drag.horizontal=true;
      strip.classList.add('is-dragging');
    }
    const width=slider.clientWidth;
    const atEdge=(active===0 && distance>0) || (active===count-1 && distance<0);
    const offset=atEdge ? distance*.25 : distance;
    positionStrip(Math.max(-width,Math.min(width,offset)));
  });
  function finishDrag(event) {
    if(event.pointerId!==drag?.id) return;
    const distance=event.clientX-drag.x;
    const threshold=Math.min(64,slider.clientWidth*.15);
    const step=event.type==='pointerup' && drag.horizontal && Math.abs(distance)>=threshold
      ? (distance<0 ? 1 : -1)
      : 0;
    drag=null;
    strip.classList.remove('is-dragging');
    postpone();
    showSlide(Math.max(0,Math.min(count-1,active+step)));
  }
  strip.addEventListener('pointerup',finishDrag);
  strip.addEventListener('pointercancel',finishDrag);
  strip.addEventListener('lostpointercapture',finishDrag);
  strip.addEventListener('dragstart',event=>event.preventDefault());
  setInterval(()=>{
    if(!drag && !reduced.matches && !document.hidden && Date.now()>resumeAt && !slider.matches(':hover,:focus-within')) showSlide(active+1);
  },4500);
  showSlide(0);
});
const requestedProgram=searchParams.get('program');
const programKey=requestedProgram==='spa'?'spa1':requestedProgram || 'well_c1';
const program=Object.hasOwn(wellnessPrograms,programKey) ? wellnessPrograms[programKey] : null;
const wellnessDetail=document.querySelector('.well-detail');
if (wellnessDetail) {
  const name=wellnessDetail.querySelector('#program-name');
  const photo=wellnessDetail.querySelector('#program-photo');
  const place=wellnessDetail.querySelector('#program-place');
  const description=wellnessDetail.querySelector('#program-description');
  if (program) {
    name.textContent=program.name;
    name.lang=programKey.startsWith('spa')?'ko':'en';
    photo.src='img/'+program.image;
    photo.alt=program.name;
    if (programKey!=='well_c1') {
      place.textContent=program.place;
      description.textContent=program.description;
      description.lang='ko';
      wellnessDetail.querySelector('#program-duration').hidden=true;
    }
    document.title=program.name+' | World of Hyatt';
  } else {
    name.textContent='체험을 찾을 수 없습니다.';
    name.lang='ko';
    photo.hidden=wellnessDetail.querySelector('.text').hidden=wellness.hidden=true;
    const actions=wellnessDetail.querySelector('.well-detail-actions');
    actions.append(wellnessDetail.querySelector('#program-back'));
    actions.hidden=false;
  }
  if (spaDirectory.some(item=>item.id===programKey)) {
    wellnessDetail.querySelector('#program-back').href='mobile_spa_search.html';
  }
}
if (wellness) {
  const field=wellness.elements.program;
  if (field.tagName==='SELECT') {
    field.replaceChildren(new Option('체험을 선택하세요',''),...Object.entries(wellnessPrograms).map(([id,item])=>new Option(item.name,id)));
  }
  field.value=program?programKey:'';
}
