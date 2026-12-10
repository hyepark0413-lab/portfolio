<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= notice_text($title) ?> | GODIVA</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/fonts-archive/Pretendard/Pretendard.css" type="text/css">
    <link rel="stylesheet" href="css/reset.css">
    <link rel="stylesheet" href="css/Rlist_phe.css">
    <link rel="stylesheet" href="css/hamburger.css">
    <link rel="stylesheet" href="css/common.css">
    <link rel="stylesheet" href="css/Rnotice_phe.css">
</head>
<body class="notice_page">

<!-- 햄버거 메뉴 -->
<section class="hammenu-panel">
	<div>
	   <h1 class="title"><img src="img/logo_header_pc.png" alt="로고"></h1>
	   <img class="cross" src="img/icon_cross_ham.png" alt="close">
	</div>
	<!-- 햄버거 메뉴 카테고리 -->
	<nav class="block">
		<ul>
			<li class="main"><a href="#">PRODUCT</a>
			<img class="plus" src="img/icon_plus_ham.png" alt="마이너스 아이콘">	
			   <ul class="sub">
				 <li><a href="Rlist_all_phe.html">Chocolate</a></li>
				 <li><a href="Rlist_dessert_phe.html">Dessert</a></li>
				 <li><a href="#">Cake</a></li>
			   </ul>
			</li>

			<li class="main"><a href="#">GIFT</a>
				<img class="plus" src="img/icon_plus_ham.png" alt="마이너스 아이콘">
			   <ul class="sub">
				 <li><a href="Rlist_gift_phe.html?category=situation">By Occasion</a></li>
				 <li><a href="Rlist_gift_phe.html?category=person">By Recipient</a></li>
				 <li><a href="Rlist_gift_phe.html?category=price">By Price</a></li>
			   </ul>
			</li>
			<li class="main"><a href="#">CAFE MENU</a>
				<img class="plus" src="img/icon_plus_ham.png" alt="마이너스 아이콘">
			   <ul class="sub">
				<li><a href="RCafe_beverage_phe.html">Beverage</a></li>
				<li><a href="RCafe_icecream_phe.html">Ice Cream</a></li>
				<li><a href="RCafe_crepe_phe.html">Crepe</a></li>
				<li><a href="RCafe_mochi_phe.html">Mochi</a></li>
				<li><a href="https://godivabakery.kr/">Bakery</a></li>
			   </ul>
			</li>
			<li class="main"><a href="#">NEWS &amp; EVENT</a>
				<img class="plus" src="img/icon_plus_ham.png" alt="마이너스 아이콘">
			   <ul class="sub">
				<li><a href="Rnotice_phe.php">Notices</a></li>
				<li><a href="#">Media</a></li>
				<li><a href="#">Events</a></li>
			   </ul>
			</li>
			<li class="main"><a href="#">ABOUT GODIVA</a>
				<img class="plus" src="img/icon_plus_ham.png" alt="마이너스 아이콘">
			   <ul class="sub">
				<li><a href="#">Brand Story</a></li>
				<li><a href="#">Store</a></li>
				<li><a href="#">Membership</a></li>
			   </ul>
			</li>
		</ul>
	</nav>
	
	<!-- 햄버거 하단 메뉴 -->
	<nav class="bottomNav">
		<div>
			<a href="#">
               <img src="img/icon_membership_ham.png" alt="아이콘">
			   <span>My Membership</span>
			</a>
		</div>
		<div>
			<a href="#">
              <img src="img/icon_login_ham.png" alt="아이콘">
			  <span>Log In</span>
			</a>
		</div>
		<div>
			<a href="#">
              <img src="img/icon_wishlist_ham.png" alt="아이콘">
			<span>Wishlist</span>
			</a>
		</div>
		<div>
			<a href="Rcart_phe.html" class="cart_link">
               <img src="img/icon_cart_ham.png" alt="아이콘">
			<span>Cart</span>
			</a>
		</div>
			
	</nav>
</section>

