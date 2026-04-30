// 1. ระบุ SPREADSHEET_ID ของคุณ (ดูจาก URL ของ Google Sheet)
// ตัวอย่าง: https://docs.google.com/spreadsheets/d/1ABCDEFG.../edit -> SPREADSHEET_ID คือ 1ABCDEFG...
const SPREADSHEET_ID = '1QqHWiXf_1pFpcqpTNLn-n5bn8RkXV-QE731r8mOe2yY';
const ADMIN_SHEET_NAME = 'admin';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;

    if (action === 'login') {
      const inputPassword = data.password;
      const isValid = verifyPassword(inputPassword);
      
      if (isValid) {
        return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
          .setMimeType(ContentService.MimeType.JSON);
      } else {
        return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: 'รหัสผ่านไม่ถูกต้อง' }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }

    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: 'Unknown action' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ฟังก์ชันสำหรับตอบรับ OPTIONS Request (CORS)
function doOptions(e) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400'
  };
  
  return ContentService.createTextOutput('')
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeaders(headers);
}

// ฟังก์ชันตรวจสอบรหัสผ่านจาก Sheet 'admin'
function verifyPassword(inputPassword) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const adminSheet = ss.getSheetByName(ADMIN_SHEET_NAME);
    
    if (!adminSheet) {
      throw new Error("ไม่พบ Sheet ชื่อ '" + ADMIN_SHEET_NAME + "'");
    }
    
    // ดึงข้อมูลทั้งหมดใน Sheet มาค้นหา (ค้นหาทุกช่อง)
    const dataRange = adminSheet.getDataRange();
    const values = dataRange.getValues();
    
    if (!inputPassword) return false;
    
    const targetPassword = String(inputPassword).trim();
    
    for (let i = 0; i < values.length; i++) {
      for (let j = 0; j < values[i].length; j++) {
        const cellValue = values[i][j];
        if (cellValue !== null && cellValue !== undefined && cellValue !== '') {
          if (String(cellValue).trim() === targetPassword) {
            return true; // พบรหัสผ่านที่ตรงกัน
          }
        }
      }
    }
    
    return false; // ไม่พบรหัสผ่าน
  } catch (error) {
    console.error("verifyPassword Error: " + error.message);
    throw error;
  }
}
