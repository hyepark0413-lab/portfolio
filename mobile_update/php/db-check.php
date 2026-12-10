<?php
declare(strict_types=1);

header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store');

if (!extension_loaded('mysqli')) {
    exit('DB_MYSQLI_MISSING');
}

$stage = 'LOAD';
try {
    require_once __DIR__ . '/db.php';

    $stage = 'CONFIG';
    $configPath = getenv('HYATT_DB_CONFIG') ?: __DIR__ . '/dbconn.php';
    if (!is_file($configPath) || !is_readable($configPath)) {
        exit('DB_CONFIG_UNREADABLE');
    }

    $stage = 'CONNECT';
    $connect = db();

    $stage = 'PREPARE';
    $query = $connect->prepare('SELECT 1 FROM hyatt_members WHERE username = ? LIMIT 0');

    $stage = 'EXECUTE';
    executeStatement($query, ['']);

    $stage = 'RESULT';
    $query->get_result();
    echo 'DB_OK';
} catch (mysqli_sql_exception $error) {
    // 접속 정보와 회원 정보 없이 실패한 단계와 오류 번호만 표시
    echo 'DB_' . $stage . '_ERROR_' . $error->getCode();
} catch (Throwable $error) {
    echo 'DB_' . $stage . '_' . get_class($error) . '_PHP_' . PHP_MAJOR_VERSION . '.' . PHP_MINOR_VERSION;
}
