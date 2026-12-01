/**
 * Vinoro Hampers — Commercial Google Sheets & Notification Apps Script
 * Target Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1MLZHQy5yXPX063C14bcClkRVGAgD6LBtzqsCl7FHnwY/edit
 *
 * SETUP:
 * 1. Open the spreadsheet above -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Execute as: Me | Who has access: Anyone.
 * 5. Authorize and copy the Web App URL into GOOGLE_APPS_SCRIPT_URL in .env.local.
 */

const SPREADSHEET_ID = '1MLZHQy5yXPX063C14bcClkRVGAgD6LBtzqsCl7FHnwY';
const NOTIFICATION_EMAIL = 'vinorohampers@gmail.com';
const BRAND_NAME = 'Vinoro Hampers';

const SHEET_SCHEMAS = {
  Orders_And_Inquiries: [
    'Timestamp',
    'Reference ID',
    'Inquiry Type',
    'Customer Name',
    'Phone / WhatsApp',
    'Email',
    'Company / Organisation',
    'Delivery City',
    'Occasion / Purpose',
    'Target Date',
    'Total Hampers',
    'Estimated Total (INR)',
    'Shipping Eligibility',
    'Hamper Items / Selection',
    'Gift Message / Customisation Notes',
    'Source Page / Channel',
    'Status',
  ],
  Corporate_Bulk_Quotes: [
    'Timestamp',
    'Reference ID',
    'Company Name',
    'Contact Person',
    'Phone / WhatsApp',
    'Work Email',
    'Quantity',
    'Selected Tier / Hamper',
    'Budget Per Hamper (INR)',
    'Estimated Order Value (INR)',
    'Custom Logo Branding',
    'Delivery City',
    'Required By Date',
    'Purpose & Notes',
    'Status',
  ],
  Custom_Hamper_Builds: [
    'Timestamp',
    'Reference ID',
    'Customer Name',
    'Phone / WhatsApp',
    'Email',
    'Delivery City',
    'Packaging Base',
    'Selected Items',
    'Quantity',
    'Per Hamper Estimate (INR)',
    'Total Estimate (INR)',
    'Ribbon & Card Message',
    'Branding Requested',
    'Status',
  ],
  AI_Concierge_Leads: [
    'Timestamp',
    'Session / Ref ID',
    'Customer Purpose Prompt',
    'Detected Occasion',
    'Detected Budget',
    'Detected Quantity',
    'Recommended Hampers',
    'AI Response Summary',
  ],
  Catalog_Subscribers: [
    'Timestamp',
    'Email or WhatsApp',
    'Interest Type',
    'Company / City',
    'Source',
  ],
};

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