<!-- 모바일·태블릿 서브페이지 헤더 -->
<header class="Subheader-mb">
      <div class="header">
        <a href="#" class="hammenu"><img class="icon" src="img/icon_hamburger_brown.png" alt="hammenu"></a>
        <a href="#"><img class="icon search" src="img/icon_search_brown.png" alt="search"></a>

        <h1 class="logo-mb">
          <a href="Rmain_phe.html"><img src="img/logo_header.png" alt="logo"></a>
        </h1>

        <a href="Rcart_phe.html" class="cart_link"><img class="icon" src="img/icon_cartbag_brown.png" alt="장바구니"></a>
        <a href="#"><img class="icon" src="img/icon_person_brown.png" alt="마이페이지"></a>
      </div>
    </header>

<!-- PC 스크롤 헤더 -->

<!-- 헤더+풀메뉴판 -->
<section class="gnb">
<!-- PC 상단 메뉴 목록 -->
<nav class="gnb-list-wrap">   
  <ul class="gnb-list">
    <li><a href="#" class="gnb-link" data-menu="product">PRODUCT</a></li>
    <li><a href="#" class="gnb-link" data-menu="gift">GIFT</a></li>
    <li><a href="#" class="gnb-link" data-menu="cafemenu">CAFE MENU</a></li>
    <li class="Plogo"><a href="Rmain_phe.html"><img src="img/logo_header_pc02.png" alt="GODIVA Home"></a></li>
    <li><a href="#" class="gnb-link" data-menu="news">NEWS &amp; EVENT</a></li>
    <li><a href="#" class="gnb-link" data-menu="about">ABOUT GODIVA</a></li> 
   </ul>
  <a href="Rcart_phe.html" class="cart_link cart_pc"><img src="img/icon_cartbag.png" alt="Cart"></a>
</nav>

<!-- PRODUCT 풀메뉴 -->
<div class="fullmenu-wrap" data-category="product" data-sub="chocolate">
  <div class="fullmenu">
    <ul class="full-leftlist">
      <li><a href="Rlist_all_phe.html" class="sub-link active" data-sub="chocolate">Chocolate</a></li>
      <li><a href="Rlist_dessert_phe.html" class="sub-link" data-sub="dessert">Dessert</a></li>
      <li><a href="#" class="sub-link" data-sub="cake">Cake</a></li>
    </ul>
    <div class="product-menu">
      <div class="product-menu-panel" data-sub="chocolate">
        <div class="product-menu-title">
          <h2>Chocolate</h2>
          <a href="Rlist_all_phe.html" aria-label="Chocolate &middot; View all">View all <span aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="product-rightlist">
          <li><a href="Rlist_assort_phe.html"><img src="img/chocolate1.jpg" alt=""><span class="Ptitle">Assorted/Collection</span></a></li>
          <li><a href="Rlist_cube_phe.html"><img src="img/chocolate2.jpg" alt=""><span class="Ptitle">Cube</span></a></li>
          <li><a href="Rlist_pearl_phe.html"><img src="img/chocolate3.jpg" alt=""><span class="Ptitle">Pearl</span></a></li>
          <li><a href="Rlist_truffle_phe.html"><img src="img/chocolate4.jpg" alt=""><span class="Ptitle">Truffle</span></a></li>
          <li><a href="Rlist_tablet_phe.html"><img src="img/chocolate5.jpg" alt=""><span class="Ptitle">Tablet</span></a></li>
          <li><a href="Rlist_biscuit_phe.html"><img src="img/chocolate6.jpg" alt=""><span class="Ptitle">Biscuit</span></a></li>
        </ul>
      </div>
      <div class="product-menu-panel" data-sub="dessert" hidden>
        <div class="product-menu-title">
          <h2>Dessert</h2>
          <a href="Rlist_dessert_phe.html" aria-label="Dessert &middot; View all">View all <span aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="product-rightlist">
          <li><a href="Rlist_dessert_butters_phe.html"><img src="img/dessert1.png" alt=""><span class="Ptitle">G butters'</span></a></li>
          <li><a href="Rlist_dessert_brownie_phe.html"><img src="img/dessert2.jpg" alt=""><span class="Ptitle">Brownies &amp; Macarons</span></a></li>
          <li><a href="Rlist_dessert_baked_phe.html"><img src="img/dessert3.png" alt=""><span class="Ptitle">Baked Pastries</span></a></li>
          <li><a href="Rlist_dessert_icecream_bar_phe.html"><img src="img/dessert4.jpg" alt=""><span class="Ptitle">Ice Cream Bars</span></a></li>
        </ul>
      </div>
      <div class="product-menu-panel" data-sub="cake" hidden>
        <div class="product-menu-title">
          <h2>Cake</h2>
        </div>
        <ul class="product-rightlist">
          <li><a href="#"><img src="img/pr_cake.png" alt=""><span class="Ptitle">Explore Cake</span></a></li>
        </ul>
      </div>
    </div>
  </div>
