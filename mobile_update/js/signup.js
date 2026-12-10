// 회원가입 및 필수 동의
redirectSignedIn();
// 모두 동의를 누르면 아래 체크박스도 같이 변경
const consentAll=document.querySelector('#agree1');
if (consentAll) {
  const checks=[...document.querySelectorAll('#agree2,#agree3,#agree4,#agree5')];
  consentAll.addEventListener('change',()=>checks.forEach(box=>box.checked=consentAll.checked));
  // 일부만 체크된 경우 모두 동의 칸에 중간 상태 표시
  checks.forEach(box=>box.addEventListener('change',()=>{
    consentAll.checked=checks.every(item=>item.checked);
    consentAll.indeterminate=checks.some(item=>item.checked) && !consentAll.checked;
  }));
  consentAll.form.addEventListener('reset',()=>{consentAll.indeterminate=false;});
}
const signupBack=document.querySelector('#member-fields .backbtn');
if (signupBack) signupBack.href=pageLink('mobile_login.html',{next:searchParams.get('next')});
// 입력값은 원래 폼처럼 항목별 팝업으로 먼저 확인
const signupForm=document.querySelector('#member-fields');
if (signupForm) signupForm.noValidate=true;

function checkSignup(fields,form) {
  const passFormat=/^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{4,15}$/u;
  const checks=[
    ['#name',fields.name.trim(),'Name을 입력하세요.'],
    ['#id',form.querySelector('#id').validity.valid,'6~12자의 영문자와 숫자를 혼합하여 입력하세요.'],
    ['#pwd1',passFormat.test(fields.password),'4~15자의 영문자, 숫자와 특수기호를 포함해서 입력하세요.'],
    ['#pwd2',fields.password===fields.confirm,'비밀번호가 일치하지 않습니다.'],
    ['#phone',/^[0-9]{11}$/.test(fields.phone),'하이픈(-)을 제외한 11자리의 전화번호를 입력해 주세요.'],
    ['#email',form.querySelector('#email').validity.valid,'Email을 올바른 형식으로 입력하세요.'],
    ['#address',fields.address.trim(),'Address를 입력하세요.'],
    ...['#agree2','#agree3','#agree4'].map(selector=>[selector,form.querySelector(selector).checked,'필수 동의 항목을 확인해 주세요.'])
  ];
  const error=checks.find(([,valid])=>!valid);
  if (!error) return true;
  const [selector,,message]=error;
  showNotice(message,form.querySelector(selector));
  return false;
}

// 검사를 모두 통과한 경우에만 PHP로 가입 요청
onForm('#member-fields',async (fields,form)=>{
  if (!checkSignup(fields,form)) return false;
  await accountPost('signup',fields);
  location.replace(pageLink('mobile_login.html',{next:searchParams.get('next')}));
  return true;
});
