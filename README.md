# Yen Budget

## 1. Put it on GitHub Pages
1. On GitHub, create a new **public** repository, e.g. `budget`.
2. **Add file > Upload files**: upload all the files from this folder, then commit.
3. **Settings > Pages**: Source "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a minute or two, open `https://YOUR-USERNAME.github.io/budget/` on your phone.
5. Add to home screen. iPhone: Safari > Share > Add to Home Screen. Android: Chrome menu > Add to Home screen.

Do step 5 first, then use the app from that icon. On iPhone the icon keeps its own data, separate from Safari.

## 2. Connect Google Sheets
1. Create a new blank Google Sheet.
2. In it: **Extensions > Apps Script**. Delete what is there, paste all of `google-sheets-script.gs`, Save.
3. **Deploy > New deployment**, type **Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy.
4. Authorize it. Google warns that the app is unverified because it is your own script: **Advanced > Go to project**.
5. Copy the **Web app URL** (ends in `/exec`).
6. In the budget app: **Settings**, paste the link, tap **Save link and send all**.
7. When it says "All changes sent", check the `Expenses` tab in your sheet.

Keep the link private: anyone who has it can change the Expenses tab. Never commit it to GitHub.

## Good to know
- Sync is one-way (app to sheet). Edits made in the `Expenses` tab are not read by the app and may be overwritten. Do your own charts in another tab.
- Budget and income are not sent to the sheet. They are included in the backup file.
- If you change the script later: Deploy > Manage deployments > Edit > Version: New version.
