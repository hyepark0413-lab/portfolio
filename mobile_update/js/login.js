// 로그인 및 기존 예약 화면 복귀
redirectSignedIn();
// 입력한 아이디와 비밀번호를 PHP에 보내고, 성공하면 이전 화면으로 이동
onForm('#login-fields',async fields=>{
  await accountPost('login',fields);
  location.replace(afterLogin());
  return true;
});
const signupLink=document.querySelector('.login-links a[href="mobile_signup.html"]');
if (signupLink) signupLink.href=pageLink('mobile_signup.html',{next:searchParams.get('next')});
