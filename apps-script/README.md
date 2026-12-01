# Vinoro Hampers — Google Sheets & Apps Script Setup Guide

This website sends commercial leads, quote bag submissions, custom hamper builds, corporate B2B quotes, AI concierge insights, and catalog subscribers directly to your Google Sheet:

- **Spreadsheet URL:** `https://docs.google.com/spreadsheets/d/1MLZHQy5yXPX063C14bcClkRVGAgD6LBtzqsCl7FHnwY/edit?gid=0#gid=0`

## Step-by-Step Deployment

1. Open the Google Sheet above (make sure you are signed in with the Google account that owns the sheet, e.g., `vinorohampers@gmail.com`).
2. In the top menu, click **Extensions → Apps Script**.
3. Delete any default code in `Code.gs` and paste the complete contents of [`apps-script/Code.gs`](./Code.gs).
4. Press **Ctrl + S** (Save) and name the project **Vinoro Hampers Commercial Webhook**.
5. Click **Deploy → New deployment**.
6. Click the gear icon next to **Select type** and choose **Web app**.
7. Set:
   - **Description:** `Vinoro Commercial Storefront v1`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
8. Click **Deploy**, review and authorize permissions (Spreadsheet + Mail alerts).
9. Copy the generated **Web app URL** (`https://script.google.com/macros/s/.../exec`).
10. Paste it into your `.env.local` (and Vercel/hosting environment variables):
    ```env
    GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
    ```
11. Restart or redeploy Next.js. All tabs (`Orders & Enquiries`, `Corporate & Bulk Quotes`, `Custom Hamper Builds`, `AI Concierge Searches`, `Lookbook Subscribers`) are created and formatted automatically on the first submission!
