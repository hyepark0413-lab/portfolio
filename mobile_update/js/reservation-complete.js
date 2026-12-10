// 예약 또는 체험 저장 결과 표시
async function showConfirmation(confirmation) {
  const id=searchParams.get('id');
  // 체험은 브라우저에 저장된 일정에서, 객실 예약은 회원 예약 목록에서 찾기
  const activity=searchParams.get('kind')==='wellness' || (id && !/^[1-9][0-9]{0,19}$/.test(id));
  const items=activity ? browserActivities((await getAccount()).member) : await memberReservations();
  if (!items) return;
  const item=items.find(record=>record.id===id);
  const heading=document.querySelector('#confirmation-title');
  heading.textContent=item ? (item.cancelled?'예약 취소':activity?'체험 일정 저장':'예약 완료') : '예약 확인';
  document.querySelector('#confirmation-status').textContent=item ? (item.cancelled?'취소된 예약입니다.':'일정이 저장되었습니다.') : '저장된 일정을 찾을 수 없습니다.';
  if (item) showSummary(confirmation,bookingSummary(item));
}
const confirmation=document.querySelector('#confirmation');
if (confirmation) showConfirmation(confirmation).catch(error=>{
  showNotice(error);
});
