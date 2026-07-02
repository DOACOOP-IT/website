// ===== หน้าติดต่อเรา =====

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('cAddress').textContent = CONFIG.ADDRESS;
  document.getElementById('cPhone').textContent = CONFIG.PHONE;
  document.getElementById('cPhone2').textContent = CONFIG.PHONE;
  document.getElementById('cFax').textContent = CONFIG.FAX;
  document.getElementById('cEmail').textContent = CONFIG.EMAIL;
  document.getElementById('cHours').textContent = CONFIG.OFFICE_HOURS;
  document.getElementById('cMember').href = CONFIG.MEMBER_LOGIN_URL;

  // โซเชียล
  const s = CONFIG.SOCIAL;
  document.getElementById('cSocial').innerHTML = [
    `<a href="${s.facebook}" target="_blank" rel="noopener">Facebook</a>`,
    `<a href="${s.youtube}" target="_blank" rel="noopener">YouTube</a>`,
    `<a href="${s.line}" target="_blank" rel="noopener">LINE ${escapeHtml(s.lineId)}</a>`,
  ].join('');

  // ตารางเบอร์แต่ละฝ่าย
  document.getElementById('deptRows').innerHTML = CONFIG.DEPARTMENTS.map(d => `
    <tr>
      <td style="padding-left:22px;font-weight:600;">${escapeHtml(d.name)}</td>
      <td>ต่อ ${escapeHtml(d.ext)}</td>
      <td>${d.mobile ? escapeHtml(d.mobile) : '—'}</td>
    </tr>`).join('');

  // แผนที่ Google Maps แบบค้นหาชื่อสถานที่ (ไม่ต้องใช้ API key)
  document.getElementById('mapFrame').src =
    'https://www.google.com/maps?q=' + encodeURIComponent('สหกรณ์ออมทรัพย์กรมวิชาการเกษตร จำกัด') + '&output=embed';
});
