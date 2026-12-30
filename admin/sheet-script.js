// The small Google Apps Script that keeps enquiries in a Google Sheet. The admin panel copies it with your key filled in.
window.FD_SHEET_SCRIPT = `// FullDesk enquiries. Keep this key private: it opens your enquiries in the admin panel.
const KEY = '__KEY__';
const HEAD = ['Id', 'Date', 'Status', 'Name', 'Contact', 'Business', 'Type', 'Services', 'Details'];
const STATUS = ['New', 'Contacted', 'Proposal sent', 'Won', 'Closed'];

function sheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let s = book.getSheetByName('Enquiries');
  if (!s) { s = book.insertSheet('Enquiries'); s.appendRow(HEAD); s.setFrozenRows(1); }
  return s;
}
function reply_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() { return reply_({ ok: true }); }

function doPost(e) {
  let d; try { d = JSON.parse(e.postData.contents); } catch (x) { return reply_({ ok: false }); }
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const s = sheet_(), t = (k, n) => String(d[k] || '').trim().slice(0, n);
    if (d.action === 'add') {
      if (!t('name', 150) || !t('reach', 150)) return reply_({ ok: false });
      const row = [Utilities.getUuid(), Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm'), 'New', t('name', 150), t('reach', 150), t('business', 150), t('kind', 90), t('services', 600), t('note', 4000)];
      // stored as plain text, so nothing a visitor types can run as a formula
      s.getRange(s.getLastRow() + 1, 1, 1, row.length).setNumberFormat('@').setValues([row]);
      try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'New website enquiry', HEAD.slice(3).map((h, i) => h + ': ' + row[i + 3]).join('\\n')); } catch (x) {}
      return reply_({ ok: true });
    }
    if (d.key !== KEY) return reply_({ ok: false, error: 'key' });
    const all = s.getDataRange().getDisplayValues().slice(1);
    if (d.action === 'list') return reply_({ ok: true, rows: all.reverse().slice(0, 500) });
    const n = all.findIndex(r => r[0] === d.id);
    if (n < 0) return reply_({ ok: false, error: 'missing' });
    if (d.action === 'status' && STATUS.includes(d.status)) { s.getRange(n + 2, 3).setValue(d.status); return reply_({ ok: true }); }
    if (d.action === 'delete') { s.deleteRow(n + 2); return reply_({ ok: true }); }
    return reply_({ ok: false });
  } finally { lock.releaseLock(); }
}
`;
