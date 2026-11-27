$(function () {
  const $visitorModal = $('.visitor_pin_modal');
  const $deliveryModal = $('.delivery_pin');
  let deliveryPin = '886245';
  let deliveryPinBeforeEdit = deliveryPin;

  function activateWithKeyboard($elements) {
    $elements.on('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        $(this).trigger('click');
      }
    });
  }

  function openModal(type) {
    const $modal = type === 'delivery' ? $deliveryModal : $visitorModal;
    $modal.addClass('is-open').attr('aria-hidden', 'false');
    $modal.find('input, button, [tabindex="0"]').first().trigger('focus');
  }

  function closeModal($modal) {
    if ($modal.hasClass('delivery_pin') && $modal.hasClass('is-editing')) {
      deliveryPin = deliveryPinBeforeEdit;
      renderDeliveryPin(deliveryPin);
      finishDeliveryPinEdit();
    }
    $modal.removeClass('is-open').attr('aria-hidden', 'true');
    $modal.find('.input-error').removeClass('input-error');
  }

  function setPinStatus(type, active, label) {
    const $status = $('.pin_setting[data-pin-type="' + type + '"] .js-pin-status');
    const $arrow = $status.find('img').detach();

    $status
      .text(active ? (label || 'Active') : 'None Active')
      .toggleClass('is-active', active)
      .toggleClass('is-inactive', !active)
      .append($arrow);
  }

  // Camera Actions: 각 기능을 독립적으로 켜고 끈다.
  $('.action_function li').on('click', function () {
    const active = !$(this).hasClass('is-active');
    $(this).toggleClass('is-active', active).attr('aria-pressed', String(active));
  });

  // Auto Lock: 30초와 60초를 순환한다.
  $('.js-auto-lock').on('click', function () {
    $(this).text($.trim($(this).text()) === '30 sec' ? '60 sec' : '30 sec');
  });

  // Entry Alert: On/Off 토글.
  $('.js-entry-alert').on('click', function () {
    const isOn = $.trim($(this).text()) === 'On';
    $(this).text(isOn ? 'Off' : 'On').toggleClass('is-off', isOn);
  });

  // PIN 이름을 누르면 해당 모달을 연다.
  $('.js-pin-open').on('click', function () {
    openModal($(this).closest('.pin_setting').data('pin-type'));
  });

  // 상태 글씨는 빠른 활성/비활성 토글. 비활성 상태에서 이름을 누르면 설정 가능.
  $('.js-pin-status').on('click', function () {
    const $setting = $(this).closest('.pin_setting');
    const type = $setting.data('pin-type');
    const current = $.trim($(this).clone().children().remove().end().text());

    if (type === 'visitor') {
      const nextVisitorStatus = {
        'None Active': 'One-time',
        'One-time': 'Multiple',
        'Multiple': 'None Active'
      }[current] || 'None Active';

      setPinStatus('visitor', nextVisitorStatus !== 'None Active', nextVisitorStatus);
      return;
    }

    setPinStatus('delivery', !$(this).hasClass('is-active'), 'One-time');
  });

  // Visitor PIN의 사용 횟수 선택.
  $visitorModal.find('.usage_btn button').on('click', function () {
    $(this).addClass('usage_active').siblings().removeClass('usage_active');
  });

  // Cancel은 값을 적용하지 않고 닫는다.
  $('.visitor_pin .cancel_btn').on('click', function () {
    const $modal = $(this).closest('.visitor_pin');

    if ($modal.hasClass('delivery_pin') && $modal.hasClass('is-editing')) {
      deliveryPin = deliveryPinBeforeEdit;
      renderDeliveryPin(deliveryPin);
      finishDeliveryPinEdit();
    }
    closeModal($modal);
  });

  // Visitor PIN 생성: 필수 입력을 확인한 뒤 상태에 반영한다.
  $visitorModal.find('.create_btn').on('click', function () {
    let valid = true;
    const from = $visitorModal.find('[name="from_time"]').val();
    const until = $visitorModal.find('[name="until_time"]').val();

    $visitorModal.find('input[required]').each(function () {
      const empty = !$(this).val();
      $(this).toggleClass('input-error', empty);
      if (empty) valid = false;
    });

    if (from && until && from >= until) {
      $visitorModal.find('[name="from_time"], [name="until_time"]').addClass('input-error');
      valid = false;
    }

    if (!valid) return;

    const usage = $visitorModal.find('.usage_btn .usage_active').text();
    setPinStatus('visitor', true, usage === 'Multiple' ? 'Multiple' : 'One-time');
    closeModal($visitorModal);
  });

  function renderDeliveryPin(value) {
    const digits = String(value).replace(/\D/g, '').slice(0, 6);
    $deliveryModal.find('.num_box li').each(function (index) {
      $(this).text(digits[index] || '–');
    });
    $deliveryModal.find('.pin_done').prop('disabled', digits.length !== 6);
  }

  function startDeliveryPinEdit() {
    if ($deliveryModal.hasClass('is-editing')) return;
    deliveryPinBeforeEdit = deliveryPin;
    deliveryPin = '';
    $deliveryModal.addClass('is-editing');
    $deliveryModal.find('.pin_keypad').attr('aria-hidden', 'false');
    renderDeliveryPin(deliveryPin);
  }

  function finishDeliveryPinEdit() {
    $deliveryModal.removeClass('is-editing');
    $deliveryModal.find('.pin_keypad').attr('aria-hidden', 'true');
  }

  $deliveryModal.find('.num_box').on('click', startDeliveryPinEdit);

  $deliveryModal.find('.pin_keypad [data-number]').on('click', function () {
    if (deliveryPin.length >= 6) return;
    deliveryPin += String($(this).data('number'));
    renderDeliveryPin(deliveryPin);
  });

  $deliveryModal.find('.pin_delete').on('click', function () {
    deliveryPin = deliveryPin.slice(0, -1);
    renderDeliveryPin(deliveryPin);
  });

  $deliveryModal.find('.pin_clear').on('click', function () {
    deliveryPin = '';
    renderDeliveryPin(deliveryPin);
  });

  $deliveryModal.find('.pin_done').on('click', function () {
    if (deliveryPin.length !== 6) return;
    finishDeliveryPinEdit();
  });

  // Share PIN: 편집 중인 번호를 확정하고 Delivery 상태에 적용한다.
  $deliveryModal.find('.create_btn').on('click', function () {
    if ($deliveryModal.hasClass('is-editing') && deliveryPin.length !== 6) {
      return;
    }

    finishDeliveryPinEdit();
    setPinStatus('delivery', true, 'One-time');
    closeModal($deliveryModal);
  });

  // 문 버튼은 현재 상태와 반대 동작을 보여 준다.
  $('.door_toggle').on('click', function () {
    const $button = $(this);
    const doorIsUnlocked = !$button.hasClass('needs-lock');

    $button.toggleClass('needs-lock', doorIsUnlocked)
      .attr('aria-pressed', String(doorIsUnlocked));
    $button.find('span').text(doorIsUnlocked ? 'Lock Front Door' : 'Unlock Front Door');
    $button.find('img').attr({
      src: doorIsUnlocked ? 'img/icon_security_lock.png' : 'img/icon_security_unlock.png',
      alt: doorIsUnlocked ? '문 잠그기' : '문 열기'
    });
  });

  // 오버레이 배경 클릭 및 ESC로 닫기.
  $('.visitor_pin').on('click', function (event) {
    if (event.target === this) closeModal($(this));
  });

  $(document).on('keydown', function (event) {
    if (event.key === 'Escape') closeModal($('.visitor_pin.is-open'));
  });

  activateWithKeyboard($('.action_function li, .js-auto-lock, .js-entry-alert, .js-pin-open, .js-pin-status, .num_box'));
});
