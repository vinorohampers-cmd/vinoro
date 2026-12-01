/**
 * Vinoro Hampers — Commercial Google Sheets & Notification Apps Script
 * Target Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1MLZHQy5yXPX063C14bcClkRVGAgD6LBtzqsCl7FHnwY/edit
 *
 * SETUP / UPDATE:
 * 1. Open the spreadsheet above -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and save (Ctrl + S).
 * 3. Click Deploy -> Manage deployments -> Edit (pencil) -> Version: New version -> Deploy.
 */

const SPREADSHEET_ID = '1MLZHQy5yXPX063C14bcClkRVGAgD6LBtzqsCl7FHnwY';
const NOTIFICATION_EMAIL = 'vinorohampers@gmail.com';
const BRAND_NAME = 'Vinoro Hampers';

const SHEET_SCHEMAS = {
  'Orders & Enquiries': [
    'Date & Time',
    'Reference ID',
    'Enquiry Type',
    'Customer Name',
    'Mobile Number',
    'Email Address',
    'Delivery Address',
    'Company Name',
    'Occasion / Purpose',
    'Required Date',
    'Total Hampers',
    'Estimated Amount (INR)',
    'Delivery Coverage',
    'Selected Hampers',
    'Gift Message / Notes',
    'Submitted From',
    'Order Status',
  ],
  'Corporate & Bulk Quotes': [
    'Date & Time',
    'Reference ID',
    'Customer Name',
    'Mobile Number',
    'Email Address',
    'Delivery Address',
    'Company Name',
    'Total Hampers',
    'Selected Hamper Tier',
    'Price Per Hamper (INR)',
    'Estimated Total (INR)',
    'Logo Branding',
    'Required Date',
    'Purpose & Customisation Notes',
    'Quote Status',
  ],
  'Custom Hamper Builds': [
    'Date & Time',
    'Reference ID',
    'Customer Name',
    'Mobile Number',
    'Email Address',
    'Delivery Address',
    'Packaging Type',
    'Items Selected',
    'Total Hampers',
    'Price Per Hamper (INR)',
    'Estimated Total (INR)',
    'Card & Ribbon Message',
    'Logo Branding',
    'Build Status',
  ],
  'AI Concierge Searches': [
    'Date & Time',
    'Reference ID',
    'What Customer Asked',
    'Detected Purpose',
    'Budget',
    'Quantity',
    'Recommended Hampers',
    'AI Response Summary',
  ],
  'Lookbook Subscribers': [
    'Date & Time',
    'Email or Mobile Number',
    'Requested',
    'Company / City',
    'Submitted From',
  ],
};

/**
 * Prevents Google Sheets from treating "+91...", "=...", "-...", or "@..."
 * as a formula (which previously caused "#ERROR!" in the Mobile Number column).
 */
