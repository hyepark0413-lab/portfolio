<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>계정 찾기 | World of Hyatt</title>
<link rel="stylesheet" href="css/reset.css">
<link rel="stylesheet" href="css/renewal.css">
</head>
<body id="top" class="renew-page login-page recovery-page">
<main class="renew-content">
  <div class="login-panel">
    <div class="login-intro">
      <p class="login-brand" lang="en">World of Hyatt</p>
      <h1 id="recovery-title">비밀번호 찾기</h1>
      <p id="recovery-instructions" class="recovery-intro"></p>
    </div>
    <form class="member-login" id="recovery-form">
      <div class="login-field" id="recovery-id-field" hidden>
        <label for="recovery-id">회원 아이디</label>
        <input id="recovery-id" type="text" autocapitalize="none" spellcheck="false" autocomplete="off" maxlength="32" disabled>
      </div>
      <div id="recovery-method-step" class="recovery-method-step">
      <fieldset class="login-field">
        <legend>인증 방법</legend>
        <label><input type="radio" name="method" value="email" checked> 이메일로 찾기</label>
        <label><input type="radio" name="method" value="phone"> 휴대전화로 찾기</label>
      </fieldset>
      <div class="login-field" id="recovery-email-field">
        <label for="recovery-email">이메일</label>
        <input id="recovery-email" type="email" autocomplete="off" placeholder="name@example.com" required>
      </div>
      <div class="login-field" id="recovery-phone-field" hidden>
        <label for="recovery-phone">휴대전화 번호</label>
        <input id="recovery-phone" type="tel" inputmode="tel" autocomplete="off" placeholder="010-0000-0000" pattern="01[0-9]-?[0-9]{3,4}-?[0-9]{4}" title="010-0000-0000 형식으로 입력해 주세요." disabled>
      </div>
      </div>
      <button type="submit" class="action" id="recovery-submit">인증하기</button>
    </form>
    <nav class="login-links recovery-links" aria-label="계정 찾기">
      <a class="text-link recovery-login-link" href="mobile_login.html">로그인으로 돌아가기</a>
      <a id="other-recovery" class="text-link" href="mobile_recovery.php?mode=id">아이디 찾기</a>
    </nav>

    <dialog id="recovery-confirmation" aria-labelledby="confirmation-title" aria-describedby="confirmation-note">
      <h2 id="confirmation-title">인증이 완료됐어요</h2>
      <p class="recovery-example" id="confirmation-password" hidden>예시 비밀번호 <strong>Demo!1234</strong></p>
      <p id="confirmation-note">(포트폴리오용으로 실제 발송 없이 바로 인증 완료 처리돼요.)</p>
      <form method="dialog">
        <button class="action" autofocus>확인</button>
      </form>
    </dialog>
  </div>
</main>
<script>
const mode = new URLSearchParams(location.search).get('mode') === 'id' ? 'id' : 'reset';
const title = mode === 'id' ? '아이디 찾기' : '비밀번호 찾기';
document.getElementById('recovery-title').textContent = title;
document.title = title + ' | World of Hyatt';
const otherRecovery = document.getElementById('other-recovery');
otherRecovery.href = 'mobile_recovery.php?mode=' + (mode === 'id' ? 'reset' : 'id');
otherRecovery.textContent = mode === 'id' ? '비밀번호 찾기' : '아이디 찾기';

const recoveryForm = document.getElementById('recovery-form');
const confirmation = document.getElementById('recovery-confirmation');
const recoveryId = document.getElementById('recovery-id');
const methodStep = document.getElementById('recovery-method-step');
const submit = document.getElementById('recovery-submit');
const instructions = document.getElementById('recovery-instructions');
const isPasswordRecovery = mode === 'reset';
recoveryId.parentElement.hidden = !isPasswordRecovery;
recoveryId.disabled = !isPasswordRecovery;
recoveryId.required = isPasswordRecovery;
methodStep.hidden = isPasswordRecovery;
submit.textContent = isPasswordRecovery ? '비밀번호 찾기' : '인증하기';
instructions.textContent = isPasswordRecovery
  ? '회원 아이디를 입력해 주세요.'
  : '가입할 때 등록한 이메일 또는 휴대전화로 인증해 주세요.';

function updateRecoveryMethod() {
  const radios = recoveryForm.querySelectorAll('input[name="method"]');
  radios.forEach(radio => {
    radio.disabled = isPasswordRecovery;
    const input = document.getElementById('recovery-' + radio.value);
    const active = !isPasswordRecovery && radio.checked;
    input.parentElement.hidden = !active;
    input.disabled = !active;
    input.required = active;
  });
}

recoveryForm.addEventListener('input', event => {
  if (event.target === recoveryId) recoveryId.setCustomValidity('');
});
recoveryForm.addEventListener('change', event => {
  if (event.target.name === 'method') updateRecoveryMethod();
});
recoveryForm.addEventListener('submit', event => {
  event.preventDefault();
  if (isPasswordRecovery && !recoveryId.value.trim()) {
    recoveryId.setCustomValidity('회원 아이디를 입력해 주세요.');
    recoveryId.reportValidity();
    return;
  }

  if (isPasswordRecovery) {
    document.getElementById('confirmation-title').textContent = '비밀번호 찾기 결과';
    document.getElementById('confirmation-password').hidden = false;
    document.getElementById('confirmation-note').textContent =
      '(포트폴리오용 예시이며 실제 계정과 연결되지 않아요.)';
  }
  confirmation.showModal();
});
updateRecoveryMethod();
</script>
</body>
</html>