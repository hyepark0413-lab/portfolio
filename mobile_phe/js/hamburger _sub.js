document.addEventListener("DOMContentLoaded", function(){
 const menu = document.querySelector(".hammenu");
 const hamburger = document.querySelector(".second .left_icon a img");
 const closeBtn = document.querySelector(".cross");
 const mainLinks = document.querySelectorAll(".hammenu .main > a");


 // 메뉴 열기
 hamburger.addEventListener("click", function() {
    menu.style.transition = "left 0.3s";
    menu.style.left = "0";
    closeBtn.style.display = "block";
    closeBtn.style.color = "#000";
   });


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


