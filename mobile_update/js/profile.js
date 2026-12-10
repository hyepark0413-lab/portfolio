// 프로필 조회와 저장
const profile=document.querySelector('#profile-form');
if (profile) {
  const submit=profile.querySelector('button[type="submit"]');
  // 서버에서 기존 정보를 받아오기 전까지 저장 버튼 잠금
  submit.disabled=true;
  getAccount().then(({member})=>{
    if (!member) return redirectToLogin();
    profile.elements.nickname.value=member.name;
    profile.elements.email.value=member.email;
    for (const key of ['address','roomType','bedType','roomLocation','access'])
      profile.elements[key].value=member.profile[key] || '';
    for (const key of ['marketing','stayUpdates'])
      profile.elements[key].checked=Boolean(member.profile[key]);
    submit.disabled=false;
  }).catch(error=>showNotice(error));
  // 수정한 정보는 PHP에 저장하고 마이페이지로 돌아가기
  onForm('#profile-form',async fields=>{
    await accountPost('profile',fields);
    location.assign('mobile_mypage.html');
    return true;
  });
}
