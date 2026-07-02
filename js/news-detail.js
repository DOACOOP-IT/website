// ===== หน้าอ่านข่าวรายชิ้น =====

async function initNewsDetail() {
  const id = new URLSearchParams(location.search).get('id');
  const box = document.getElementById('articleBox');
  if (!id) {
    box.innerHTML = '<div class="empty-box">ไม่พบข่าวที่ต้องการ <a href="news.html">กลับไปหน้ารวมข่าว</a></div>';
    return;
  }

  let n = null;
  try {
    n = await Api.getNewsById(id);
  } catch (err) { /* แสดงข้อความด้านล่าง */ }

  if (!n) {
    box.innerHTML = '<div class="empty-box">ไม่พบข่าวที่ต้องการ หรือข่าวถูกลบไปแล้ว <a href="news.html">กลับไปหน้ารวมข่าว</a></div>';
    return;
  }

  document.title = n.title + ' | ' + CONFIG.ORG_NAME;
  document.getElementById('crumbTitle').textContent =
    n.title.length > 40 ? n.title.slice(0, 40) + '…' : n.title;

  const paragraphs = String(n.content || n.excerpt || '')
    .split(/\n+/).filter(Boolean)
    .map(p => `<p>${escapeHtml(p)}</p>`).join('');

  box.innerHTML = `
    <article class="article-card">
      ${n.image ? `<div class="cover"><img src="${escapeHtml(n.image)}" alt=""></div>` : ''}
      <div class="inner">
        <span class="chip ${catChipClass(n.category)}"><span class="dot"></span>${escapeHtml(n.category)}</span>
        <h1>${escapeHtml(n.title)}</h1>
        <div class="meta">${thaiDate(n.date)} · ${escapeHtml(n.author || '')}</div>
        <div class="article-content">${paragraphs}</div>
      </div>
    </article>`;

  // ข่าวหมวดเดียวกัน 2 รายการ
  try {
    const all = await Api.getNews();
    const related = all
      .filter(x => x.id !== n.id && x.category === n.category)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      .slice(0, 2);
    if (related.length) {
      document.getElementById('relatedSection').hidden = false;
      document.getElementById('relatedGrid').innerHTML = related.map(newsCardHtml).join('');
    }
  } catch (err) { /* ไม่แสดงส่วนข่าวเกี่ยวข้อง */ }
}

document.addEventListener('DOMContentLoaded', initNewsDetail);
