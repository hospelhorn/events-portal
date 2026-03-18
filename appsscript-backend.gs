/**
 * BigID Events Portal — Google Apps Script Backend
 * 
 * Deploy as Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 * 
 * Receives a POST with one show's progress and appends a row.
 * The playbook sends one request per show when you hit "Save to Drive".
 */

const SHEET_NAME = 'Events Portal Log';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      const headers = ['Timestamp', 'Show', 'Dates', 'Total %', 'Done', 'Total', 'Phase Status', 'Checked Items', 'Source'];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#f3f1fa');
      sheet.setFrozenRows(1);
      sheet.setColumnWidth(1, 180);
      sheet.setColumnWidth(2, 200);
      sheet.setColumnWidth(7, 300);
      sheet.setColumnWidth(8, 400);
    }

    sheet.appendRow([
      data.timestamp   || new Date().toISOString(),
      data.show        || '',
      data.dates       || '',
      data.totalPct    || 0,
      data.done        || 0,
      data.total       || 0,
      data.phaseStatus || '',
      data.checkedItems|| '',
      data.source      || 'Events Portal'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', show: data.show }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('BigID Events Portal backend is running.')
    .setMimeType(ContentService.MimeType.TEXT);
}
