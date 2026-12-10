/* Scroll position drives both section navigation and project shortcuts. */
(() => {
  const sections = [...document.querySelectorAll('main > section[id]')];
  const sectionLinks = [...document.querySelectorAll('.categ a')];
  const projects = [...document.querySelectorAll('.work[id]')];
  const projectLinks = [...document.querySelectorAll('.project-jump a')];
  const jump = document.querySelector('.project-jump');
  function mark(links, id) {
    links.forEach(link => {
      const active = link.hash === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function current(items, offset) {
    let active = items[0];
    items.forEach(item => { if (item.getBoundingClientRect().top <= offset) active = item; });
    return active;
  }
  let scheduled = false;
  let selectedSection = null;
  function update() {
    scheduled = false;
    let section = current(sections, Math.min(180, innerHeight * .25));
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) section = sections.at(-1);
    mark(sectionLinks, selectedSection || section.id);
    mark(projectLinks, current(projects, (jump?.offsetHeight || 0) + 48).id);
  }
  function schedule() { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } }
  sectionLinks.forEach(link => link.addEventListener('click', () => {
    selectedSection = link.hash.slice(1);
    mark(sectionLinks, selectedSection);
  }));
  // Preserve the clicked destination when the short final sections share a viewport.
  function resumeTracking() { selectedSection = null; schedule(); }
  addEventListener('wheel', resumeTracking, { passive: true });
  addEventListener('touchstart', resumeTracking, { passive: true });
  addEventListener('pointerdown', event => { if (!event.target.closest('.categ')) resumeTracking(); });
  addEventListener('keydown', event => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) resumeTracking();
  });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('load', schedule);
  document.fonts?.ready.then(schedule);
  update();
})();

// 좁은 창으로 열어 둔 PC에서도 기기 프레임을 유지합니다.
const hyattCard = document.querySelector("#project-hyatt");
const isPhone = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600;
if (hyattCard && isPhone) {
  hyattCard.querySelectorAll(".work-image, .work-site").forEach(link => {
    link.href = hyattCard.dataset.phoneHref;
  });
}
