<?php
 $database = getenv('SEOUL_VINYL_DB_NAME') ?: '';
 $connect=mysqli_connect(
        getenv('SEOUL_VINYL_DB_HOST') ?: 'localhost',
        getenv('SEOUL_VINYL_DB_USER') ?: '',
        getenv('SEOUL_VINYL_DB_PASSWORD') ?: '',
        $database
    ) or
        die( "SQL server에 연결할 수 없습니다.");

    mysqli_select_db($connect, $database);
//localhost, username,pw,dbname
?>