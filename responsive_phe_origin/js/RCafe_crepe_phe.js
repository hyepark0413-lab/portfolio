// 플러스 버튼 클릭 시 확대 이미지 표시 + 큰 이미지/썸네일 흐림 처리
$('.menu_list').on('click', '.zoom-point', function (e) {
  e.preventDefault();
  e.stopPropagation();

  const $point = $(this);
  const $bigPic = $point.closest('.big-pic');
  const $picWrap = $point.closest('.pic-wrap');
  const $smallPic = $picWrap.find('.small-pic');
  const $popup = $picWrap.find('.zoom-popup');
  const zoomImg = $point.data('zoom');

  // 기존 팝업 닫고 기존 흐림 제거
  $('.zoom-popup').addClass('hidden');
  $('.big-pic').removeClass('is-blurred');
  $('.small-pic').removeClass('is-blurred');

  // 클릭한 큰 이미지와 같은 영역의 썸네일도 흐림 처리
  $bigPic.addClass('is-blurred');
  $smallPic.addClass('is-blurred');

  // 확대 이미지 변경
  $popup.find('.zoom-img-wrap > img').attr('src', zoomImg);

  // 텍스트/연결선 제거
  $popup.find('.zoom-text-list').empty();

  // 팝업을 플러스 아이콘 위치에 맞춰 배치
  const pointOffset = $point.offset();
  const wrapOffset = $picWrap.offset();

  $popup.css({
    left: pointOffset.left - wrapOffset.left,
    top: pointOffset.top - wrapOffset.top,
    transform: 'translate(-10%, -50%)'
  });

  // 팝업 열기
  $popup.removeClass('hidden');
});

// 팝업 안쪽 클릭 시 닫히지 않게
$('.menu_list').on('click', '.zoom-popup', function (e) {
  e.stopPropagation();
});

// 바깥 클릭 시 닫기
$(document).on('click', function () {
  $('.zoom-popup').addClass('hidden');
  $('.big-pic').removeClass('is-blurred');
  $('.small-pic').removeClass('is-blurred');
});
