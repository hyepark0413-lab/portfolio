document.addEventListener("DOMContentLoaded", function(){
 const menu = document.querySelector(".hammenu");
 const ham1 = document.querySelector(".first .top p a"); //메인 헤더
 const ham2 = document.querySelector(".second .left_icon a");//스크롤 시 등장 헤더

 const closeBtn = document.querySelector(".cross");
 const mainLinks = document.querySelectorAll(".hammenu .main > a");


 // 메뉴 열기
function openMenu(e) {
  e.preventDefault();
  menu.style.transition = "left 0.3s";
  menu.style.left = "0";
  closeBtn.style.display = "block";
  closeBtn.style.color = "#000";
}

ham1.addEventListener("click", openMenu);
ham2.addEventListener("click", openMenu);


 //메뉴 닫기
 closeBtn.addEventListener("click", function() {
    menu.style.left = "-80%";
    closeBtn.style.display = "none";
  });


 //서브메뉴 열기/닫기
 mainLinks.forEach(function(link){
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const subMenu = this.nextElementSibling;
      const isVisible = subMenu.style.display === "block";

// 모든 서브 메뉴 닫기
      document.querySelectorAll(".sub").forEach(function(x) {
            x.style.display = "none";
          });

          
// 모든 아이콘 초기화
document.querySelectorAll(".hammenu .main a img").forEach(function(img){
     img.setAttribute("src", "img/icon_plus_line.png");
     }); 

    if (!isVisible) {
        subMenu.style.display = "block";
        const img = this.querySelector("img");
            if (img) img.setAttribute("src", "img/icon_minus_line.png");
     }   

    });
 });

});


