// 회원 세션과 PHP 요청
// 요청 이름을 action으로 넘기고, 저장할 값이 있으면 POST로 전송
function accountRequest(action, fields) {
  if (previewAccounts) return previewAccounts.then(({previewRequest})=>previewRequest(action,fields));
  const options = {cache:'no-store'};
  if (fields) {
    options.method='POST';
    options.body=new URLSearchParams(fields);
  }
  return fetch('php/account.php?action='+action, options).then(async response=>{
    const data=await response.json().catch(()=>null);
    // 호스팅에서 JSON 오류를 HTML로 바꿔도 상태 코드에 맞는 안내 표시
    if (!response.ok) {
      const messages={
        401:'로그인 정보가 맞는지 확인해 주세요.',
        403:'페이지를 새로고침한 뒤 다시 시도해 주세요.',
        404:'요청한 페이지나 예약을 찾을 수 없습니다.',
        409:'이미 등록된 정보가 있습니다. 입력 내용을 확인해 주세요.',
        422:'입력한 내용과 필수 항목을 확인해 주세요.',
        429:'요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
        503:'서버에서 회원 또는 예약 정보를 처리하지 못했습니다. (503)'
      };
      throw new Error(data?.error || messages[response.status] || '서버 요청에 실패했습니다. ('+response.status+')');
    }
    if (!data) throw new Error('서버 응답을 읽을 수 없습니다. 페이지를 새로고침해 주세요.');
    return data;
  });
}

// 같은 페이지에서 세션을 여러 번 요청하지 않도록 첫 응답 재사용
function getAccount() {
  return getSiteSession();
}

function afterLogin() {
  const next=searchParams.get('next') || '';
  const allowed=/^mobile_(?:reservation_(?:confirm|complete)|mypage(?:_profile|_reservations)?)\.html(?:\?|$)/;
  return allowed.test(next) ? next : 'mobile_mypage.html';
}

// 로그인한 회원이 가입·로그인 주소로 들어오면 원래 보던 화면으로 이동
function redirectSignedIn() {
  function checkSession(refresh=false) {
    getSiteSession(refresh).then(({member})=>{
      if (member) location.replace(afterLogin());
    }).catch(()=>{});
  }
  checkSession();
  window.addEventListener('pageshow',event=>{
    if (event.persisted) checkSession(true);
  });
}

function stayStatus(item) {
  if (item.cancelled) return 'cancelled';
  const date=today();
  if (item.departure<=date) return 'past';
  return item.arrival<date?'current':'upcoming';
}

// 저장·변경 요청에는 세션에서 받은 CSRF 토큰도 같이 전송
async function accountPost(action, fields) {
  const {csrf}=await getAccount();
  return accountRequest(action,{...fields,csrf});
}

// 로그인 후 돌아올 수 있도록 현재 페이지와 검색 조건을 next에 저장
function redirectToLogin() {
  const returnTo=location.pathname.split('/').pop()+location.search;
  location.replace(pageLink('mobile_login.html',{next:returnTo}));
}

// 이 브라우저에 저장된 체험 일정만 가져오기
function browserActivities(member) {
  if (member && !member.id) return [];
  return bookings(activityOwner(member)).filter(item=>item.kind==='wellness');
}

// 로그인 상태를 확인한 다음 회원의 객실 예약 조회
async function memberReservations() {
  const {member}=await getAccount();
  if (!member) {
    redirectToLogin();
    return null;
  }
  const {reservations}=await accountRequest('reservations');
  return reservations;
}

