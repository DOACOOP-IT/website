// ===== หน้าแอดมิน: ล็อกอิน + จัดการข่าวและเอกสาร =====

const Admin = {
  TOKEN_KEY: 'doacoop_admin_token',
  USER_KEY: 'doacoop_admin_user',
  news: [],
  downloads: [],

  get token() { return localStorage.getItem(this.TOKEN_KEY) || ''; },
  get user() { return localStorage.getItem(this.USER_KEY) || ''; },

  init() {
    document.getElementById('loginForm').addEventListener('submit', e => { e.preventDefault(); this.login(); });
    document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
    document.getElementById('tabNews').addEventListener('click', () => this.switchTab('news'));
    document.getElementById('tabDl').addEventListener('click', () => this.switchTab('dl'));

    // ฟอร์มข่าว
    document.getElementById('btnNewNews').addEventListener('click', () => this.openNewsForm(null));
    document.getElementById('btnCancelNews').addEventListener('click', () => { document.getElementById('newsFormPanel').hidden = true; });
    document.getElementById('newsForm').addEventListener('submit', e => { e.preventDefault(); this.saveNews(); });
    document.getElementById('fImageFile').addEventListener('change', e => this.uploadImage(e.target.files[0]));
    document.getElementById('fCategory').innerHTML =
      CONFIG.CATEGORIES.map(c => `<option value="${escapeHtml(c.value)}">${escapeHtml(c.value)}</option>`).join('');

    // ฟอร์มเอกสาร
    document.getElementById('btnNewDl').addEventListener('click', () => {
      document.getElementById('dlForm').reset();
      document.getElementById('dlFormPanel').hidden = false;
    });
    document.getElementById('btnCancelDl').addEventListener('click', () => { document.getElementById('dlFormPanel').hidden = true; });
    document.getElementById('dlForm').addEventListener('submit', e => { e.preventDefault(); this.saveDownload(); });

    if (Api.useMock()) {
      document.getElementById('mockNotice').hidden = false;
      document.getElementById('mockBanner').hidden = false;
    }
    this.token ? this.showAdmin() : this.showLogin();
  },

  showLogin() {
    document.getElementById('loginView').hidden = false;
    document.getElementById('adminView').hidden = true;
  },

  async showAdmin() {
    document.getElementById('loginView').hidden = true;
    document.getElementById('adminView').hidden = false;
    document.getElementById('adminUser').textContent = this.user ? 'ผู้ใช้: ' + this.user : '';
    await Promise.all([this.loadNews(), this.loadDownloads()]);
  },

  async login() {
    const u = document.getElementById('loginUser').value.trim();
    const p = document.getElementById('loginPass').value;
    const btn = document.getElementById('loginBtn');

    if (Api.useMock()) {
      // โหมดตัวอย่าง: เข้าได้เลยเพื่อทดสอบหน้าจอ
      localStorage.setItem(this.TOKEN_KEY, 'mock');
      localStorage.setItem(this.USER_KEY, u || 'demo');
      this.showAdmin();
      return;
    }
    btn.disabled = true;
    btn.textContent = 'กำลังตรวจสอบ...';
    try {
      const data = await Api.post('login', { username: u, password: p });
      localStorage.setItem(this.TOKEN_KEY, data.token);
      localStorage.setItem(this.USER_KEY, data.name || u);
      this.showAdmin();
    } catch (err) {
      showToast('เข้าสู่ระบบไม่สำเร็จ: ' + err.message, true);
    } finally {
      btn.disabled = false;
      btn.textContent = 'เข้าสู่ระบบ';
    }
  },

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.showLogin();
  },

  switchTab(tab) {
    document.getElementById('tabNews').classList.toggle('active', tab === 'news');
    document.getElementById('tabDl').classList.toggle('active', tab === 'dl');
    document.getElementById('newsTab').hidden = tab !== 'news';
    document.getElementById('dlTab').hidden = tab !== 'dl';
  },

  // เรียก API ที่ต้องยืนยันตัวตน — token หมดอายุจะเด้งกลับหน้าล็อกอิน
  async authPost(action, payload) {
    try {
      return await Api.post(action, Object.assign({ token: this.token }, payload));
    } catch (err) {
      if (/token/i.test(err.message)) {
        showToast('เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่', true);
        this.logout();
      }
      throw err;
    }
  },

  // ---------- ข่าว ----------
  async loadNews() {
    try {
      this.news = await Api.getNews();
      this.news.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    } catch (err) {
      document.getElementById('newsRows').innerHTML = '<tr><td colspan="5">โหลดข้อมูลไม่สำเร็จ</td></tr>';
      return;
    }
    document.getElementById('newsTotal').textContent = 'ทั้งหมด ' + this.news.length + ' รายการ';
    document.getElementById('newsRows').innerHTML = this.news.length ? this.news.map(n => `
      <tr>
        <td>${thaiDate(n.date)}</td>
        <td>${escapeHtml(n.title)}</td>
        <td><span class="chip ${catChipClass(n.category)}">${escapeHtml(n.category)}</span></td>
        <td>${n.featured ? '⭐' : ''}</td>
        <td style="white-space:nowrap;">
          <button class="btn btn-outline btn-sm" data-edit="${escapeHtml(n.id)}">แก้ไข</button>
          <button class="btn btn-outline btn-sm" data-del="${escapeHtml(n.id)}" style="color:#a33a2a;border-color:#a33a2a;">ลบ</button>
        </td>
      </tr>`).join('') : '<tr><td colspan="5">ยังไม่มีข่าว</td></tr>';

    document.querySelectorAll('[data-edit]').forEach(b =>
      b.addEventListener('click', () => this.openNewsForm(this.news.find(x => x.id === b.dataset.edit))));
    document.querySelectorAll('[data-del]').forEach(b =>
      b.addEventListener('click', () => this.deleteNews(b.dataset.del)));
  },

  openNewsForm(n) {
    document.getElementById('newsFormTitle').textContent = n ? 'แก้ไขข่าว' : 'เพิ่มข่าวใหม่';
    document.getElementById('newsForm').reset();
    document.getElementById('fId').value = n ? n.id : '';
    if (n) {
      document.getElementById('fTitle').value = n.title || '';
      document.getElementById('fCategory').value = n.category || '';
      document.getElementById('fDate').value = (n.date || '').slice(0, 10);
      document.getElementById('fAuthor').value = n.author || '';
      document.getElementById('fFeatured').value = n.featured ? '1' : '';
      document.getElementById('fExcerpt').value = n.excerpt || '';
      document.getElementById('fContent').value = n.content || '';
      document.getElementById('fImage').value = n.image || '';
    } else {
      document.getElementById('fDate').value = new Date().toISOString().slice(0, 10);
    }
    const panel = document.getElementById('newsFormPanel');
    panel.hidden = false;
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  async uploadImage(file) {
    if (!file) return;
    if (Api.useMock()) {
      showToast('โหมดตัวอย่าง: ตั้งค่า API_URL ก่อนจึงจะอัปโหลดรูปได้', true);
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      showToast('ไฟล์รูปใหญ่เกิน 4 MB กรุณาย่อรูปก่อน', true);
      return;
    }
    const hint = document.getElementById('imgHint');
    hint.textContent = 'กำลังอัปโหลดรูป...';
    try {
      const base64 = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(String(r.result).split(',')[1]);
        r.onerror = reject;
        r.readAsDataURL(file);
      });
      const data = await this.authPost('uploadImage', { name: file.name, mimeType: file.type, data: base64 });
      document.getElementById('fImage').value = data.url;
      hint.textContent = 'อัปโหลดสำเร็จ ✓';
      showToast('อัปโหลดรูปสำเร็จ');
    } catch (err) {
      hint.textContent = 'อัปโหลดไม่สำเร็จ: ' + err.message;
      showToast('อัปโหลดรูปไม่สำเร็จ', true);
    }
  },

  async saveNews() {
    const payload = {
      id: document.getElementById('fId').value,
      title: document.getElementById('fTitle').value.trim(),
      category: document.getElementById('fCategory').value,
      date: document.getElementById('fDate').value,
      author: document.getElementById('fAuthor').value.trim(),
      featured: document.getElementById('fFeatured').value === '1',
      excerpt: document.getElementById('fExcerpt').value.trim(),
      content: document.getElementById('fContent').value.trim(),
      image: document.getElementById('fImage').value.trim(),
    };
    if (Api.useMock()) {
      showToast('โหมดตัวอย่าง: ข้อมูลไม่ถูกบันทึกจริง', true);
      document.getElementById('newsFormPanel').hidden = true;
      return;
    }
    try {
      await this.authPost(payload.id ? 'updateNews' : 'addNews', payload);
      showToast('บันทึกข่าวเรียบร้อย');
      document.getElementById('newsFormPanel').hidden = true;
      this.loadNews();
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + err.message, true);
    }
  },

  async deleteNews(id) {
    const n = this.news.find(x => x.id === id);
    if (!confirm('ยืนยันลบข่าว "' + (n ? n.title : id) + '" ?')) return;
    if (Api.useMock()) {
      showToast('โหมดตัวอย่าง: ข้อมูลไม่ถูกลบจริง', true);
      return;
    }
    try {
      await this.authPost('deleteNews', { id });
      showToast('ลบข่าวเรียบร้อย');
      this.loadNews();
    } catch (err) {
      showToast('ลบไม่สำเร็จ: ' + err.message, true);
    }
  },

  // ---------- เอกสารดาวน์โหลด ----------
  async loadDownloads() {
    try {
      this.downloads = await Api.getDownloads();
    } catch (err) {
      document.getElementById('dlRows').innerHTML = '<tr><td colspan="4">โหลดข้อมูลไม่สำเร็จ</td></tr>';
      return;
    }
    document.getElementById('dlTotal').textContent = 'ทั้งหมด ' + this.downloads.length + ' รายการ';
    document.getElementById('dlCats').innerHTML =
      [...new Set(this.downloads.map(d => d.category))].map(c => `<option value="${escapeHtml(c)}">`).join('');
    document.getElementById('dlRows').innerHTML = this.downloads.length ? this.downloads.map(d => `
      <tr>
        <td>${escapeHtml(d.category)}</td>
        <td><a href="${escapeHtml(d.fileUrl || '#')}" target="_blank" rel="noopener">${escapeHtml(d.title)}</a></td>
        <td>${thaiDate(d.date)}</td>
        <td><button class="btn btn-outline btn-sm" data-deldl="${escapeHtml(d.id)}" style="color:#a33a2a;border-color:#a33a2a;">ลบ</button></td>
      </tr>`).join('') : '<tr><td colspan="4">ยังไม่มีเอกสาร</td></tr>';

    document.querySelectorAll('[data-deldl]').forEach(b =>
      b.addEventListener('click', () => this.deleteDownload(b.dataset.deldl)));
  },

  async saveDownload() {
    const payload = {
      title: document.getElementById('dTitle').value.trim(),
      category: document.getElementById('dCategory').value.trim(),
      fileUrl: document.getElementById('dUrl').value.trim(),
    };
    if (Api.useMock()) {
      showToast('โหมดตัวอย่าง: ข้อมูลไม่ถูกบันทึกจริง', true);
      document.getElementById('dlFormPanel').hidden = true;
      return;
    }
    try {
      await this.authPost('addDownload', payload);
      showToast('บันทึกเอกสารเรียบร้อย');
      document.getElementById('dlFormPanel').hidden = true;
      this.loadDownloads();
    } catch (err) {
      showToast('บันทึกไม่สำเร็จ: ' + err.message, true);
    }
  },

  async deleteDownload(id) {
    const d = this.downloads.find(x => x.id === id);
    if (!confirm('ยืนยันลบเอกสาร "' + (d ? d.title : id) + '" ?')) return;
    if (Api.useMock()) {
      showToast('โหมดตัวอย่าง: ข้อมูลไม่ถูกลบจริง', true);
      return;
    }
    try {
      await this.authPost('deleteDownload', { id });
      showToast('ลบเอกสารเรียบร้อย');
      this.loadDownloads();
    } catch (err) {
      showToast('ลบไม่สำเร็จ: ' + err.message, true);
    }
  },
};

document.addEventListener('DOMContentLoaded', () => Admin.init());
