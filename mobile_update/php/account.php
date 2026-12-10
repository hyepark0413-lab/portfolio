<?php
declare(strict_types=1);

require_once __DIR__ . '/common.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(array $data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function fail(string $message, int $status = 422): void
{
    respond(['error' => $message], $status);
}

function sessionMember(): int
{
    $id = (int) ($_SESSION['member_id'] ?? 0);
    if (!$id) {
        fail('계정에 로그인해 주세요.', 401);
    }
    return $id;
}

function validEmail(string $email): bool
{
    return strlen($email) <= 254 && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

function profileValues(array $fields): array
{
    $profile = [];
    foreach (['address', 'roomType', 'bedType', 'roomLocation', 'access'] as $key) {
        $profile[$key] = formValue($fields, $key);
        if (strlen($profile[$key]) > 600) {
            fail('프로필 입력 길이를 확인해 주세요.');
        }
    }
    foreach (['marketing', 'stayUpdates'] as $key) {
        $profile[$key] = isset($fields[$key]);
    }
    return $profile;
}

function encodeFields(array $fields): string
{
    return json_encode($fields, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
}

function stayDate(string $value): bool
{
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $value);
    return $date && $date->format('Y-m-d') === $value;
}

// 입력값과 객실 조건을 서버에서 한 번 더 확인
function reservationFields(array $fields): array
{
    $hotel = formValue($fields, 'hotel');
    $room = formValue($fields, 'room');
    $arrival = formValue($fields, 'arrival');
    $departure = formValue($fields, 'departure');
    $guests = (int) formValue($fields, 'guests');
    if (!stayDate($arrival) || !stayDate($departure) || $arrival < date('Y-m-d') || $departure <= $arrival ||
        !in_array(formValue($fields, 'guests'), ['1', '2', '3', '4'], true)) {
        fail('투숙 날짜와 인원을 확인해 주세요.');
    }

    // 화면과 같은 객실 목록에서 요금과 정원 확인
    $catalogueSource = file_get_contents(__DIR__ . '/../js/room-catalog.js');
    $prefix = 'const hotelRoomCatalog = ';
    $catalogueStart = $catalogueSource === false ? false : strpos($catalogueSource, $prefix);
    if ($catalogueStart === false) {
        throw new RuntimeException('객실 목록을 읽을 수 없습니다.');
    }
    $catalogueStart += strlen($prefix);
    $catalogue = json_decode(rtrim(substr($catalogueSource, $catalogueStart), ";\r\n"), true, 512, JSON_THROW_ON_ERROR);
    $selected = null;
    foreach ($catalogue[$hotel]['rooms'] ?? [] as $candidate) {
        if ($candidate['id'] === $room) {
            $selected = $candidate;
            break;
        }
    }
    if (!$selected || $guests > ($selected['capacity'] ?? 4)) {
        fail('호텔, 객실 또는 객실 정원을 확인해 주세요.');
    }

    $guest = [];
    $guestKeys = [
        'familyName', 'givenName', 'englishFamilyName', 'englishGivenName', 'dialCode', 'phone', 'email',
        'country', 'city', 'postalCode', 'address', 'addressDetail', 'extraBed', 'crib', 'earlyCheckin',
        'lateCheckout', 'visionAid', 'hearingAid', 'nearLift', 'requestDetail', 'memberNumber',
        'plannerNumber', 'agencyNumber',
    ];
    foreach ($guestKeys as $key) {
        $value = formValue($fields, $key);
        if (strlen($value) > 2000) {
            fail('투숙객 정보의 입력 길이를 확인해 주세요.');
        }
        $guest[$key] = $value;
    }
    if ($guest['familyName'] === '' || $guest['givenName'] === '' ||
        !preg_match('/^[+0-9() -]{6,30}$/D', $guest['phone']) || !validEmail($guest['email']) ||
        formValue($fields, 'confirmed') !== '1') {
        fail('투숙객 이름, 연락처, 이메일과 확인 항목을 확인해 주세요.');
    }
    return [$hotel, $room, $arrival, $departure, $guests, $selected['price'], encodeFields($guest)];
}

function reservationId(array $fields): string
{
    $id = formValue($fields, 'id');
    if (!preg_match('/^[1-9][0-9]{0,19}$/D', $id)) {
        fail('예약을 찾을 수 없습니다.', 404);
    }
    return $id;
}

$action = formValue($_GET, 'action');
$method = $_SERVER['REQUEST_METHOD'] ?? '';
try {
    // 현재 로그인한 회원의 정보와 폼 전송에 사용할 토큰 반환
    if ($method === 'GET' && $action === 'session') {
        $member = null;
        if (!empty($_SESSION['member_id'])) {
            $stmt = db()->prepare('SELECT display_name, email, profile_text FROM hyatt_members WHERE id = ?');
            executeStatement($stmt, [$_SESSION['member_id']]);
            $row = $stmt->get_result()->fetch_assoc();
            if ($row) {
                $member = [
                    'id' => (string) $_SESSION['member_id'],
                    'name' => $row['display_name'],
                    'email' => $row['email'],
                    'profile' => json_decode($row['profile_text'], true) ?: new stdClass(),
                ];
            } else {
                unset($_SESSION['member_id']);
            }
        }
        respond(['member' => $member, 'csrf' => csrfToken()]);
    }

    // 로그인한 회원 ID로 그 회원의 예약만 조회
    if ($method === 'GET' && $action === 'reservations') {
        $member = sessionMember();
        $stmt = db()->prepare('SELECT id, hotel, room, arrival, departure, guests, nightly_price, guest_text, cancelled_at FROM hyatt_reservations WHERE member_id = ? ORDER BY arrival DESC, id DESC');
        executeStatement($stmt, [$member]);
        $items = [];
        foreach ($stmt->get_result() as $row) {
            $items[] = [
                'id' => (string) $row['id'], 'kind' => 'stay', 'hotel' => $row['hotel'], 'room' => $row['room'],
                'arrival' => $row['arrival'], 'departure' => $row['departure'], 'guests' => (int) $row['guests'],
                'nightlyPrice' => (int) $row['nightly_price'], 'guest' => json_decode($row['guest_text'], true),
                'cancelled' => $row['cancelled_at'] !== null,
            ];
        }
        respond(['reservations' => $items]);
    }

    if ($method !== 'POST') {
        header('Allow: POST');
        fail('지원하지 않는 요청입니다.', 405);
    }
    if (!hash_equals(csrfToken(), formValue($_POST, 'csrf'))) {
        fail('페이지를 새로고침하고 다시 시도해 주세요.', 403);
    }

    // 가입 입력값 확인 후 비밀번호를 해시로 저장
    if ($action === 'signup') {
        $name = formValue($_POST, 'name');
        $username = formValue($_POST, 'username');
        $email = formValue($_POST, 'email');
        $password = passwordValue('password');
        if ($name === '' || strlen($name) > 80 || !preg_match('/^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]{6,12}$/D', $username) ||
            !validEmail($email) || !preg_match('/^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{4,15}$/uD', $password) ||
            !preg_match('/^[0-9]{11}$/D', formValue($_POST, 'phone')) || formValue($_POST, 'address') === '' ||
            strpos($password, chr(0)) !== false || $password !== passwordValue('confirm') ||
            formValue($_POST, 'consent') !== '1') {
            fail('이름, 아이디, 이메일, 비밀번호, 전화번호, 주소 및 필수 동의를 확인해 주세요.');
        }
        $stmt = db()->prepare('INSERT INTO hyatt_members (username, email, password_hash, display_name, profile_text) VALUES (?, ?, ?, ?, ?)');
        executeStatement($stmt, [$username, $email, password_hash($password, PASSWORD_DEFAULT), $name, encodeFields(profileValues($_POST))]);
        respond(['ok' => true], 201);
    }

    // 아이디나 이메일로 회원을 찾고, 비밀번호가 맞으면 로그인 세션 발급
    if ($action === 'login') {
        $identity = formValue($_POST, 'identity');
        $password = passwordValue('password');
        $attempts = $_SESSION['login_attempts'] ?? ['count' => 0, 'until' => 0];
        if ($attempts['until'] <= time()) {
            $attempts = ['count' => 0, 'until' => time() + 300];
        }
        if ($attempts['count'] >= 8) {
            fail('잠시 후 다시 시도해 주세요.', 429);
        }
        $column = strpos($identity, '@') === false ? 'username' : 'email';
        $stmt = db()->prepare("SELECT id, password_hash FROM hyatt_members WHERE $column = ?");
        executeStatement($stmt, [$identity]);
        $member = $stmt->get_result()->fetch_assoc();
        if (!$member || strlen($password) > 72 || !password_verify($password, $member['password_hash'])) {
            $attempts['count']++;
            $_SESSION['login_attempts'] = $attempts;
            fail('아이디, 이메일 또는 비밀번호를 확인해 주세요.', 401);
        }
        session_regenerate_id(true);
        $_SESSION = ['member_id' => (int) $member['id']];
        respond(['ok' => true]);
    }

    if ($action === 'logout') {
        $_SESSION = [];
        session_regenerate_id(true);
        respond(['ok' => true]);
    }

    $member = sessionMember();
    if ($action === 'profile') {
        $name = formValue($_POST, 'nickname');
        $email = formValue($_POST, 'email');
        if ($name === '' || strlen($name) > 80 || !validEmail($email)) {
            fail('이름과 이메일을 확인해 주세요.');
        }
        $stmt = db()->prepare('UPDATE hyatt_members SET display_name = ?, email = ?, profile_text = ? WHERE id = ?');
        executeStatement($stmt, [$name, $email, encodeFields(profileValues($_POST)), $member]);
        respond(['ok' => true]);
    }

    // 예약 번호가 없으면 새로 저장하고, 있으면 기존 예약 변경
    if ($action === 'reserve') {
        $values = reservationFields($_POST);
        // 같은 회원의 중복 예약을 막기 위해 예약 조건으로 키 생성
        $activeKey = hash('sha256', encodeFields(array_merge([$member], array_slice($values, 0, 5))));
        $id = formValue($_POST, 'id');
        if ($id === '') {
            $stmt = db()->prepare('INSERT INTO hyatt_reservations (hotel, room, arrival, departure, guests, nightly_price, guest_text, active_key, member_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
            executeStatement($stmt, array_merge($values, [$activeKey, $member]));
            respond(['id' => (string) db()->insert_id], 201);
        }

        $id = reservationId($_POST);
        $stmt = db()->prepare('UPDATE hyatt_reservations SET hotel = ?, room = ?, arrival = ?, departure = ?, guests = ?, nightly_price = ?, guest_text = ?, active_key = ? WHERE member_id = ? AND id = ? AND cancelled_at IS NULL AND arrival >= ?');
        executeStatement($stmt, array_merge($values, [$activeKey, $member, $id, date('Y-m-d')]));
        if (!$stmt->affected_rows) {
            $check = db()->prepare('SELECT 1 FROM hyatt_reservations WHERE member_id = ? AND id = ? AND active_key = ? AND cancelled_at IS NULL AND arrival >= ?');
            executeStatement($check, [$member, $id, $activeKey, date('Y-m-d')]);
            if (!$check->get_result()->fetch_row()) {
                fail('변경할 수 있는 예약을 찾을 수 없습니다.', 404);
            }
        }
        respond(['id' => $id]);
    }

    // 내 예약의 취소 시간을 기록하고 중복 예약 검사에 쓰던 키 비우기
    if ($action === 'cancel') {
        $stmt = db()->prepare('UPDATE hyatt_reservations SET cancelled_at = CURRENT_TIMESTAMP, active_key = NULL WHERE member_id = ? AND id = ? AND cancelled_at IS NULL AND arrival >= ?');
        executeStatement($stmt, [$member, reservationId($_POST), date('Y-m-d')]);
        if (!$stmt->affected_rows) {
            fail('취소할 수 있는 예약을 찾을 수 없습니다.', 404);
        }
        respond(['ok' => true]);
    }
    fail('요청을 찾을 수 없습니다.', 404);
} catch (mysqli_sql_exception $error) {
    if (duplicateKey($error)) {
        fail($action === 'reserve' ? '같은 조건의 예약이 이미 있습니다.' : '이미 사용 중인 아이디 또는 이메일입니다.', 409);
    }
    reportDbError($error);
    fail('데이터베이스에 연결하거나 요청을 저장할 수 없습니다.', 503);
} catch (Throwable $error) {
    reportDbError($error);
    fail('요청을 처리할 수 없습니다. 서버의 PHP 및 DB 설정을 확인해 주세요.', 503);
}
