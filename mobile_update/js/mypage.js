// 회원 정보, 예약 건수, 로그아웃
const greeting=document.querySelector('#account-greeting');
if (greeting) {
  (async ()=>{
    // 세션에서 회원 이름·이메일을 받아 마이페이지에 표시
    const {member}=await getAccount();
    if (!member) return redirectToLogin();
    greeting.textContent=member.name+'님,';
    document.querySelector('#dashboard-name').textContent=member.name;
    document.querySelector('#dashboard-email').textContent=member.email;
    document.querySelector('#dashboard-address').textContent=member.profile.address || '—';
    document.querySelector('#logout-form').hidden=false;
    // 취소되지 않은 예정 객실 예약 건수 확인
    const items=await memberReservations();
    if (items) document.querySelector('#dashboard-rooms').textContent=items.filter(item=>['upcoming','current'].includes(stayStatus(item))).length;
    document.querySelector('#dashboard-activities').textContent=browserActivities(member).filter(item=>!item.cancelled && item.date>=today()).length;
  })().catch(error=>{showNotice(error);});
}

// 서버 세션을 종료한 뒤 로그인 화면으로 이동
onForm('#logout-form',async ()=>{
  await accountPost('logout',{});
  location.replace('mobile_login.html');
  return true;
});
