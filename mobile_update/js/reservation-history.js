// 회원 예약 내역 조회, 변경, 취소
async function setupBookings(bookingList) {
  const reservations=await memberReservations();
  if (!reservations) return;
  const {member}=await getAccount();
  const cancel=document.querySelector('#cancel-booking');
  let selectedBooking;
  // 객실 예약과 체험 기록을 모아 예정·지난 투숙·체험 영역에 표시
  function renderBookings() {
    const current=[...reservations,...browserActivities(member)];
    const past=document.querySelector('#past-bookings');
    const activities=document.querySelector('#well-bookings');
    const cancelled=document.querySelector('#cancelled-bookings');
    let upcomingCount=0;
    [bookingList,past,cancelled,activities].forEach(list=>list.replaceChildren());
    current.forEach(item=>{
      const card=document.createElement('article');
      card.className='account-booking';
      const stayBooking=item.kind==='stay';
      const state=stayBooking?stayStatus(item):null;
      const fields=new Map(bookingSummary(item));
      const heading=document.createElement('div');
      heading.className='booking-heading';
      const title=document.createElement(stayBooking?'h4':'h3');
      title.textContent=fields.get(stayBooking?'호텔':'프로그램');
      heading.append(title);
      if (item.cancelled || state==='current') {
        const status=document.createElement('span');
        status.className='booking-cancelled';
        status.textContent=item.cancelled?'취소됨':'투숙 중';
        heading.append(status);
      }
      card.append(heading);

      if (stayBooking && fields.get('객실')) {
        const room=document.createElement('p');
        room.className='booking-room';
        room.textContent=fields.get('객실');
        card.append(room);
      }

      const facts=document.createElement('dl');
      facts.className='booking-facts';
      const primary=stayBooking?['체크인','체크아웃','인원']:['날짜','시작 시간','인원'];
      for (const key of primary) {
        const value=fields.get(key);
        if (!value) continue;
        const fact=document.createElement('div');
        const label=document.createElement('dt');
        const content=document.createElement('dd');
        label.textContent=key;
        content.textContent=value;
        fact.append(label,content);
        facts.append(fact);
      }
      card.append(facts);

      // 예약 내역에서 날짜와 인원부터 보고, 투숙객 정보와 요청사항은 필요할 때 펼치기
      const secondary=[...fields].filter(([key,value])=>value && !['호텔','객실','프로그램',...primary].includes(key));
      if (secondary.length) {
        const details=document.createElement('details');
        details.className='booking-details';
        const summary=document.createElement('summary');
        summary.textContent='예약 상세';
        const info=document.createElement('dl');
        info.className='stay-summary';
        showSummary(info,secondary.map(([key,value])=>[key==='저장한 1박 예시 요금'?'1박 참고 요금':key,value]));
        details.append(summary,info);
        card.append(details);
      }

      if (!item.cancelled && (stayBooking ? item.arrival>=today() : item.date>=today())) {
        const actions=document.createElement('div');
        actions.className='booking-actions';
        if (stayBooking) {
          const edit=document.createElement('a');
          edit.textContent='일정 변경';
          edit.href=pageLink(roomFile,{hotel:item.hotel,arrival:item.arrival,departure:item.departure,guests:item.guests,edit:item.id});
          actions.append(edit);
        }
        const button=document.createElement('button');
        button.type='button';
        button.textContent='예약 취소';
        // 어떤 예약을 취소할지 기억해 두고 확인 창 열기
        button.addEventListener('click',()=>{selectedBooking=item;cancel.returnValue='';cancel.showModal();});
        actions.append(button);
        card.append(actions);
      }
      if (state==='upcoming' || state==='current') upcomingCount++;
      const target=stayBooking?({past,cancelled,current:bookingList,upcoming:bookingList})[state]:activities;
      target.append(card);
    });
    if (!past.children.length) past.textContent='지난 투숙 내역이 없습니다.';
    if (!activities.children.length) activities.textContent='저장된 체험 일정이 없습니다.';
    cancelled.parentElement.hidden=!cancelled.children.length;
    document.querySelector('#booking-status').textContent=upcomingCount?upcomingCount+'건':'예정된 객실 예약이 없습니다.';
  }
  // 사용자가 확인한 경우에만 예약 취소 요청
  cancel.addEventListener('close',async ()=>{
    if (cancel.returnValue!=='cancel') return;
    try {
      const item=selectedBooking;
      const {id}=item;
      if (item.kind==='stay') {
        await accountPost('cancel',{id});
        item.cancelled=true;
      } else {
        writeLocal('bookings',readLocal('bookings',[]).map(item=>item.id===id && item.kind==='wellness' && item.owner===activityOwner(member) ? {...item,cancelled:true} : item));
      }
      renderBookings();
    } catch (error) {
      showNotice(error);
    }
  });
  renderBookings();
}
const bookingList=document.querySelector('#booking-list');
if (bookingList) setupBookings(bookingList).catch(error=>{
  showNotice(error);
});
