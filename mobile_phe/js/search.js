$(function () {
  $(".recommend ul").bxSlider({
    minSlides: 3,
    maxSlides: 3,
    moveSlides: 1,
    slideWidth: 120,
    slideMargin: 5,
    infiniteLoop: true,
    pager: false,
    controls: false,
    touchEnabled: true,
  });

  $(".hotel_list").hide();

  function checkSelects() {
    const country = $(".country").val();
    const city = $(".city").val();
    const brand = $(".brand").val();

    if (country !== "국가" && city !== "지역" && brand !== "브랜드") {
      $(".hotel_list").stop(true, true).fadeIn(300);
    } else {
      $(".hotel_list").stop(true, true).fadeOut(200);
    }
  }

  $(".country, .city, .brand").on("change", function () {
    checkSelects();
  });

  $(document).on("click", ".reset", function (e) {
    e.preventDefault();
    e.stopPropagation();

    $(".country").prop("selectedIndex", 0);
    $(".city").prop("selectedIndex", 0);
    $(".brand").prop("selectedIndex", 0);

    $(".hotel_list").stop(true, true).fadeOut(200);
  });
 
});