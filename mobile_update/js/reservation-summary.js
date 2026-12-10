// 예약 완료 화면과 예약 내역의 공통 표시 항목
// 화면에서 이름과 값을 한 줄씩 표시할 수 있도록 항목 목록으로 정리
function bookingSummary(item) {
  if (item.kind==='wellness') {
    const details=[['프로그램',item.program],['날짜',item.date]];
    if (item.startTime) details.push(['시작 시간',item.startTime]);
    details.push(['인원',item.guests+'명']);
    return details;
  }
  const entries=[['호텔',hotels.find(hotel=>hotel.id===item.hotel)?.name || '호텔'],['객실',findRoom(item.hotel,item.room)?.name],['체크인',item.arrival],['체크아웃',item.departure],['인원',item.guests+'명']];
  if (Number.isInteger(item.nightlyPrice)) entries.push(['저장한 1박 예시 요금','₩'+item.nightlyPrice.toLocaleString('ko-KR')]);
  const guest=item.guest || {};
  const fields=[
    ['투숙객',[guest.familyName,guest.givenName].filter(Boolean).join(' ')],
    ['영문 이름',[guest.englishGivenName,guest.englishFamilyName].filter(Boolean).join(' ')],
    ['전화번호',guest.phone ? [guest.dialCode,guest.phone].filter(Boolean).join(' ') : ''],
    ['이메일',guest.email],
    ['주소',[guest.country,guest.city,guest.postalCode,guest.address,guest.addressDetail].filter(Boolean).join(' ')],
    ['요청사항',[item.request==='없음'?'':item.request,guest.extraBed,guest.crib,guest.earlyCheckin,guest.lateCheckout,guest.visionAid,guest.hearingAid,guest.nearLift].filter(Boolean).join(' · ') || '없음'],
    ['추가 요청',guest.requestDetail],
    ['회원 번호',guest.memberNumber],['여행사 ID',guest.plannerNumber],['여행사 회원 번호',guest.agencyNumber]
  ];
  return [...entries,...fields.filter(([,value])=>value)];
}
