// ─────────────────────────────────────────────────────────────────────────────
// BigBeautifulBuys — Aadhar KYC Google Apps Script Webhook
//
// SETUP (takes ~3 minutes, completely free):
//
// 1. Open your Google Sheet
// 2. Click Extensions → Apps Script
// 3. Delete everything in the editor and paste ALL of this code
// 4. Click Save (floppy disk icon)
// 5. Click Deploy → New Deployment
//    - Type: Web App
//    - Execute as: Me
//    - Who has access: Anyone
// 6. Click Deploy → copy the Web App URL
// 7. Paste that URL into your .env file as APPS_SCRIPT_WEBHOOK_URL
// ─────────────────────────────────────────────────────────────────────────────

const SHEET_NAME = 'Aadhar Submissions';

function doPost(e) {
  try {
    // Supports both application/json and text/plain (required for browser no-cors mode)
    const payload = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(payload.headers);
      sheet.getRange(1, 1, 1, payload.headers.length)
        .setFontWeight('bold')
        .setBackground('#1a1a1a')
        .setFontColor('#C9A84C');
      sheet.setFrozenRows(1);
    }

    sheet.appendRow(payload.row);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test this function manually in Apps Script editor to verify the sheet works
function testAppend() {
  const mockPayload = {
    headers: ['Submitted At', 'Student Name', 'Student Email', 'Name on Aadhar',
              'Date of Birth', 'Gender', 'Aadhar Number', 'Address', 'Pincode'],
    row: ['23/04/2025, 10:00:00', 'Test Student', 'test@email.com',
          'Rahul Sharma', '01/01/2000', 'Male', '1234 5678 9012',
          'Mumbai, Maharashtra', '400001']
  };
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(mockPayload.headers);
  sheet.appendRow(mockPayload.row);
  Logger.log('Test row appended!');
}
