$(function () {
  function resetParticipantNumbers() {
    $('.participant-item').each(function (index) {
      const num = index + 1;

      $(this).find('p').first().find('span').text(`참가자 #${num}`);

      if (num === 1) {
        $(this).find('p').first().text(`참가자 #${num}`);
      }
    });
  }

  $('.add-participant').on('click', function () {
    const participantCount = $('.participant-item').length + 1;

    const participantHtml = `
      <div class="participant-item">
        <p class="participant-title">
          <span>참가자 #${participantCount}</span>
          <img src="img/icon_minus.png" alt="참가자 삭제" class="remove-participant">
        </p>
        <ul>
          <li>
            <label for="name${participantCount}"><small>*</small>성명</label>
            <input type="text" id="name${participantCount}">
          </li>
          <li>
            <label for="require${participantCount}">요청사항</label>
            <input type="text" id="require${participantCount}">
          </li>
        </ul>
      </div>
    `;

    $('.participant-item').last().after(participantHtml);
  });

  $(document).on('click', '.remove-participant', function () {
    $(this).closest('.participant-item').remove();
    resetParticipantNumbers();
  });

  $('.participant .btn2').on('click', function (e) {
    e.preventDefault();
    alert('예약에 추가되었습니다.');
  });
});