(() => {
  // 탭 화살표 이동과 스파·골프 패널 전환
  const tabs = [...document.querySelectorAll('.experience-tabs [role="tab"]')];
  function selectTab(index) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(index));
    tab.addEventListener('keydown', event => {
      const offsets = {ArrowLeft: -1, ArrowRight: 1};
      if (!(event.key in offsets) && event.key !== 'Home' && event.key !== 'End') return;
      event.preventDefault();
      let next = (index + offsets[event.key] + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      selectTab(next);
      tabs[next].focus();
    });
  });

  // 선택한 항목만 비교표에 표시
  const comparison = document.querySelector('.experience-essential');
  if (comparison) {
    const checks = [...comparison.querySelectorAll('.comparison-controls input')];
    const table = comparison.querySelector('table');
    comparison.addEventListener('change', () => {
      const selected = checks.filter(check => check.checked);
      for (const check of checks) {
        table.querySelector('[data-compare="' + check.value + '"]').hidden = !check.checked;
      }
      table.hidden = selected.length === 0;
      comparison.querySelector('.experience-status').textContent = selected.length
        ? '비교 항목 ' + selected.length + '개'
        : '비교할 항목을 하나 이상 선택해 주세요.';
    });
  }

  // 명소를 바꾸면 사진과 위치 안내를 함께 전환
  const places = document.querySelector('#explore-place');
  if (places) {
    const panels = [...document.querySelectorAll('[data-place]')];
    places.addEventListener('change', () => {
      for (const panel of panels) panel.hidden = panel.dataset.place !== places.value;
      places.parentElement.querySelector('.experience-status').textContent =
        places.selectedOptions[0].textContent + ' 표시 중';
    });
  }

  // 여행 유형에 해당하는 리조트 카드만 표시
  const inclusive = document.querySelector('.experience-inc');
  if (inclusive) {
    const buttons = [...inclusive.querySelectorAll('[data-travel]')];
    const cards = [...inclusive.querySelectorAll('[data-resort]')];
    for (const button of buttons) {
      button.addEventListener('click', () => {
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
        for (const card of cards) {
          card.hidden = button.dataset.travel !== 'all' && card.dataset.resort !== button.dataset.travel;
        }
        inclusive.querySelector('.experience-status').textContent =
          cards.filter(card => !card.hidden).length + '곳 표시';
      });
    }
  }
})();
