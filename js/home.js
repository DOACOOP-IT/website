// ===== หน้าแรก: hero ข่าวเด่น, ข่าวล่าสุด, ประกาศสำคัญ =====

const Home = {
  featured: [],
  heroIndex: 0,
  timer: null,
  SLIDE_MS: 6000,

  async init() {
    document.getElementById('memberLoginBtn').href = CONFIG.MEMBER_LOGIN_URL;
    let news = [];
    try {
      news = await Api.getNews();
    } catch (err) {
      document.getElementById('hero').querySelector('.hero-body').innerHTML =
        '<p style="color:#fff;">ไม่สามารถโหลดข่าวได้ กรุณาลองใหม่อีกครั้ง</p>';
      document.getElementById('latestNews').innerHTML = '<div class="empty-box">โหลดข่าวไม่สำเร็จ</div>';
      document.getElementById('noticeList').innerHTML = '';
      return;
    }
    news.sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    this.featured = news.filter(n => n.featured);
    if (!this.featured.length) this.featured = news.slice(0, 3);
    this.featured = this.featured.slice(0, 5);

    this.renderHero();
    this.startTimer();

    // ข่าวล่าสุด 6 รายการ
    const latest = news.slice(0, 6);
    document.getElementById('latestNews').innerHTML = latest.length
      ? latest.map(newsCardHtml).join('')
      : '<div class="empty-box">ยังไม่มีข่าว</div>';

    // ประกาศสำคัญ: หมวดประกาศ/ระเบียบ + จัดซื้อจัดจ้าง
    const notices = news.filter(n => n.category === 'ประกาศ/ระเบียบ' || n.category === 'จัดซื้อจัดจ้าง').slice(0, 6);
    document.getElementById('noticeList').innerHTML = notices.length
      ? notices.map(n =>
          `<a href="news-detail.html?id=${encodeURIComponent(n.id)}"><span class="d">${thaiDate(n.date)}</span><span>${escapeHtml(n.title)}</span></a>`
        ).join('')
      : '<div class="empty-box" style="padding:24px;">ยังไม่มีประกาศ</div>';
  },

  renderHero() {
    const hero = document.getElementById('hero');
    if (!this.featured.length) {
      hero.querySelector('.hero-body').innerHTML = '<p style="color:#fff;">ยังไม่มีข่าวเด่น</p>';
      return;
    }
    const n = this.featured[this.heroIndex];
    const dots = this.featured.map((_, i) =>
      `<span class="${i === this.heroIndex ? 'on' : ''}"></span>`).join('');
    const img = n.image ? `<img class="hero-img" src="${escapeHtml(n.image)}" alt="">` : '';

    hero.innerHTML = `
      ${img}
      <div class="scrim"></div>
      <span class="chip chip-featured badge-featured"><span class="dot"></span>ข่าวเด่น</span>
      <div class="dots">${dots}</div>
      <div class="hero-body" style="animation:fadeCap 0.45s ease;">
        <span class="chip ${catChipClass(n.category)}" style="background:rgba(255,255,255,0.92);">${escapeHtml(n.category)}</span>
        <h1>${escapeHtml(n.title)}</h1>
        <p>${escapeHtml(n.excerpt || '')}</p>
        <div class="controls">
          <a class="btn btn-light" href="news-detail.html?id=${encodeURIComponent(n.id)}">อ่านข่าวเต็ม →</a>
          <div class="meta"><span>${thaiDate(n.date)}</span><span class="sep"></span><span>${escapeHtml(n.author || '')}</span></div>
          <div class="arrows">
            <button class="arrow" id="heroPrev" aria-label="ก่อนหน้า">‹</button>
            <button class="arrow" id="heroNext" aria-label="ถัดไป">›</button>
          </div>
        </div>
      </div>`;

    document.getElementById('heroPrev').addEventListener('click', () => this.move(-1));
    document.getElementById('heroNext').addEventListener('click', () => this.move(1));
  },

  move(step) {
    const len = this.featured.length;
    this.heroIndex = (this.heroIndex + step + len) % len;
    this.renderHero();
    this.startTimer();
  },

  startTimer() {
    clearInterval(this.timer);
    if (this.featured.length > 1) {
      this.timer = setInterval(() => this.move(1), this.SLIDE_MS);
    }
  },
};

document.addEventListener('DOMContentLoaded', () => Home.init());
