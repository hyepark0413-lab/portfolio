function validateForm() {
const f=document.log;

/* 아이디 */
const reg_exp1=new RegExp("^(?=.*[a-z])(?=.*[0-9]).{6,12}$");
const id=reg_exp1.exec(f.id.value);
if(id==null) {
    alert("6~12자의 영문자, 숫자를 혼합하여 입력하세요.");
    return false;
}


/* 비밀번호 */
const reg_exp2=new RegExp("^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{4,15}$");
const pass=reg_exp2.exec(f.pwd.value);
if(pass==null) {
    alert("4~15자의 영문 대/소문자, 숫자와 특수기호를 포함해서 입력하세요.");
    return false;
}


alert("폼 제출 성공! (테스트용, PHP 없이 동작)");
 document.log.reset(); 
return false;

}