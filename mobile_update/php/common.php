<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

date_default_timezone_set('Asia/Seoul');
$scriptDirectory = dirname(str_replace('\\', '/', $_SERVER['SCRIPT_NAME'] ?? '/'));
$isAction = realpath(dirname($_SERVER['SCRIPT_FILENAME'] ?? '')) === __DIR__;
$appBase = rtrim($isAction ? dirname($scriptDirectory) : $scriptDirectory, '/');
// 회원 로그인 상태를 유지할 세션 시작
session_name('hyatt_session');
session_start([
    'use_strict_mode' => 1,
    'use_only_cookies' => 1,
    'cookie_path' => $appBase . '/',
    'cookie_httponly' => 1,
    'cookie_secure' => !empty($_SERVER['HTTPS']) && strtolower($_SERVER['HTTPS']) !== 'off',
    'cookie_samesite' => 'Lax',
]);

function e($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function pageUrl(string $page, array $query = []): string
{
    return $page . ($query ? '?' . http_build_query($query) : '');
}

function redirectTo(string $page): void
{
    global $appBase;
    header('Location: ' . $appBase . '/' . $page, true, 303);
    exit;
}

// 일반 폼 값은 앞뒤 공백 제거, 비밀번호는 아래 함수에서 원래 입력값 사용
function formValue(array $input, string $key): string
{
    return isset($input[$key]) && is_string($input[$key]) ? trim($input[$key]) : '';
}

function passwordValue(string $key): string
{
    return isset($_POST[$key]) && is_string($_POST[$key]) ? $_POST[$key] : '';
}

// 폼 요청에 사용할 CSRF 토큰 발급
function csrfToken(): string
{
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function requirePost(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        http_response_code(405);
        exit('POST 요청만 사용할 수 있습니다.');
    }
    if (!hash_equals(csrfToken(), formValue($_POST, 'csrf'))) {
        http_response_code(403);
        exit('페이지를 새로고침하고 다시 시도해 주세요.');
    }
}

function setMessage(string $key, string $message): void
{
    $_SESSION['messages'][$key] = $message;
}

function takeMessage(string $key): string
{
    $message = $_SESSION['messages'][$key] ?? '';
    unset($_SESSION['messages'][$key]);
    return $message;
}

function memberId(string $returnTo = 'mobile_mypage.php'): int
{
    if (empty($_SESSION['member_id'])) {
        // 로그인 전 보던 화면 주소는 서버에서 정한 값만 세션에 보관
        $_SESSION['after_login'] = $returnTo;
        redirectTo('mobile_login.php');
    }
    return (int) $_SESSION['member_id'];
}

function memberDetails(int $id): array
{
    $query = db()->prepare('SELECT id, username, email, display_name, profile_text FROM hyatt_members WHERE id = ?');
    executeStatement($query, [$id]);
    $member = $query->get_result()->fetch_assoc();
    if (!$member) {
        unset($_SESSION['member_id']);
        redirectTo('mobile_login.php');
    }
    return $member;
}

function reportDbError(Throwable $error): void
{
    error_log('Hyatt DB: ' . get_class($error) . ' (' . $error->getCode() . ')');
}

function duplicateKey(mysqli_sql_exception $error): bool
{
    return $error->getCode() === 1062;
}