</div>

<!-- GIFT 풀메뉴 -->
<div class="fullmenu-wrap" data-category="gift" data-sub="situation" style="display:none">
  <div class="fullmenu">
    <ul class="full-leftlist">
      <li><a href="Rlist_gift_phe.html?category=situation" class="sub-link active" data-sub="situation">By Occasion</a></li>
      <li><a href="Rlist_gift_phe.html?category=person" class="sub-link" data-sub="person">By Recipient</a></li>
      <li><a href="Rlist_gift_phe.html?category=price" class="sub-link" data-sub="price">By Price</a></li>
    </ul>
    <div class="product-menu">
      <div class="product-menu-panel" data-sub="situation">
        <div class="product-menu-title">
          <h2>By Occasion</h2>
          <a href="Rlist_gift_phe.html?category=situation" aria-label="By Occasion &middot; View all">View all <span aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="product-rightlist">
          <li><a href="Rlist_gift_phe.html?category=birthday"><img src="img/gift1-1.png" alt=""><span class="Ptitle">Birthday &amp; Anniversary</span></a></li>
          <li><a href="Rlist_gift_phe.html?category=celebration"><img src="img/gift1-2.png" alt=""><span class="Ptitle">Congratulations</span></a></li>
          <li><a href="Rlist_gift_phe.html?category=thanks"><img src="img/gift1-3.png" alt=""><span class="Ptitle">Thank You</span></a></li>
          <li><a href="Rlist_gift_phe.html?category=seasonal"><img src="img/gift1-4.png" alt=""><span class="Ptitle">Seasonal Gifts</span></a></li>
        </ul>
      </div>
      <div class="product-menu-panel" data-sub="person" hidden>
        <div class="product-menu-title">
          <h2>By Recipient</h2>
          <a href="Rlist_gift_phe.html?category=person" aria-label="By Recipient &middot; View all">View all <span aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="product-rightlist">
          <li><a href="Rlist_gift_phe.html?category=women"><img src="img/gift2-1.png" alt=""><span class="Ptitle">Gifts for Her</span></a></li>
          <li><a href="Rlist_gift_phe.html?category=men"><img src="img/gift2-2.png" alt=""><span class="Ptitle">Gifts for Him</span></a></li>
          <li><a href="Rlist_gift_phe.html?category=family"><img src="img/gift2-3.png" alt=""><span class="Ptitle">Family Gifts</span></a></li>
          <li><a href="Rlist_gift_phe.html?category=business"><img src="img/gift2-4.png" alt=""><span class="Ptitle">Business Gifts</span></a></li>
        </ul>
      </div>
      <div class="product-menu-panel" data-sub="price" hidden>
        <div class="product-menu-title">
          <h2>By Price</h2>
          <a href="Rlist_gift_phe.html?category=price" aria-label="By Price &middot; View all">View all <span aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="product-rightlist">
          <li><a href="Rlist_gift_phe.html?category=bestseller"><span class="Ptitle">Bestsellers</span></a></li>
          <li><a href="Rlist_gift_phe.html?category=under30"><span class="Ptitle">&#8361;10,000&ndash;29,999</span></a></li>
          <li><a href="Rlist_gift_phe.html?category=under50"><span class="Ptitle">&#8361;30,000&ndash;49,999</span></a></li>
          <li><a href="Rlist_gift_phe.html?category=over50"><span class="Ptitle">&#8361;50,000 and Above</span></a></li>
        </ul>
      </div>
    </div>
  </div>
</div>