function getOrCreateSheet_(ss, sheetName) {
  let sheet = ss.getSheetByName(sheetName);
  const headers = SHEET_SCHEMAS[sheetName];

  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    if (headers && headers.length) {
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setValues([headers]);
      headerRange
        .setBackground('#0f3a20')
        .setFontColor('#fdfcf8')
        .setFontWeight('bold')
        .setFontSize(10);
      sheet.setFrozenRows(1);
      sheet.autoResizeColumns(1, headers.length);
    }
  } else if (sheet.getLastRow() === 0 && headers && headers.length) {
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setValues([headers]);
    headerRange
      .setBackground('#0f3a20')
      .setFontColor('#fdfcf8')
      .setFontWeight('bold');
    sheet.setFrozenRows(1);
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
    let targetSheetName = 'Orders_And_Inquiries';
    let row = [];
    let statusColumnIndex = 0;

    if (type === 'corporate_quote') {
      targetSheetName = 'Corporate_Bulk_Quotes';
      row = [
        now,
        refId,
        data.company || '',
        data.name || '',
        data.phone || '',
        data.email || '',
        Number(data.quantity || 10),
        data.tier || data.hamperName || 'Custom Corporate Curation',
        Number(data.budgetPerHamper || 0),
        Number(data.estimatedTotal || 0),
        data.branding ? 'Yes - Logo / Custom Sleeve' : 'Standard Vinoro',
        deliveryAddress,
        data.targetDate || '',
        data.notes || data.purpose || '',
        'New Lead',
      ];
      statusColumnIndex = 15;
    } else if (type === 'custom_build') {
      targetSheetName = 'Custom_Hamper_Builds';
      const itemsText = Array.isArray(data.items) ? data.items.join(', ') : String(data.items || '');
      row = [
        now,
        refId,
        data.name || '',
        data.phone || '',
        data.email || '',
        deliveryAddress,
        data.packaging || '',
        itemsText,
        Number(data.quantity || 1),
        Number(data.perHamperEstimate || 0),
        Number(data.estimatedTotal || 0),
        data.giftNote || '',
        data.branding ? 'Yes' : 'No',
        'New Lead',
      ];
      statusColumnIndex = 14;
    } else if (type === 'ai_concierge_log') {
      targetSheetName = 'AI_Concierge_Leads';
      row = [
        now,
        refId,
        data.prompt || '',
        data.occasion || '',
        data.budget || '',
        data.quantity || '',
        Array.isArray(data.recommended) ? data.recommended.join(', ') : String(data.recommended || ''),
        String(data.summary || '').slice(0, 1000),
      ];
    } else if (type === 'subscriber') {
      targetSheetName = 'Catalog_Subscribers';
      row = [
        now,
        data.contact || data.email || data.phone || '',
        data.interest || 'Catalog & Seasonal Updates',
        deliveryAddress || data.company || '',
        data.source || 'Website Footer',
      ];
    } else {
      targetSheetName = 'Orders_And_Inquiries';
      const qty = Number(data.totalQuantity || data.quantity || 1);
      const shippingStatus =
        qty >= 30
          ? 'Pan-India Bulk Eligible (30+)'
          : (deliveryAddress.toLowerCase().indexOf('chennai') !== -1
              ? 'Chennai Local Delivery'
              : 'Chennai Delivery / Discuss Bulk Logistics');

      const itemsSummary = Array.isArray(data.items)
        ? data.items.map(function (i) { return (i.name || i) + ' x' + (i.qty || 1); }).join(' | ')
        : String(data.items || data.hamperName || '');

      row = [
        now,
        refId,
        data.inquiryMode || 'Bag Order / Quote',
        data.name || '',
        data.phone || '',
        data.email || '',
        data.company || '',
        deliveryAddress,
        data.purpose || data.occasion || '',
        data.targetDate || '',
        qty,
        Number(data.estimatedTotal || 0),
        shippingStatus,
        itemsSummary,
        data.giftNote || data.notes || '',
        data.source || 'Website Storefront',
        'New Lead',
      ];
      statusColumnIndex = 17;
    }

    const sheet = getOrCreateSheet_(ss, targetSheetName);
    sheet.appendRow(row);
    const lastRow = sheet.getLastRow();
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
    const subject = '[' + BRAND_NAME + '] New ' + type.replace(/_/g, ' ').toUpperCase() + ' — ' + refId;
    const bodyLines = [
      'New website lead captured in Google Sheet tab: ' + sheetName,
      'Reference ID: ' + refId,
      'Name: ' + (data.name || 'N/A'),
      'Phone / WhatsApp: ' + (data.phone || 'N/A'),
      'Email: ' + (data.email || 'N/A'),
      'Company: ' + (data.company || 'Individual'),
      'Delivery Address: ' + ([data.address, data.city].filter(Boolean).join(', ') || 'N/A'),
      'Quantity: ' + (data.totalQuantity || data.quantity || 1),
      'Estimated Value: INR ' + (data.estimatedTotal || 'On Quote'),
      'Notes / Message: ' + (data.giftNote || data.notes || data.purpose || 'None'),
      '',
      'Open Google Sheet: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID + '/edit',
    ];
    MailApp.sendEmail(NOTIFICATION_EMAIL, subject, bodyLines.join('\n'));
  } catch (mailErr) {
    // Do not fail webhook if email quota or permission is not enabled
  }
}
