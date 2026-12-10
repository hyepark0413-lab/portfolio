<?php
declare(strict_types=1);

if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    http_response_code(404);
    exit;
}

// 순서대로 DB 호스트, 아이디, 비밀번호, DB 이름
$host = getenv('HYATT_DB_HOST') ?: 'localhost';
$username = getenv('HYATT_DB_USER') ?: '';
$password = getenv('HYATT_DB_PASSWORD') ?: '';
$database = getenv('HYATT_DB_NAME') ?: '';

// 연결 오류는 예외로 넘기고, 연결 후에는 한글을 위해 utf8mb4 지정
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
$connect = mysqli_connect($host, $username, $password, $database);
mysqli_set_charset($connect, 'utf8mb4');

return $connect;
