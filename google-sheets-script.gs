// Paste into your Google Sheet: Extensions > Apps Script
const SHEET = 'Expenses';
const HEAD = ['ID', 'Date', 'Time', 'Category', 'Amount', 'Note'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const ops = JSON.parse(e.postData.contents).ops;
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sh = book.getSheetByName(SHEET) || book.insertSheet(SHEET);
    if (sh.getLastRow() === 0) { sh.appendRow(HEAD); sh.setFrozenRows(1); }
    const rows = sh.getDataRange().getValues().slice(1);
    const map = new Map(rows.map(r => [String(r[0]), r]));
    ops.forEach(o => {
      if (o.op === 'delete') map.delete(o.id);
      else map.set(o.id, [o.id, o.date, o.time, o.category, o.amount, safe(o.note)]);
    });
    const out = [...map.values()].map(r => { r[5] = safe(r[5]); return r; });
    if (rows.length) sh.getRange(2, 1, rows.length, HEAD.length).clearContent();
    if (out.length) sh.getRange(2, 1, out.length, HEAD.length).setValues(out);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Stops a note such as "=1+1" from running as a formula
function safe(v) {
  v = String(v);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
