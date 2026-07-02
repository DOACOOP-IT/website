// ===== หน้าติดต่อเรา =====

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('cAddress').textContent = CONFIG.ADDRESS;
  document.getElementById('cPhone').textContent = CONFIG.PHONE;
  document.getElementById('cEmail').textContent = CONFIG.EMAIL;
  document.getElementById('cHours').textContent = CONFIG.OFFICE_HOURS;
  document.getElementById('cMember').href = CONFIG.MEMBER_LOGIN_URL;

  // แผนที่ Google Maps แบบค้นหาชื่อสถานที่ (ไม่ต้องใช้ API key)
  document.getElementById('mapFrame').src =
    'https://www.google.com/maps?q=' + encodeURIComponent('สหกรณ์ออมทรัพย์กรมวิชาการเกษตร จำกัด') + '&output=embed';
});
