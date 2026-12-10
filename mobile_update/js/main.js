(() => {
  // 여행지 검색과 숙박 일정 입력
  const searchPopup = document.querySelector('#stay-search');
  const destination = document.querySelector('#home-destination');
  const stayForm = document.querySelector('#home-stay-form');
  const stayFields = stayForm.elements;

  document.querySelector('.search_tab').addEventListener('click', () => searchPopup.showModal());
  stayFields.arrival.min = today();

  function updateCheckout() {
    const firstNight = stayFields.arrival.value || today();
    stayFields.departure.min = followingDay(firstNight);
    stayFields.departure.setCustomValidity(
      stayFields.departure.value && stayFields.departure.value <= firstNight
        ? '체크아웃은 체크인 이후 날짜를 선택해 주세요.'
        : ''
    );
  }

  stayForm.addEventListener('submit', () => { stayFields.q.value = destination.value.trim(); });
  stayFields.arrival.addEventListener('input', updateCheckout);
  stayFields.departure.addEventListener('input', updateCheckout);
  updateCheckout();

  // 배너가 끝나면 상단 헤더를 표시
  const banner = document.querySelector('.banner');
  const secondHeader = document.querySelector('.second');

  function updateHeader() {
    secondHeader.classList.toggle('is-visible', banner.getBoundingClientRect().bottom <= 0);
  }

  window.addEventListener('scroll', updateHeader, {passive: true});
  window.addEventListener('resize', updateHeader);
  window.addEventListener('pageshow', updateHeader);
  updateHeader();
  secondHeader.hidden = false;

  // 슬로건으로 이동
  const scrollMotion = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelector('.hero-next').addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelector('#home-story').scrollIntoView({behavior: scrollMotion.matches ? 'instant' : 'smooth'});
  });

  // 누른 사진과 가운데 사진의 자리 바꾸기
  const moments = document.querySelector('.insta ul');
  moments.addEventListener('click', (event) => {
    const selected = event.target.closest('li');
    const active = moments.querySelector('.active');
    if (!selected || selected === active) return;
    active.className = selected.className;
    selected.className = 'active';
  });
})();
