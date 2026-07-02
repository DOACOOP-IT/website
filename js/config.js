// ===== ค่าตั้งต้นของเว็บไซต์ =====
const CONFIG = {
  // URL ของ Google Apps Script Web App (เว้นว่าง = ใช้ข้อมูลตัวอย่างในเครื่อง)
  API_URL: 'https://script.google.com/macros/s/AKfycbxT4iad4HIDkrDunbe7_ItUYduuMdYBIhi4K7VVYAjgE8J3joC5mkExJp9_zyLyMX_GaQ/exec',

  ORG_NAME: 'สหกรณ์ออมทรัพย์กรมวิชาการเกษตร จำกัด',
  ORG_NAME_EN: 'Department of Agriculture Savings Cooperative, Ltd.',
  PHONE: '02 940 5088-9',
  EMAIL: 'doacoop@gmail.com',
  OFFICE_HOURS: 'จันทร์–ศุกร์ 08.30–16.30 น.',
  ADDRESS: 'ถนนพหลโยธิน แขวงลาดยาว เขตจตุจักร กรุงเทพฯ 10900',
  FAX: '02 561 1502 (สหกรณ์), 02 940 6826 (ฝ่ายการเงิน)',

  // เบอร์ต่อแต่ละฝ่าย (จากเว็บเดิม)
  DEPARTMENTS: [
    { name: 'ผู้จัดการ', ext: '230', mobile: '' },
    { name: 'ฝ่ายสมาชิกสัมพันธ์', ext: '200, 203, 206-207', mobile: '084 922 3897' },
    { name: 'ฝ่ายการเงิน', ext: '212-214', mobile: '094 930 1008' },
    { name: 'ฝ่ายสินเชื่อ', ext: '223-226', mobile: '080 439 0844' },
    { name: 'ฝ่ายอำนวยการ', ext: '201, 232-234', mobile: '096 442 6011' },
    { name: 'ฝ่ายบัญชี', ext: '227-229', mobile: '062 408 2276' },
    { name: 'ฝ่ายสารสนเทศ', ext: '245', mobile: '094 880 8301' },
  ],

  // โซเชียล (จากเว็บเดิม)
  SOCIAL: {
    facebook: 'https://www.facebook.com/doacoop',
    youtube: 'https://www.youtube.com/@doaecoop',
    line: 'https://line.me/R/ti/p/@doacoop',
    lineId: '@doacoop',
  },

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
