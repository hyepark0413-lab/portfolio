<?php
require __DIR__ . '/php/notice_common.php';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
session_start(['use_strict_mode' => true, 'cookie_httponly' => true,
    'cookie_secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off', 'cookie_samesite' => 'Lax']);
if (!isset($_SESSION['godiva_notice_demo_token'])) $_SESSION['godiva_notice_demo_token'] = bin2hex(random_bytes(32));
$token = $_SESSION['godiva_notice_demo_token'];
$categories = ['배송', '매장', '고객지원'];
$posts = notice_demo_posts();
$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT) ?: 0;
if (!$id && isset($_GET['registered']) && $posts) $id = max(array_keys($posts));
$editing = $id > 0 && ($_GET['mode'] ?? '') === 'edit';
$post = $posts[$id] ?? null;
$draft = ['category' => '배송', 'title' => '', 'body' => ''];
if ($editing && $post) $draft = array_intersect_key($post, $draft);
$error = '';

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $submitted = $_POST['token'] ?? '';
    foreach ($draft as $key => $default) {
        $draft[$key] = is_string($_POST[$key] ?? null) ? trim($_POST[$key]) : '';
    }
    if (!is_string($submitted) || !hash_equals($token, $submitted)) {
        http_response_code(403);
        $error = '새로고침 후 다시 시도해 주세요.';
    } elseif (!in_array($draft['category'], $categories, true)
        || !preg_match('/^.{1,160}$/us', $draft['title']) || !preg_match('/^.{1,5000}$/us', $draft['body'])) {
        $error = '제목은 160자, 본문은 5,000자 이내로 입력해 주세요.';
    } elseif ($id && (!$editing || !$post)) {
        http_response_code(404);
        $error = '해당 글이 없습니다.';
    } else {
        $id = $editing ? $id : ($posts ? max(array_keys($posts)) + 1 : 1);
        $posts[$id] = $draft + [
            'published' => $post['published'] ?? (new DateTimeImmutable('now', new DateTimeZone('Asia/Seoul')))->format('Y-m-d')
        ];
        $_SESSION['godiva_notice_demo_posts'] = $posts;
        unset($_SESSION['godiva_notice_demo_post']);
        header('Location: ' . notice_url('Rnotice_demo_phe.php', ['id' => $id]), true, 303);
        exit;
    }
}

if ($id && !$post) http_response_code(404);
$heading = $editing ? '수정하기' : ($id ? '내 글' : '글쓰기');
session_write_close();
ob_start();
?>
<main class="notice_wrap notice_admin">
  <nav class="notice_path" aria-label="현재 위치"><a href="Rnotice_phe.php">Notices</a><span aria-current="page"><?= $heading ?></span></nav>
  <div class="notice_heading"><div><h1><?= $heading ?></h1><p>등록한 글은 이 브라우저에서만 확인할 수 있습니다.</p></div></div>
  <?php if ($id && !$post): ?>
    <p class="notice_empty">해당 글이 없습니다.</p>
  <?php elseif ($post && !$editing): ?>
    <article class="notice_detail">
      <header><p><?= notice_text($post['category']) ?></p><h2><?= notice_text($post['title']) ?></h2>
      <time datetime="<?= notice_text($post['published']) ?>"><?= notice_text(notice_date($post['published'])) ?></time></header>
      <div class="notice_body"><?= nl2br(notice_text($post['body'])) ?></div>
    </article>
    <a class="notice_back" href="<?= notice_text(notice_url('Rnotice_demo_phe.php', ['id' => $id, 'mode' => 'edit'])) ?>">수정하기</a>
  <?php else: ?>
    <?php if ($error !== ''): ?><p class="notice_admin_error" role="alert"><?= notice_text($error) ?></p><?php endif; ?>
    <form method="post" action="<?= $editing ? notice_text(notice_url('Rnotice_demo_phe.php', ['id' => $id, 'mode' => 'edit'])) : 'Rnotice_demo_phe.php' ?>" class="notice_admin_form">
      <input type="hidden" name="token" value="<?= notice_text($token) ?>">
      <label for="demo_category">구분</label>
      <select id="demo_category" name="category">
        <?php foreach ($categories as $category): ?><option <?= $draft['category'] === $category ? 'selected' : '' ?>><?= notice_text($category) ?></option><?php endforeach; ?>
      </select>
      <label for="demo_title">제목</label>
      <input id="demo_title" name="title" maxlength="160" required value="<?= notice_text($draft['title']) ?>">
      <label for="demo_body">본문</label>
      <textarea id="demo_body" name="body" rows="9" maxlength="5000" required><?= notice_text($draft['body']) ?></textarea>
      <button type="submit"><?= $editing ? '수정 저장' : '등록' ?></button>
    </form>
  <?php endif; ?>
  <a class="notice_back" href="Rnotice_phe.php">← 공지 목록</a>
</main>
<?php notice_shell($heading, ob_get_clean());
