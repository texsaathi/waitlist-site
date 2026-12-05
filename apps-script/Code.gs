/**
 * Texsaathi waitlist -> Google Sheet
 * 1. Create a Google Sheet, then Extensions > Apps Script, paste this file.
 * 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 3. Copy the web-app URL into NEXT_PUBLIC_SHEET_ENDPOINT.
 */
const SHEET_NAME = 'Waitlist';
const BASE = 500; // first signup gets queue #501 (match NEXT_PUBLIC_WAITLIST_BASE)
const HEADERS = ['Timestamp', 'Name', 'WhatsApp', 'Deals in', 'Language', 'Source', 'Referred by', 'Referral code', 'Referrals'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS);

    const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).getValues() : [];

    // Same WhatsApp number joining twice: return the original code and position
    for (let i = 0; i < rows.length; i++) {
      if (String(rows[i][2]) === String(d.whatsapp)) return out({ ok: true, code: rows[i][7], position: BASE + i + 1 });
    }

    const position = BASE + rows.length + 1;
    const code = 'TEX' + position;
    sh.appendRow([d.timestamp || new Date(), d.name, "'" + d.whatsapp, (d.deals || []).join(', '), d.lang, d.source, d.ref || '', code, 0]);

    // Credit the referrer
    if (d.ref) {
      for (let i = 0; i < rows.length; i++) {
        if (rows[i][7] === d.ref) {
          sh.getRange(i + 2, 9).setValue((Number(rows[i][8]) || 0) + 1);
          break;
        }
      }
    }
    return out({ ok: true, code: code, position: position });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
