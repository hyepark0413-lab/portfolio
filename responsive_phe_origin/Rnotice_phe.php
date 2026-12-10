<?php
require __DIR__ . '/php/notice_common.php';

$query = notice_query();
$page = notice_page();
$perPage = 4;
$unavailable = false;
$demoPosts = [];
if (isset($_COOKIE[session_name()])) {
    session_start(['use_strict_mode' => true, 'read_and_close' => true]);
    $demoPosts = array_reverse(notice_demo_posts(), true);
    if ($query !== '') {
        $demoPosts = array_filter($demoPosts, static function ($post) use ($query) {
            return stripos($post['title'], $query) !== false;
        });
    }
    header('Cache-Control: private, no-store');
}
try {
    $rows = notice_rows();
} catch (RuntimeException | JsonException $error) {
    http_response_code(503);
    $rows = [];
    $unavailable = true;
}

// 평소에는 고정 공지를 위에 두고, 검색 중에는 검색 결과에 같이 표시
$pinned = [];
if ($query === '') {
    $pinned = array_filter($rows, static function ($row) { return (int) $row['pinned'] === 1; });
    $rows = array_filter($rows, static function ($row) { return (int) $row['pinned'] !== 1; });
} else {
    $rows = array_filter($rows, static function ($row) use ($query) {
        return stripos($row['title'], $query) !== false;
    });
}

$lastPage = max(1, (int) ceil(count($rows) / $perPage));
$page = min($page, $lastPage);
$visible = array_slice($rows, ($page - 1) * $perPage, $perPage);
$context = ['q' => $query, 'page' => $page];

ob_start();
?>
<main class="notice_wrap">
  <nav class="notice_path" aria-label="현재 위치"><a href="Rmain_phe.html">Home</a><span>News &amp; Event</span><span aria-current="page">Notices</span></nav>
  <div class="notice_heading">
    <div><h1>Notices</h1></div>
    <div class="notice_tools"><form method="get" action="Rnotice_phe.php" class="notice_search">
      <input type="search" name="q" aria-label="공지 제목 검색" placeholder="공지 제목 검색" value="<?= notice_text($query) ?>">
      <button type="submit">검색</button>
    </form>
    <a class="notice_back notice_write" href="Rnotice_demo_phe.php">글쓰기</a>
    </div>
  </div>

  <?php if ($unavailable): ?>
    <p class="notice_empty">공지사항을 불러올 수 없습니다.</p>
  <?php else: ?>
    <?php if ($page === 1): ?>
      <?php foreach ($pinned as $row): ?>
        <a class="notice_feature" href="<?= notice_text(notice_url('Rnotice_view_phe.php', ['id' => $row['id']] + $context)) ?>">
          <span class="notice_feature_meta"><span>고정 공지</span><time datetime="<?= notice_text($row['published']) ?>"><?= notice_text(notice_date($row['published'])) ?></time></span>
          <strong><?= notice_text($row['title']) ?></strong><span aria-hidden="true">→</span>
        </a>
      <?php endforeach; ?>
    <?php endif; ?>

  <?php if ($page === 1 && $demoPosts): ?>
    <div class="notice_list">
      <?php foreach ($demoPosts as $demoId => $demoPost): ?>
      <a class="notice_row" href="<?= notice_text(notice_url('Rnotice_demo_phe.php', ['id' => $demoId])) ?>">
        <span class="notice_category">내 글</span><span class="notice_subject"><?= notice_text($demoPost['title']) ?></span>
        <time datetime="<?= notice_text($demoPost['published']) ?>"><?= notice_text(notice_date($demoPost['published'])) ?></time><span class="notice_arrow" aria-hidden="true">›</span>
      </a>
      <?php endforeach; ?>
    </div>
  <?php endif; ?>

    <?php if ($visible): ?>
      <div class="notice_list">
        <div class="notice_row notice_column" aria-hidden="true"><span>구분</span><span>제목</span><span>작성일</span></div>
        <?php foreach ($visible as $row): ?>
          <a class="notice_row" href="<?= notice_text(notice_url('Rnotice_view_phe.php', ['id' => $row['id']] + $context)) ?>">
            <span class="notice_category"><?= notice_text($row['category']) ?></span><span class="notice_subject"><?= notice_text($row['title']) ?></span>
            <time datetime="<?= notice_text($row['published']) ?>"><?= notice_text(notice_date($row['published'])) ?></time><span class="notice_arrow" aria-hidden="true">›</span>
          </a>
        <?php endforeach; ?>
      </div>
    <?php elseif (!$pinned && !$demoPosts): ?>
      <p class="notice_empty"><?= $query === '' ? '등록된 공지가 없습니다.' : '검색 결과가 없습니다.' ?>
        <?php if ($query !== ''): ?><a href="Rnotice_phe.php">전체 공지 보기</a><?php endif; ?>
      </p>
    <?php endif; ?>

    <?php if ($lastPage > 1): ?>
      <nav class="notice_pages" aria-label="공지 페이지">
        <?php for ($number = max(1, $page - 2); $number <= min($lastPage, $page + 2); $number++): ?>
          <a href="<?= notice_text(notice_url('Rnotice_phe.php', ['q' => $query, 'page' => $number])) ?>" <?= $number === $page ? 'aria-current="page"' : '' ?>><?= $number ?></a>
        <?php endfor; ?>
        <?php if ($page < $lastPage): ?><a href="<?= notice_text(notice_url('Rnotice_phe.php', ['q' => $query, 'page' => $page + 1])) ?>" aria-label="다음 페이지">›</a><?php endif; ?>
      </nav>
    <?php endif; ?>
  <?php endif; ?>
</main>
<?php notice_shell('Notices', ob_get_clean());
