// 객실 및 투숙객 정보 확인과 예약 저장
// 호텔·객실·날짜·인원 조건을 확인하고 선택한 객실과 예시 요금 표시
async function setupReservation(reserve) {
  const submit=reserve.querySelector('button[type="submit"]');
  const room=findRoom(stay.hotel,searchParams.get('room'));
  const ready=searchParams.get('hotel')===stay.hotel && validStay(stay) && room && Number.isInteger(room.price) && fitsParty(room,stay.guests);
  document.querySelector('#back-to-rooms').href=pageLink(roomFile,stay);
  if (ready) {
    const nights=(Date.parse(stay.departure)-Date.parse(stay.arrival))/86400000;
    const money=value=>'₩'+value.toLocaleString('ko-KR');
    const photo=document.querySelector('#reservation-photo');
    if (room.images[0]) {
      photo.src=room.images[0];
      photo.alt=room.name;
      photo.hidden=false;
    }
    document.querySelector('#reservation-hotel').textContent=chosenHotel.name;
    document.querySelector('#reservation-room-name').textContent=room.name;
    document.querySelector('#reservation-room').hidden=false;
    const stayDetails=[['투숙 날짜',stay.arrival+' – '+stay.departure],
      ['숙박',nights+'박 · 객실 1개 · '+stay.guests+'명']];
    if (room.bed) stayDetails.unshift(['침대',room.bed]);
    showSummary(document.querySelector('#reservation-summary'),stayDetails);
    showSummary(document.querySelector('#reservation-cost'),[
      ['1박 요금',money(room.price)],['숙박 요금 합계',money(room.price*nights)]
    ]);
    document.querySelector('#reservation-price').hidden=false;
    const {member}=await getAccount();
    if (!member) return redirectToLogin();
    // 일정 변경으로 들어온 경우 기존 예약의 투숙객 정보를 미리 채우기
    const previous=stay.edit ? (await memberReservations())?.find(item=>item.id===stay.edit && !item.cancelled) : null;
    if (stay.edit && !previous) throw new Error('변경할 수 있는 예약을 찾을 수 없습니다.');
    if (previous) {
      for (const [key,value] of Object.entries(previous.guest || {})) {
        const field=reserve.elements.namedItem(key);
        if (!field || value==null) continue;
        if (field.type==='checkbox') field.checked=field.value===value;
        else field.value=value;
      }
      reserve.querySelector('[type="submit"]').textContent='변경 저장';
    }
    submit.disabled=false;
    // 폼 정보와 객실 조건을 PHP에 보내고, 받은 예약 번호로 완료 화면 열기
    onForm('#reserve-form',async guest=>{
      const {id}=await accountPost('reserve',{...guest,hotel:stay.hotel,room:room.id,arrival:stay.arrival,departure:stay.departure,guests:stay.guests,id:stay.edit});
      location.assign(pageLink(completeFile,{id}));
      return true;
    });
  } else {
    reserve.hidden=true;
    const recover=document.querySelector('#reservation-recover');
    recover.href=pageLink(roomFile,stay);
    recover.hidden=false;
    document.querySelector('#reservation-summary').textContent='호텔, 날짜, 인원과 객실을 다시 선택하세요.';
  }
}
const reserve=document.querySelector('#reserve-form');
if (reserve) setupReservation(reserve).catch(error=>{
  reserve.querySelector('button[type="submit"]').disabled=true;
  showNotice(error);
});
