<?php
require __DIR__ . '/php/notice_common.php';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
$secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
$loopback = notice_is_loopback();
$database = (bool) notice_setting('GODIVA_NOTICE_DB_HOST');
$localMode = $loopback && !$database;
$hashPath = notice_local_directory() . '/admin.hash';
$configuredHash = notice_setting('GODIVA_NOTICE_ADMIN_HASH');
if ($localMode && !$configuredHash && is_file($hashPath)) {
    $configuredHash = trim((string) file_get_contents($hashPath));
}
$enabled = $localMode || ($secure && $database && $configuredHash !== '');
$setup = $localMode && $configuredHash === '';

ini_set('session.use_strict_mode', '1');
session_start(['cookie_httponly' => true, 'cookie_secure' => $secure, 'cookie_samesite' => 'Strict']);
if (!isset($_SESSION['notice_token'])) $_SESSION['notice_token'] = bin2hex(random_bytes(32));
$token = $_SESSION['notice_token'];
$loggedIn = $enabled && ($_SESSION['notice_until'] ?? 0) >= time();
$error = '';
$categories = ['배송', '매장', '고객지원'];
$draft = ['category' => '배송', 'title' => '', 'body' => '', 'pinned' => 0];

function notice_post_value(string $key): string
{
    return is_string($_POST[$key] ?? null) ? trim($_POST[$key]) : '';
}

function notice_admin_redirect(string $destination): void
{
    header('Location: ' . $destination, true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && $enabled) {
    $action = notice_post_value('action');
    if (!hash_equals($token, notice_post_value('token'))) {
        http_response_code(403);
        $error = '페이지를 새로고침한 뒤 다시 시도해 주세요.';
    } elseif ($action === 'logout') {
        unset($_SESSION['notice_until']);
        session_regenerate_id(true);
        notice_admin_redirect('Rnotice_admin_phe.php');
    } elseif ($action === 'login' && !$loggedIn) {
        $password = is_string($_POST['password'] ?? null) ? $_POST['password'] : '';
        if ($setup && (strlen($password) < 10 || strlen($password) > 72)) {
            $error = '비밀번호 길이를 확인해 주세요. (10~72바이트)';
        } elseif ($setup) {
            $directory = notice_local_directory();
            if (!is_dir($directory)) @mkdir($directory, 0700, true);
            $file = @fopen($hashPath, 'x');
            if (!$file) {
                $error = '비밀번호 설정에 실패했습니다. 페이지를 다시 열어 주세요.';
            } else {
                $hash = password_hash($password, PASSWORD_DEFAULT);
                $written = fwrite($file, $hash);
                fclose($file);
                if ($written !== strlen($hash)) {
                    @unlink($hashPath);
                    $error = '비밀번호 설정에 실패했습니다.';
                }
            }
        } elseif (strlen($password) > 72 || !password_verify($password, $configuredHash)) {
            usleep(400000);
            $error = '관리자 비밀번호를 확인해 주세요.';
        }
        if ($error === '') {
            session_regenerate_id(true);
            $_SESSION['notice_token'] = bin2hex(random_bytes(32));
            $_SESSION['notice_until'] = time() + 3600;
            notice_admin_redirect('Rnotice_admin_phe.php');
        }
    } elseif ($action === 'publish' && $loggedIn) {
        $draft = [
            'category' => notice_post_value('category'),
            'title' => notice_post_value('title'),
            'body' => notice_post_value('body'),
            'pinned' => (int) (notice_post_value('pinned') === '1'),
        ];
        if (!in_array($draft['category'], $categories, true) || $draft['title'] === '' || $draft['body'] === ''
            || !preg_match('/^.{1,160}$/us', $draft['title']) || !preg_match('/^.{1,5000}$/us', $draft['body'])) {
            $error = '구분을 선택하고 제목 160자, 본문 5,000자 이내로 입력해 주세요.';
        } else {
            $draft['published'] = (new DateTimeImmutable('now', new DateTimeZone('Asia/Seoul')))->format('Y-m-d');
            try {
                $id = notice_add($draft);
                notice_admin_redirect(notice_url('Rnotice_view_phe.php', ['id' => $id]));
            } catch (RuntimeException | JsonException $exception) {
                $error = '공지 등록에 실패했습니다. 다시 시도해 주세요.';
            }
        }
    }
}

ob_start();
?>
<main class="notice_wrap notice_admin">
  <nav class="notice_path" aria-label="현재 위치"><a href="Rnotice_phe.php">Notices</a><span aria-current="page">공지 관리</span></nav>
  <div class="notice_heading">
    <h1>공지 관리</h1>
    <?php if ($loggedIn): ?>
      <form method="post"><input type="hidden" name="action" value="logout"><input type="hidden" name="token" value="<?= notice_text($token) ?>"><button type="submit">로그아웃</button></form>
    <?php endif; ?>
  </div>
  <?php if ($error !== ''): ?><p role="alert" class="notice_admin_error"><?= notice_text($error) ?></p><?php endif; ?>
  <?php if (!$enabled): ?>
    <p class="notice_empty">관리자 설정이 필요합니다.</p>
  <?php elseif (!$loggedIn): ?>
    <form method="post" class="notice_admin_form">
      <input type="hidden" name="action" value="login"><input type="hidden" name="token" value="<?= notice_text($token) ?>">
      <label for="notice_password">관리자 비밀번호</label>
      <?php if ($setup): ?><p>최초 설정 · 10자 이상</p><?php endif; ?>
      <input type="password" id="notice_password" name="password" autocomplete="<?= $setup ? 'new-password' : 'current-password' ?>" <?= $setup ? 'minlength="10"' : '' ?> required maxlength="72">
      <button type="submit"><?= $setup ? '비밀번호 설정' : '로그인' ?></button>
    </form>
  <?php else: ?>
    <form method="post" class="notice_admin_form">
      <input type="hidden" name="action" value="publish"><input type="hidden" name="token" value="<?= notice_text($token) ?>">
      <label for="notice_category">구분</label>
      <select id="notice_category" name="category">
        <?php foreach ($categories as $category): ?><option <?= $draft['category'] === $category ? 'selected' : '' ?>><?= notice_text($category) ?></option><?php endforeach; ?>
      </select>
      <label for="notice_title">제목</label>
      <input id="notice_title" name="title" maxlength="160" required value="<?= notice_text($draft['title']) ?>">
      <label for="notice_body">본문</label>
      <textarea id="notice_body" name="body" rows="9" maxlength="5000" required><?= notice_text($draft['body']) ?></textarea>
      <label class="notice_admin_check"><input type="checkbox" name="pinned" value="1" <?= $draft['pinned'] ? 'checked' : '' ?>> 목록 상단에 고정</label>
      <button type="submit">공지 등록</button>
    </form>
  <?php endif; ?>
</main>
<?php notice_shell('공지 관리', ob_get_clean());
