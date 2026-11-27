$(function () {
  $('.wellbeing > div').each(function () {
    const section = $(this);
    const list = section.children('ul');
    const items = list.children('li');

    const visible = 3;
    const gap = 5;

    let current = 0;
    let startX = 0;
    let moveX = 0;
    let isDragging = false;

    function setSlide() {
      const sectionWidth = section.width();
      const itemWidth = (sectionWidth - gap * (visible - 1)) / visible;

      items.css({
        width: itemWidth + 'px',
        flex: '0 0 ' + itemWidth + 'px'
      });

      moveSlide();
    }

    function moveSlide() {
      const itemWidth = items.outerWidth();
      const move = current * (itemWidth + gap);

      list.css({
        transform: 'translateX(' + (-move) + 'px)',
        transition: 'transform 0.3s'
      });
    }

    function dragMove(distance) {
      const itemWidth = items.outerWidth();
      const baseMove = current * (itemWidth + gap);

      list.css({
        transform: 'translateX(' + (-baseMove + distance) + 'px)',
        transition: 'none'
      });
    }

    list.on('mousedown touchstart', function (e) {
      isDragging = true;
      startX = e.type === 'touchstart'
        ? e.originalEvent.touches[0].clientX
        : e.clientX;

      list.addClass('dragging');
    });

    $(document).on('mousemove touchmove', function (e) {
      if (!isDragging) return;

      moveX = (e.type === 'touchmove')
        ? e.originalEvent.touches[0].clientX - startX
        : e.clientX - startX;

      dragMove(moveX);
    });

    $(document).on('mouseup touchend', function () {
      if (!isDragging) return;

      isDragging = false;
      list.removeClass('dragging');

      if (moveX < -50 && current < items.length - visible) {
        current++;
      } else if (moveX > 50 && current > 0) {
        current--;
      }

      moveX = 0;
      moveSlide();
    });

    setSlide();

    $(window).on('resize', function () {
      setSlide();
    });
  });
});