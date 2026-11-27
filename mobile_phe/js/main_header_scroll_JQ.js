$(function () {
    const $win = $(window);
    const $second = $(".second"); //스크롤시 보이는 헤더
    const $banner = $(".banner"); //메인 화면 배너

    $second.hide(); //스크롤시 보이는 헤더 처음에 숨김

    function headerChange() { //스크롤 하면 헤더 바꾸는 함수

        //배너 맨 아래 위치 = 배너 페이지 기준 시작 위치 + 배너 높이(어디까지 스크롤하면 배너끝인지 계산)
        var bannerBottom = $banner.offset().top + $banner.outerHeight();
        var scrollTop = $win.scrollTop(); //현재 스크롤 위치
        //
        if (scrollTop >= bannerBottom) {//스크롤 위치가 배너 끝보다 아래면(배너 지나갔으면)
            //애니메이션 중단.fadeIn(기본이 dis.block) -> display flex유지하려고 설정
            $second.stop(true, true).fadeIn(200).css("display", "flex");
        } else { //배너 위쪽이면 스크롤 헤더 사라짐
            $second.stop(true, true).fadeOut(200);
        }
    }

    $win.on("scroll resize", headerChange);
    headerChange();
});