# BigBeautifulBuys — Student Aadhar KYC Portal

100% free stack: Tesseract.js (local OCR) + Google Apps Script (free Sheets webhook).

---

## Quick Start (3 steps, ~5 minutes)

### Step 1 — Install & run

```bash
npm install
npm start
```

Open http://localhost:3000

---

### Step 2 — Connect Google Sheets (free, no Google Cloud needed)

This uses **Google Apps Script** — it's free and built into Google Sheets.

1. Create a new [Google Sheet](https://sheets.new)
2. Click **Extensions → Apps Script**
3. Delete everything in the editor
4. Copy-paste the entire contents of `google-apps-script.js` into the editor
5. Click **Save**, then **Deploy → New Deployment**
   - Type: **Web App**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy** → copy the **Web App URL**
7. Paste that URL into `.env`:

```
APPS_SCRIPT_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
```

8. Restart the server: `npm start`

That's it — every submission will appear as a new row in your sheet.

---

## What gets captured in the Sheet

| Column | Description |
|---|---|
| Submitted At | Timestamp (IST) |
| Student Name | Entered by student |
| Student Email | Entered by student |
| Name on Aadhar | OCR extracted |
| Date of Birth | OCR extracted |
| Gender | OCR extracted |
| Aadhar Number | OCR extracted |
| Address | OCR extracted |
| Pincode | OCR extracted |

---

## Stack (all free)

| Layer | Tool | Cost |
|---|---|---|
| Frontend | Vanilla HTML/CSS/JS | Free |
| Backend | Node.js + Express | Free |
| OCR | Tesseract.js (runs locally) | Free |
| Sheets | Google Apps Script webhook | Free |

---

## Notes

- OCR runs on your server — no image is sent to any third-party API
- Uploaded images are deleted from disk immediately after processing
- Aadhar number is masked (XXXX XXXX XXXX) in the UI result screen
- Tesseract accuracy depends on image quality — advise students to upload clear, well-lit photos
