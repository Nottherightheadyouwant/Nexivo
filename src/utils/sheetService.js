/**
 * Google Sheets Lead Sync Service (0 Backend Cost)
 * Sends website enquiries into a Google Sheet through a Google Apps Script web app.
 * The URL comes from VITE_GOOGLE_SHEET_URL (set in .env locally and in Vercel).
 */

const DEFAULT_SHEET_URL = 'https://script.google.com/macros/s/AKfycbzZe-yxYcEQs7yfglDP50Xt39cOEsidILQQXJhwzr_vy4SgNJvBbR76_QAUQPFG7EOOlA/exec';

export const getSheetUrl = () => import.meta.env.VITE_GOOGLE_SHEET_URL || DEFAULT_SHEET_URL;

/**
 * Sends lead data directly to Google Sheet via Apps Script Webhook
 * @param {Object} leadData - { name, email, phone, service, source, message }
 */
export const submitToGoogleSheet = async (leadData) => {
  const sheetUrl = getSheetUrl();
  
  const payload = {
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    name: leadData.name || leadData.nameInput || 'N/A',
    email: leadData.email || 'N/A',
    phone: leadData.phone || 'N/A',
    service: leadData.service || leadData.serviceInterest || 'General Inquiry',
    source: leadData.source || 'Nexivo Website Form',
    message: leadData.message || leadData.websiteUrl || '',
    website: leadData.honeypot || '' // spam trap: real visitors never fill this
  };

  if (!sheetUrl) {
    return { success: true, simulated: true, payload };
  }

  try {
    // no-cors is required because Google Apps Script answers with a redirect.
    // text/plain keeps this a "simple" request; keepalive lets it finish if the visitor
    // is sent straight to WhatsApp in a new tab.
    await fetch(sheetUrl, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    return { success: true, simulated: false };
  } catch (error) {
    console.error('[Google Sheet Sync] Error submitting to Google Sheet:', error);
    return { success: false, error };
  }
};

/**
 * Google Apps Script code for the leads spreadsheet.
 * Paste into Extensions > Apps Script, then Deploy > Manage deployments > Edit > New version.
 * It rejects obvious spam: filled spam-trap field, missing contact details, or oversized fields.
 */
export const GOOGLE_APPS_SCRIPT_CODE = `/** @OnlyCurrentDoc */
function doPost(e) {
  try {
    var data = {};
    if (e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) { data = e.parameter || {}; }
    } else {
      data = e.parameter || {};
    }

    // Spam trap: hidden field that real visitors never see or fill.
    if (data.website) return reply("ignored");

    var clean = function (v, max) { return String(v || "").replace(/^[=+@-]/, "'").slice(0, max); };
    var name = clean(data.name, 100);
    var email = clean(data.email, 150);
    var phone = clean(data.phone, 30);
    if (!name || (!email && !phone) || name === "N/A") return reply("missing details");

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      name, email, phone,
      clean(data.service, 100),
      clean(data.source, 100),
      clean(data.message, 2000)
    ]);
    return reply("success");
  } catch (error) {
    return reply("error");
  }
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify({ result: result }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
