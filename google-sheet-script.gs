// Paste into Extensions > Apps Script of an empty Google Sheet.
const COLS = ["id","time","lat","lng","animal","state","note","source"];

function sheet_() {
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (s.getLastRow() === 0) s.appendRow(COLS);
  return s;
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const r = JSON.parse(e.postData.contents);
    if (!r.id || !isFinite(r.lat) || !isFinite(r.lng)) return json_({ok: false});
    const s = sheet_();
    const ids = s.getRange(1, 1, s.getLastRow(), 1).getValues().map(String);
    if (ids.indexOf(String(r.id)) === -1) {
      s.appendRow(COLS.map(function (c) {
        if (c === "lat" || c === "lng") return Number(r[c]);
        const v = String(r[c] || "").slice(0, 200);
        return /^[=+\-@]/.test(v) ? "'" + v : v;   // stop text being run as a formula
      }));
    }
    return json_({ok: true});
  } finally {
    lock.releaseLock();
  }
}
function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  return json_(rows.map(function (row) {
    const o = {};
    COLS.forEach(function (c, i) { if (c !== "note") o[c] = row[i]; });
    return o;
  }));
}
