<?php
function notice_setting(string $key): string
{
    $value = getenv($key);
    if ($value !== false && $value !== '') return $value;

    static $settings;
    if ($settings === null) {
        $settings = [];
        $root = $_SERVER['DOCUMENT_ROOT'] ?? '';
        if ($root !== '' && PHP_SAPI !== 'cli-server') {
            $parent = dirname(rtrim($root, "/\\"));
            $path = $parent . '/godiva_notice_settings.php';
            if (is_readable($path)) {
                $loaded = require $path;
                if (is_array($loaded)) $settings = $loaded;
            }
        }
    }
    return is_string($settings[$key] ?? null) ? $settings[$key] : '';
}

// 공지 목록과 상세에서 같이 쓰는 데이터와 화면 함수
function notice_db(): mysqli
{
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
    $db = new mysqli(notice_setting('GODIVA_NOTICE_DB_HOST'), notice_setting('GODIVA_NOTICE_DB_USER'), notice_setting('GODIVA_NOTICE_DB_PASSWORD'), notice_setting('GODIVA_NOTICE_DB_NAME'));
    $db->set_charset('utf8mb4');
    return $db;
}

function notice_local_directory(): string
{
    return getenv('GODIVA_NOTICE_LOCAL_DIR') ?: dirname(__DIR__, 2) . '/.godiva-notices';
}

function notice_is_loopback(): bool
{
    return PHP_SAPI === 'cli-server'
        && in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)
        && preg_match('/^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i', $_SERVER['HTTP_HOST'] ?? '');
}

// 로컬에서만 저장 파일을 쓰고, PHP 공개 폴더 밖에 보관
function notice_local_store(bool $write, callable $work)
{
    $directory = notice_local_directory();
    $path = $directory . '/notices.json';
    $examples = require __DIR__ . '/notice_examples.php';
    if (!$write && !is_file($path)) return $work($examples);
    if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
        throw new RuntimeException('Notice directory unavailable');
    }
    $lock = fopen($directory . '/notices.lock', 'c');
    if (!$lock) throw new RuntimeException('Notice lock unavailable');
    try {
        if (!flock($lock, $write ? LOCK_EX : LOCK_SH)) throw new RuntimeException('Notice lock failed');
        $rows = is_file($path) ? json_decode(file_get_contents($path), true) : $examples;
        if (!is_array($rows)) throw new RuntimeException('Invalid notices file');
        $result = $work($rows);
        if ($write) {
            $pending = $directory . '/notices.pending';
            $json = json_encode($rows, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR);
            if (file_put_contents($pending, $json) !== strlen($json) || !rename($pending, $path)) {
                throw new RuntimeException('Notice save failed');
            }
        }
        return $result;
    } finally {
        fclose($lock);
    }
}

function notice_rows(): array
{
    static $rows;
    if ($rows !== null) return $rows;

    $host = notice_setting('GODIVA_NOTICE_DB_HOST');
    if ($host) {
        $db = notice_db();
        $result = $db->query('SELECT id, category, title, published, pinned, body FROM godiva_notices ORDER BY published DESC, id DESC');
        $rows = $result->fetch_all(MYSQLI_ASSOC);
        $db->close();
    } elseif (PHP_SAPI === 'cli-server') {
        $rows = notice_local_store(false, static function ($items) { return $items; });
    } else {
        $rows = require __DIR__ . '/notice_examples.php';
    }
    return $rows;
}

function notice_add(array $post): int
{
    if (notice_setting('GODIVA_NOTICE_DB_HOST')) {
        $db = notice_db();
        $statement = $db->prepare('INSERT INTO godiva_notices (category, title, published, pinned, body) VALUES (?, ?, ?, ?, ?)');
        $statement->bind_param('sssis', $post['category'], $post['title'], $post['published'], $post['pinned'], $post['body']);
        $statement->execute();
        return (int) $db->insert_id;
    }
    if (PHP_SAPI !== 'cli-server') throw new RuntimeException('Notice database required');
    return notice_local_store(true, static function (&$rows) use ($post) {
        $id = $rows ? max(array_column($rows, 'id')) + 1 : 1;
        array_unshift($rows, ['id' => $id] + $post);
        return $id;
    });
}

function notice_text($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function notice_query(): string
{
    return is_string($_GET['q'] ?? null) ? trim($_GET['q']) : '';
}

function notice_demo_posts(): array
{
    if (isset($_SESSION['godiva_notice_demo_posts'])) return $_SESSION['godiva_notice_demo_posts'];
    $previous = $_SESSION['godiva_notice_demo_post'] ?? null;
    return is_array($previous) ? [1 => $previous] : [];
}

function notice_page(): int
{
    return max(1, filter_input(INPUT_GET, 'page', FILTER_VALIDATE_INT) ?: 1);
}

function notice_url(string $file, array $params): string
{
    return $file . '?' . http_build_query($params);
}

function notice_date(string $date): string
{
    return str_replace('-', '.', $date);
}

function notice_shell(string $title, string $content): void
{
    require __DIR__ . '/notice_shell.php';
}
