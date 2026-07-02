// ===== ส่วนกลาง: เฮดเดอร์ เมนู ฟุตเตอร์ ใช้ร่วมกันทุกหน้า =====

const NAV = [
  { label: 'หน้าแรก', href: 'index.html' },
  {
    label: 'เกี่ยวกับสหกรณ์', href: '#', children: [
      { label: 'ประวัติสหกรณ์', href: 'about-history.html' },
      { label: 'คณะกรรมการ', href: 'about-board.html' },
      { label: 'เจ้าหน้าที่', href: 'about-staff.html' },
      { label: 'แผนยุทธศาสตร์', href: 'about-strategy.html' },
      { label: 'ผลการดำเนินงาน', href: 'about-performance.html' },
      { label: 'ระเบียบ/ข้อบังคับสหกรณ์', href: 'about-regulations.html' },
      { label: 'รายงานกิจการ', href: 'about-reports.html' },
      { label: 'มติที่ประชุม', href: 'about-resolutions.html' },
      { label: 'ภาคีสหกรณ์บางเขน', href: 'about-bangkhen.html' },
    ],
  },
  { label: 'บริการ', href: 'services.html' },
  { label: 'ข่าวประชาสัมพันธ์', href: 'news.html' },
  { label: 'ดาวน์โหลดเอกสาร', href: 'downloads.html' },
  { label: 'ติดต่อเรา', href: 'contact.html' },
  { label: 'ภาคีเครือข่าย', href: 'partners.html' },
];

function currentPage() {
  const p = location.pathname.split('/').pop();
  return p || 'index.html';
}

function renderHeader() {
  const page = currentPage();
  const navHtml = NAV.map(item => {
    if (item.children) {
      const open = item.children.some(c => c.href === page);
      const sub = item.children.map(c =>
        `<a href="${c.href}">${c.label}</a>`).join('');
      return `<div class="nav-item${open ? ' open' : ''}">
        <a href="#" class="nav-link${open ? ' active' : ''}" data-dropdown>${item.label}<span class="caret">▼</span></a>
        <div class="dropdown">${sub}</div>
      </div>`;
    }
    const active = item.href === page || (item.href === 'news.html' && page === 'news-detail.html');
    return `<div class="nav-item"><a href="${item.href}" class="nav-link${active ? ' active' : ''}">${item.label}</a></div>`;
  }).join('');

  return `
  <div class="utility-bar">
    <div class="items"><span>โทร. ${CONFIG.PHONE}</span><span>อีเมล ${CONFIG.EMAIL}</span></div>
    <a href="${CONFIG.MEMBER_LOGIN_URL}" target="_blank" rel="noopener"><span class="dot"></span>ระบบสมาชิกออนไลน์</a>
  </div>
  <header class="site-header">
    <a class="brand" href="index.html">
      <div class="mark">สอ.</div>
      <div class="name"><span class="th">สหกรณ์ออมทรัพย์กรมวิชาการเกษตร</span><span class="en">${CONFIG.ORG_NAME_EN}</span></div>
    </a>
    <nav class="main-nav" id="mainNav">${navHtml}</nav>
    <button class="nav-toggle" id="navToggle" aria-label="เมนู">☰</button>
  </header>`;
}

function renderFooter() {
  const y = new Date().getFullYear() + 543;
  return `
  <footer class="site-footer">
    <div class="cols">
      <div class="about">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="mark">สอ.</div>
          <div style="display:flex;flex-direction:column;">
            <span style="font-weight:700;color:#fff;font-size:15px;">${CONFIG.ORG_NAME}</span>
            <span style="font-size:12px;">${CONFIG.ORG_NAME_EN}</span>
          </div>
        </div>
        <p>ส่งเสริมการออมและให้บริการทางการเงินแก่สมาชิกด้วยความมั่นคง โปร่งใส และเป็นธรรม ตามหลักการและอุดมการณ์สหกรณ์</p>
      </div>
      <div class="col">
        <span class="h">เมนูลัด</span>
        <a href="news.html"><span class="dot"></span>ข่าวประชาสัมพันธ์</a>
        <a href="downloads.html"><span class="dot"></span>ดาวน์โหลดเอกสาร</a>
        <a href="services.html"><span class="dot"></span>บริการเงินฝาก/เงินกู้</a>
        <a href="contact.html"><span class="dot"></span>ติดต่อเรา</a>
      </div>
      <div class="col">
        <span class="h">ติดต่อสหกรณ์</span>
        <span><span class="dot"></span>โทร. ${CONFIG.PHONE}</span>
        <span><span class="dot"></span>${CONFIG.EMAIL}</span>
        <span><span class="dot"></span>${CONFIG.OFFICE_HOURS}</span>
        <span style="margin-top:8px;gap:12px;">
          <a href="${CONFIG.SOCIAL.facebook}" target="_blank" rel="noopener" title="Facebook" style="font-weight:700;">f</a>
          <a href="${CONFIG.SOCIAL.youtube}" target="_blank" rel="noopener" title="YouTube" style="font-weight:700;">▶</a>
          <a href="${CONFIG.SOCIAL.line}" target="_blank" rel="noopener" title="LINE ${CONFIG.SOCIAL.lineId}" style="font-weight:700;">LINE</a>
        </span>
      </div>
    </div>
    <div class="copy">© ${y} ${CONFIG.ORG_NAME} · สงวนลิขสิทธิ์</div>
  </footer>`;
}

// สร้างการ์ดข่าว (ใช้ทั้งหน้าแรกและหน้ารวมข่าว)
function newsCardHtml(n) {
  const cover = n.image
    ? `<img src="${escapeHtml(n.image)}" alt="" loading="lazy">`
    : `<span class="orb"></span><span class="wm">ข่าว</span>`;
  return `
  <a class="news-card" href="news-detail.html?id=${encodeURIComponent(n.id)}">
    <div class="cover">${cover}
      <span class="chip ${catChipClass(n.category)}"><span class="dot"></span>${escapeHtml(n.category)}</span>
    </div>
    <div class="body">
      <span class="date">${thaiDate(n.date)} · ${escapeHtml(n.author || '')}</span>
      <h3>${escapeHtml(n.title)}</h3>
      <p>${escapeHtml(n.excerpt || '')}</p>
      <span class="more">อ่านรายละเอียดเพิ่มเติม →</span>
    </div>
  </a>`;
}

function showToast(msg, isErr) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.toggle('err', !!isErr);
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 3200);
}

document.addEventListener('DOMContentLoaded', () => {
  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');
  if (headerSlot) headerSlot.innerHTML = renderHeader();
  if (footerSlot) footerSlot.innerHTML = renderFooter();

  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));

  // บนมือถือ: แตะเมนูที่มีเมนูย่อยเพื่อกาง/หุบ
  document.querySelectorAll('[data-dropdown]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      a.closest('.nav-item').classList.toggle('open');
    });
  });
});
