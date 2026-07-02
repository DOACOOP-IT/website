// ===== หน้าดาวน์โหลดเอกสาร: จัดกลุ่มตามหมวด =====

async function initDownloads() {
  const box = document.getElementById('dlBox');
  let items = [];
  try {
    items = await Api.getDownloads();
  } catch (err) {
    box.innerHTML = '<div class="empty-box">โหลดรายการเอกสารไม่สำเร็จ กรุณาลองใหม่อีกครั้ง</div>';
    return;
  }
  if (!items.length) {
    box.innerHTML = '<div class="empty-box">ยังไม่มีเอกสารให้ดาวน์โหลด</div>';
    return;
  }

  // จัดกลุ่มตามหมวด โดยคงลำดับหมวดตามที่พบ
  const groups = new Map();
  items.forEach(it => {
    const key = it.category || 'เอกสารอื่น ๆ';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(it);
  });

  box.innerHTML = Array.from(groups.entries()).map(([cat, list]) => `
    <div class="dl-group">
      <div class="section-title" style="margin-bottom:14px;"><span class="bar"></span><h2 style="font-size:18px;">${escapeHtml(cat)}</h2><span class="count">${list.length} รายการ</span></div>
      <div class="dl-list">
        ${list.map(it => `
          <a class="dl-item" href="${escapeHtml(it.fileUrl || '#')}" target="_blank" rel="noopener">
            <span class="ic">📄</span>
            <span><span class="t">${escapeHtml(it.title)}</span><br><span class="d">อัปเดต ${thaiDate(it.date)}</span></span>
            <span class="go">ดาวน์โหลด ↓</span>
          </a>`).join('')}
      </div>
    </div>`).join('');
}

document.addEventListener('DOMContentLoaded', initDownloads);