<!-- CAFE MENU 풀메뉴 -->
<div class="fullmenu-wrap" data-category="cafemenu" data-sub="beverage" style="display:none">
  <div class="fullmenu">
    <ul class="full-leftlist">
      <li><a href="RCafe_beverage_phe.html" class="sub-link active" data-sub="beverage">Beverage</a></li>
      <li><a href="RCafe_icecream_phe.html" class="sub-link" data-sub="icecream">Ice Cream</a></li>
      <li><a href="RCafe_crepe_phe.html" class="sub-link" data-sub="crepe">Crepe</a></li>
      <li><a href="RCafe_mochi_phe.html" class="sub-link" data-sub="mochi">Mochi</a></li>
      <li><a href="https://godivabakery.kr/" class="sub-link" data-sub="bakery">Bakery</a></li>
    </ul>
    <div class="product-menu">
      <div class="product-menu-panel" data-sub="beverage">
        <div class="product-menu-title">
          <h2>Beverage</h2>
          <a href="RCafe_beverage_phe.html" aria-label="Beverage &middot; View all">View all <span aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="product-rightlist">
          <li><a href="RCafe_beverage_phe.html"><img src="img/cm_beverage.png" alt=""><span class="Ptitle">Explore Beverages</span></a></li>
        </ul>
      </div>
      <div class="product-menu-panel" data-sub="icecream" hidden>
        <div class="product-menu-title">
          <h2>Ice Cream</h2>
          <a href="RCafe_icecream_phe.html" aria-label="Ice Cream &middot; View all">View all <span aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="product-rightlist">
          <li><a href="RCafe_icecream_phe.html"><img src="img/cm_icecream.png" alt=""><span class="Ptitle">Explore Ice Cream</span></a></li>
        </ul>
      </div>
      <div class="product-menu-panel" data-sub="crepe" hidden>
        <div class="product-menu-title">
          <h2>Crepe</h2>
          <a href="RCafe_crepe_phe.html" aria-label="Crepe &middot; View all">View all <span aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="product-rightlist">
          <li><a href="RCafe_crepe_phe.html"><img src="img/cm_crepe.png" alt=""><span class="Ptitle">Explore Crepes</span></a></li>
        </ul>
      </div>
      <div class="product-menu-panel" data-sub="mochi" hidden>
        <div class="product-menu-title">
          <h2>Mochi</h2>
          <a href="RCafe_mochi_phe.html" aria-label="Mochi &middot; View all">View all <span aria-hidden="true">&rarr;</span></a>
        </div>
        <ul class="product-rightlist">
          <li><a href="RCafe_mochi_phe.html"><span class="mochi-menu-photo" aria-hidden="true"></span><span class="Ptitle">Explore Mochi</span></a></li>
        </ul>
      </div>
      <div class="product-menu-panel" data-sub="bakery" hidden>
        <div class="product-menu-title">
          <h2>Bakery</h2>
        </div>
        <ul class="product-rightlist">
          <li><a href="https://godivabakery.kr/"><img src="img/cm_bakery.png" alt=""><span class="Ptitle">Explore Bakery</span></a></li>
        </ul>
      </div>
    </div>
  </div>
</div>

<!-- NEWS&EVENT 풀메뉴 -->
<div class="fullmenu-wrap" data-category="news">
  <div class="fullmenu">
    <ul class="full-leftlist">
      <li><span class="active">News &amp; Event</span></li>
    </ul>
    <div class="product-menu">
      <div class="product-menu-panel">
        <div class="product-menu-title"><h2>News &amp; Event</h2></div>
        <ul class="product-rightlist">
          <li><a href="Rnotice_phe.php">Notices</a></li>
          <li><a href="#">Media</a></li>
          <li><a href="#">Events</a></li>
        </ul>
      </div>
    </div>
  </div>
</div>

<!-- ABOUT GODIVA 풀메뉴 -->
<div class="fullmenu-wrap" data-category="about">
  <div class="fullmenu">
    <ul class="full-leftlist">
      <li><a href="#" class="sub-link active" data-sub="brandstory">Brand Story</a></li>
      <li><a href="#" class="sub-link" data-sub="store">Store</a></li>
      <li><a href="#" class="sub-link" data-sub="membership">Membership</a></li>
    </ul>
    <div class="product-menu">
      <div class="product-menu-panel" data-sub="brandstory">
        <div class="product-menu-title">
          <h2>Brand Story</h2>
        </div>
        <ul class="product-rightlist">
          <li><a href="#"><img src="img/brandstory.png" alt=""><span class="Ptitle">Explore Brand Story</span></a></li>
        </ul>
      </div>
      <div class="product-menu-panel" data-sub="store" hidden>
        <div class="product-menu-title">
          <h2>Store</h2>
        </div>
      </div>
      <div class="product-menu-panel" data-sub="membership" hidden>
        <div class="product-menu-title">
          <h2>Membership</h2>
        </div>
      </div>
    </div>
  </div>
