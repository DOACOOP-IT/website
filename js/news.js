// ===== หน้ารวมข่าว: กรองหมวด + ค้นหา =====

const NewsPage = {
  all: [],
  cat: 'all',
  q: '',

  async init() {
    // รับหมวดจาก query string เช่น news.html?cat=ประกาศ/ระเบียบ
    const param = new URLSearchParams(location.search).get('cat');
    if (param) this.cat = param;

    this.renderChips();
    document.getElementById('searchInput').addEventListener('input', e => {
      this.q = e.target.value.trim();
      this.render();
    });

    try {
      this.all = await Api.getNews();
      this.all.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    } catch (err) {
      document.getElementById('newsGrid').innerHTML = '<div class="empty-box">โหลดข่าวไม่สำเร็จ กรุณาลองใหม่อีกครั้ง</div>';
      return;
    }
    this.render();
  },

  renderChips() {
    const cats = [{ value: 'all', label: 'ทั้งหมด' }]
      .concat(CONFIG.CATEGORIES.map(c => ({ value: c.value, label: c.value })));
    const box = document.getElementById('catFilter');
    box.innerHTML = cats.map(c =>
      `<button class="cat-chip${this.cat === c.value ? ' active' : ''}" data-cat="${escapeHtml(c.value)}">${escapeHtml(c.label)}</button>`
    ).join('');
    box.querySelectorAll('.cat-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        this.cat = btn.dataset.cat;
        this.renderChips();
        this.render();
      });
    });
  },

  render() {
    const q = this.q.toLowerCase();
    const list = this.all.filter(n =>
      (this.cat === 'all' || n.category === this.cat) &&
      (!q || (n.title + ' ' + (n.excerpt || '') + ' ' + n.category).toLowerCase().includes(q))
    );
    document.getElementById('newsCount').textContent = list.length + ' รายการ';
    const grid = document.getElementById('newsGrid');
    const empty = document.getElementById('emptyBox');
    grid.innerHTML = list.map(newsCardHtml).join('');
    grid.style.display = list.length ? '' : 'none';
    empty.style.display = list.length ? 'none' : '';
  },
};

document.addEventListener('DOMContentLoaded', () => NewsPage.init());
