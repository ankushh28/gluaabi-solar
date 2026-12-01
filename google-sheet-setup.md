# Get every enquiry in a Google Sheet (free, about 10 minutes)

If you skip this, the form still works: it opens WhatsApp with the customer's details filled in. With this set up, every enquiry also lands in a Google Sheet automatically.

1. Open Google Sheets and create a new sheet. Name it **Solar Leads**.
2. In the first row, type these headings:
   `Time | Name | Phone | Area | Type | Bill | Estimate | Message | Page | Source`
3. Click **Extensions → Apps Script**. Delete everything there and paste this code:

```js
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var p = e.parameter;
  sheet.appendRow([
    p.time || new Date(), p.name, "'" + p.phone, p.area, p.type,
    p.bill, p.estimate, p.message, p.page, p.source
  ]);
  return ContentService.createTextOutput("ok");
}
```

4. Click **Deploy → New deployment**. Under "Select type", choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy** and allow access when Google asks.
6. Copy the **Web app URL** (it ends in `/exec`).
7. Open `lib/site.ts` and paste it here:

```ts
sheetUrl: "https://script.google.com/macros/s/XXXX/exec",
```

8. Run `npm run build`, upload the `out` folder again, and submit a test enquiry. A new row should appear in the sheet within a few seconds.

**Tip:** in the Google Sheets app on your phone, turn on notifications (**Tools → Notification settings**) so you're alerted for every new lead.
