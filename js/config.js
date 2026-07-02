// ===== ค่าตั้งต้นของเว็บไซต์ =====
const CONFIG = {
  // URL ของ Google Apps Script Web App (เว้นว่าง = ใช้ข้อมูลตัวอย่างในเครื่อง)
  API_URL: 'https://script.google.com/macros/s/AKfycbxT4iad4HIDkrDunbe7_ItUYduuMdYBIhi4K7VVYAjgE8J3joC5mkExJp9_zyLyMX_GaQ/exec',

  ORG_NAME: 'สหกรณ์ออมทรัพย์กรมวิชาการเกษตร จำกัด',
  ORG_NAME_EN: 'Department of Agriculture Savings Cooperative, Ltd.',
  PHONE: '0 2579 0151',
  EMAIL: 'saraban@doacoop.com',
  OFFICE_HOURS: 'จันทร์–ศุกร์ 08.30–16.30 น.',
  ADDRESS: 'ภายในบริเวณกรมวิชาการเกษตร เกษตรกลาง แขวงลาดยาว เขตจตุจักร กรุงเทพฯ 10900',

  // ลิงก์ระบบภายนอก (ระบบสมาชิกเดิม)
  MEMBER_LOGIN_URL: 'https://www.doacoop.com/',

  // หมวดข่าว
  CATEGORIES: [
    { value: 'ข่าวประชาสัมพันธ์', chip: 'chip-pr' },
    { value: 'ประกาศ/ระเบียบ', chip: 'chip-notice' },
    { value: 'จัดซื้อจัดจ้าง', chip: 'chip-procure' },
    { value: 'บริการสมาชิก', chip: 'chip-member' },
  ],
};

// คืนชื่อคลาสป้ายสีตามหมวดข่าว
function catChipClass(cat) {
  const c = CONFIG.CATEGORIES.find(x => x.value === cat);
  return c ? c.chip : 'chip-pr';
}
