// Google Apps Script — เก็บคำอวยพร "Tree of Rebirth" ลง Google Sheet
// ถ้าใส่ SHEET_ID ด้านล่าง จะใช้ชีตนั้น ถ้าเว้นว่างจะสร้างชีตใหม่ใน Drive ให้อัตโนมัติ
const SHEET_ID = '1EeNbmroAP9yPwo7egWv8WngUaQyNuPy7YzD84kvmjxE';
const HEADERS = ['time', 'name', 'message', 'color'];
const COLORS = ['#ff6fa8', '#f5b400', '#2fc48d', '#4aa8ff'];

function getSheet_() {
  const props = PropertiesService.getScriptProperties();
  const id = SHEET_ID || props.getProperty('SHEET_ID');
  let sh;
  if (id) {
    sh = SpreadsheetApp.openById(id).getSheets()[0];
  } else {
    const ss = SpreadsheetApp.create('Tree of Rebirth – Wishes');
    props.setProperty('SHEET_ID', ss.getId());
    sh = ss.getSheets()[0];
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.appendRow([new Date('2026-12-01'), 'น้องแอนนา', 'ขอให้ทุกคนมีความสุขมาก ๆ สุขภาพแข็งแรง ปีใหม่นี้สมหวังทุกอย่างเลยนะคะ', COLORS[0]]);
    sh.appendRow([new Date('2026-12-02'), 'พี่บิว', 'ขอให้มีความสุขทุกวัน', COLORS[2]]);
    sh.appendRow([new Date('2026-12-03'), 'ผู้มาเยือน', 'ต้นไม้แห่งการเกิดใหม่ สวยมาก', COLORS[1]]);
  }
  return sh;
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const clean = (s, n) => String(s || '').replace(/^[=+\-@]/, "'$&").slice(0, n);
  const color = COLORS.indexOf(d.color) >= 0 ? d.color : COLORS[0];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet_().appendRow([new Date(), clean(d.name, 40), clean(d.message, 300), color]);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

function doGet() {
  const rows = getSheet_().getDataRange().getValues().slice(1);
  return json_(rows.map(r => ({ time: r[0], name: String(r[1]), message: String(r[2]), color: r[3] })));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
