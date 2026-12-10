<?php
require __DIR__ . '/php/notice_common.php';

$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
$post = null;
$unavailable = false;
try {
    foreach (notice_rows() as $row) {
        if ((int) $row['id'] === $id) {
            $post = $row;
            break;
        }
    }
} catch (RuntimeException | JsonException $error) {
    $unavailable = true;
}
if (!$post) http_response_code($unavailable ? 503 : 404);

$back = notice_url('Rnotice_phe.php', ['q' => notice_query(), 'page' => notice_page()]);

ob_start();
?>
<main class="notice_wrap">
  <nav class="notice_path" aria-label="현재 위치"><a href="Rmain_phe.html">Home</a><span>News &amp; Event</span><a href="<?= notice_text($back) ?>">Notices</a></nav>
  <div class="notice_heading"><div><h1>Notices</h1></div></div>
  <?php if ($post): ?>
    <article class="notice_detail">
      <header><p><?= notice_text($post['category']) ?><?= (int) $post['pinned'] ? ' · 고정 공지' : '' ?></p><h2><?= notice_text($post['title']) ?></h2>
      <time datetime="<?= notice_text($post['published']) ?>"><?= notice_text(notice_date($post['published'])) ?></time></header>
      <div class="notice_body"><?= nl2br(notice_text($post['body'])) ?></div>
    </article>
  <?php else: ?>
    <p class="notice_empty"><?= $unavailable ? '공지사항을 불러올 수 없습니다.' : '해당 공지가 없습니다.' ?></p>
  <?php endif; ?>
  <a class="notice_back" href="<?= notice_text($back) ?>">← 목록으로</a>
</main>
<?php notice_shell($post ? $post['title'] : 'Notices', ob_get_clean());