function safeText_(value) {
  if (value === null || value === undefined) return '';
  const str = String(value).trim();
  if (!str) return '';
  if (/^[+=@-]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function getSpreadsheet_() {
  try {
    const active = SpreadsheetApp.getActiveSpreadsheet();
    if (active && active.getId() === SPREADSHEET_ID) {
      return active;
    }
  } catch (err) {
    // Fallback to openById when deployed standalone
  }
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function formatHeaderRow_(sheet, headers) {
  if (!headers || !headers.length) return;
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange
    .setBackground('#0f3a20')
    .setFontColor('#fdfcf8')
    .setFontWeight('bold')
    .setFontSize(10)
    .setVerticalAlignment('middle')
    .setWrap(true);
  sheet.setRowHeight(1, 34);
  sheet.setFrozenRows(1);

  for (let col = 1; col <= headers.length; col++) {
    const title = headers[col - 1];
    let width = 160;
    if (title.indexOf('Address') !== -1 || title.indexOf('Items') !== -1 || title.indexOf('Hampers') !== -1 || title.indexOf('Notes') !== -1 || title.indexOf('Message') !== -1 || title.indexOf('Summary') !== -1 || title.indexOf('Asked') !== -1) {
      width = 260;
    } else if (title.indexOf('Email') !== -1 || title.indexOf('Tier') !== -1 || title.indexOf('Packaging') !== -1) {
      width = 210;
    } else if (title.indexOf('Date') !== -1 || title.indexOf('Mobile') !== -1 || title.indexOf('Reference') !== -1) {
      width = 175;
    }
    sheet.setColumnWidth(col, width);
  }
}

function getOrCreateSheet_(ss, sheetName) {
  let sheet = ss.getSheetByName(sheetName);
  const headers = SHEET_SCHEMAS[sheetName];

  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    formatHeaderRow_(sheet, headers);
  } else if (sheet.getLastRow() === 0) {
    formatHeaderRow_(sheet, headers);
  }

  return sheet;
}

function applyStatusValidation_(sheet, rowIndex, colIndex) {
  if (!colIndex) return;
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(
      ['New Lead', 'Contacted (<24h)', 'Quote Sent', 'Confirmed', 'Dispatched', 'Completed', 'Closed'],
      true
    )
    .setAllowInvalid(true)
    .build();
  sheet.getRange(rowIndex, colIndex).setDataValidation(rule);
}

function jsonResponse_(payload, statusCode) {
  return ContentService.createTextOutput(
    JSON.stringify(Object.assign({ ok: statusCode < 400, status: statusCode }, payload))
  ).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const ss = getSpreadsheet_();
  return jsonResponse_(
    {
      service: 'Vinoro Hampers Commercial Webhook',
      spreadsheetName: ss.getName(),
      spreadsheetId: ss.getId(),
      availableTabs: Object.keys(SHEET_SCHEMAS),
      timestamp: new Date().toISOString(),
    },
    200
  );
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(rawBody);
    const ss = getSpreadsheet_();
    const now = new Date();
    const refId =
      data.referenceId ||
      'VIN-' + Utilities.formatDate(now, 'Asia/Kolkata', 'yyMMdd-HHmm') + '-' + Math.floor(100 + Math.random() * 900);

    const type = String(data.type || 'order_inquiry').toLowerCase();
    const deliveryAddress = [data.address, data.city].filter(Boolean).join(', ');
    let targetSheetName = 'Orders & Enquiries';
    let row = [];
    let statusColumnIndex = 0;

    if (type === 'corporate_quote') {
      targetSheetName = 'Corporate & Bulk Quotes';
      row = [
        now,
        safeText_(refId),
        safeText_(data.name),
        safeText_(data.phone),
        safeText_(data.email),
        safeText_(deliveryAddress),
        safeText_(data.company),
        Number(data.quantity || 10),
        safeText_(data.tier || data.hamperName || 'Custom Corporate Curation'),
        Number(data.budgetPerHamper || 0),
        Number(data.estimatedTotal || 0),
        data.branding ? 'Yes - Custom Logo / Sleeve' : 'Standard Vinoro',
        safeText_(data.targetDate),
        safeText_(data.notes || data.purpose),
        'New Lead',
      ];
      statusColumnIndex = 15;
    } else if (type === 'custom_build') {
      targetSheetName = 'Custom Hamper Builds';
      const itemsText = Array.isArray(data.items) ? data.items.join(', ') : String(data.items || '');
      row = [
        now,
        safeText_(refId),
        safeText_(data.name),
        safeText_(data.phone),
        safeText_(data.email),
        safeText_(deliveryAddress),
        safeText_(data.packaging),
        safeText_(itemsText),
        Number(data.quantity || 1),
        Number(data.perHamperEstimate || 0),
        Number(data.estimatedTotal || 0),
        safeText_(data.giftNote),
        data.branding ? 'Yes' : 'No',
        'New Lead',
      ];
      statusColumnIndex = 14;
    } else if (type === 'ai_concierge_log') {
      targetSheetName = 'AI Concierge Searches';
      row = [
        now,
        safeText_(refId),
        safeText_(data.prompt),
        safeText_(data.occasion),
        safeText_(data.budget),
        safeText_(data.quantity),
        safeText_(Array.isArray(data.recommended) ? data.recommended.join(', ') : String(data.recommended || '')),
        safeText_(String(data.summary || '').slice(0, 1000)),
      ];
    } else if (type === 'subscriber') {
      targetSheetName = 'Lookbook Subscribers';
      row = [
        now,
        safeText_(data.contact || data.email || data.phone),
        safeText_(data.interest || 'Catalog & Seasonal Updates'),
        safeText_(deliveryAddress || data.company),
        safeText_(data.source || 'Website Footer'),
      ];
    } else {
      targetSheetName = 'Orders & Enquiries';
      const qty = Number(data.totalQuantity || data.quantity || 1);
      const shippingStatus =
        qty >= 30
          ? 'Pan-India Bulk Delivery (30+)'
          : (deliveryAddress.toLowerCase().indexOf('chennai') !== -1
              ? 'Chennai Doorstep Delivery'
              : 'Chennai Delivery / Confirm Bulk Logistics');

      const itemsSummary = Array.isArray(data.items)
        ? data.items.map(function (i) { return (i.name || i) + ' x ' + (i.qty || 1); }).join(' | ')
        : String(data.items || data.hamperName || '');

      row = [
        now,
        safeText_(refId),
        safeText_(data.inquiryMode || 'Bag Order / Quote'),
        safeText_(data.name),
        safeText_(data.phone),
        safeText_(data.email),
        safeText_(deliveryAddress),
        safeText_(data.company),
        safeText_(data.purpose || data.occasion),
        safeText_(data.targetDate),
        qty,
        Number(data.estimatedTotal || 0),
        shippingStatus,
        safeText_(itemsSummary),
        safeText_(data.giftNote || data.notes),
        safeText_(data.source || 'Website Storefront'),
        'New Lead',
      ];
      statusColumnIndex = 17;
    }

    const sheet = getOrCreateSheet_(ss, targetSheetName);
    sheet.appendRow(row);
    const lastRow = sheet.getLastRow();

    // Format date & clean text wrapping so every field is immediately readable
    const rowRange = sheet.getRange(lastRow, 1, 1, row.length);
    rowRange.setWrap(true).setVerticalAlignment('top').setFontSize(10);
    sheet.getRange(lastRow, 1).setNumberFormat('dd mmm yyyy, hh:mm am/pm');

    if (statusColumnIndex > 0) {
      applyStatusValidation_(sheet, lastRow, statusColumnIndex);
    }

    // Send instant notification email for customer leads (skip passive AI logs)
    if (type !== 'ai_concierge_log' && NOTIFICATION_EMAIL) {
      sendLeadAlertEmail_(type, refId, data, targetSheetName);
    }

    return jsonResponse_(
      {
        referenceId: refId,
        sheet: targetSheetName,
        row: lastRow,
        recordedAt: now.toISOString(),
      },
      200
    );
  } catch (error) {
    return jsonResponse_(
      {
        error: error && error.message ? error.message : String(error),
      },
      500
    );
  } finally {
    try {
      lock.releaseLock();
    } catch (e) {}
  }
}

function sendLeadAlertEmail_(type, refId, data, sheetName) {
  try {
    const subject = '[' + BRAND_NAME + '] New ' + sheetName + ' — ' + refId;
    const bodyLines = [
      'New website lead saved in Google Sheet tab: ' + sheetName,
      'Reference ID: ' + refId,
      'Customer Name: ' + (data.name || 'N/A'),
      'Mobile Number: ' + (data.phone || 'N/A'),
      'Email Address: ' + (data.email || 'N/A'),
      'Delivery Address: ' + ([data.address, data.city].filter(Boolean).join(', ') || 'N/A'),
      'Company Name: ' + (data.company || 'Individual'),
      'Total Hampers: ' + (data.totalQuantity || data.quantity || 1),
      'Estimated Amount: INR ' + (data.estimatedTotal || 'On Quote'),
      'Gift Message / Notes: ' + (data.giftNote || data.notes || data.purpose || 'None'),
      '',
      'Open Google Sheet: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID + '/edit',
    ];
    MailApp.sendEmail(NOTIFICATION_EMAIL, subject, bodyLines.join('\n'));
  } catch (mailErr) {
    // Do not fail webhook if email quota or permission is not enabled
  }
}
