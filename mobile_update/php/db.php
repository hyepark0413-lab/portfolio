<?php
declare(strict_types=1);

function db(): mysqli
{
    // 한 번 연결한 DB는 같은 요청 안에서 다시 사용
    static $connect = null;
    if ($connect === null) {
        // 같은 php 폴더에 있는 dbconn.php 불러오기
        $path = getenv('HYATT_DB_CONFIG') ?: __DIR__ . '/dbconn.php';
        if (!is_file($path)) {
            throw new RuntimeException('DB 설정 파일이 없습니다.');
        }
        $connect = require $path;
    }
    return $connect;
}

// PHP 7.4에서는 값을 먼저 연결한 뒤 execute() 호출
function executeStatement(mysqli_stmt $statement, array $values): void
{
    $statement->bind_param(str_repeat('s', count($values)), ...$values);
    $statement->execute();
}