</div>

</section>



     

<?= $content ?>
<!-- 푸터 -->
<footer>
   <div class="foot1">
    <div class="footlogo"><img src="img/logo_footer_gold_pc.png" alt="로고"></div>
    <ul>
      <li class="Ftitle">
        <a href="#">OPENING TIME<img src="img/icon_plus_gold.png" alt=""></a>
         <ul class="Fsub">
          <li>TEL.080-759-7700</li>
          <li>평일 10:00 ~ 17:00</li>
          <li>(점심시간 12:00 ~ 13:00)</li>
          <li>토,일 공휴일 휴무</li>
         </ul>
      </li>
    </ul>
    <ul>
      <li class="Ftitle">
        <a href="#">SITEMAP<img src="img/icon_plus_gold.png" alt=""></a>
        <ul class="Fsub">
          <li><a href="#">사이트맵</a></li>
          <li><a href="#">개인정보 처리방침</a></li>
          <li><a href="#">마케팅 제휴/매장 오픈</a></li>
        </ul>
      </li>
    </ul>
    <ul>
      <li class="Ftitle">
        <a href="#">CUSTOMER SERVICE<img src="img/icon_plus_gold.png" alt=""></a>
        <ul class="Fsub">
          <li><a href="#">고객센터</a></li>
          <li><a href="#">1:1 문의</a></li>
          <li><a href="#">주문/배송/대량구매</a></li>
        </ul>
      </li>
    </ul>

    <!-- PC만 추가 -->
   <div class="footsns">
    <p>CONNECT WITH US</p>
    <ul>
        <li><a href="#"><img src="img/icon_line_white.png" alt="라인아이콘"></a></li>
        <li><a href="#"><img src="img/icon_kakao_white.png" alt="카카오톡아이콘"></a></li>
        <li><a href="#"><img src="img/icon_facebook_white.png" alt="페이스북아이콘"></a></li>
        <li><a href="#"><img src="img/icon_insta_white.png" alt="인스타아이콘"></a></li>
      </ul>
   </div>

 <select id="pcsite">
      <option>패밀리사이트</option>
      <option>더바디샵</option>
      <option>홀랜드앤바렛</option>
      <option>위타드 오브 첼시</option>
      <option>피에르 마르콜리니</option>
     </select>

   </div>  
   
   


   <div class="foot2">
     <p><a href="#">개인정보처리방침</a></p>
     <p><a href="#">이용약관</a></p>
      <select id="site">
      <option>패밀리사이트</option>
      <option>더바디샵</option>
      <option>홀랜드앤바렛</option>
      <option>위타드 오브 첼시</option>
      <option>피에르 마르콜리니</option>
     </select>
   </div>

     

   <address>
      <span>(주)비에스케이코퍼레이션</span>
      <span>대표이사: 오미경, 나상도</span>
      <span>대표전화 080-759-770</span>
      <span>이메일 info@godiva.kr</span>
      <span>주소 06069 서울특별시 강남구 학동로 230(논현동), 유빔빌딩 5,6,7층</span> 
      <span>사업자등록번호 116-81-62784 [사업자 정보 확인]</span>
      <span>통신판매업신고번호 제2010-서울강남-02017호</span>
      <span>개인정보보호책임자 : 나상도 (privacy@godiva.kr)</span>
   </address>

 </footer>

  <button type="button" id="topBtn">
  <span class="top-text">TOP</span>
</button>

  <!-- 모바일/태블릿 검색 오버레이창 -->
<div class="search-overlay-mbtb">
  <div class="search-box-mbtb">
    <input type="text" placeholder="제품명, 종류">
  </div>
</div>

 <!-- JS -->
 <script>
  // 탑버튼
const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', function () {
  topBtn.classList.toggle('show', window.scrollY > 300);
});

topBtn.addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
</script>

<script src="js/cart_storage.js"></script>
<script src="js/common_interactions.js"></script> 
<script src="js/bottom.js"></script>


</body>
</html>

