# 企業匹克球活動網站｜Netlify 快速測試版

這是**先測試網站版面與密碼登入流程**的簡化版本，不需要 Supabase，也沒有資料庫。

## 測試密碼
預設密碼：`pickleball123`

部署後打開 Netlify 網址，會先看到密碼頁。輸入上述密碼即可瀏覽網站。

## 部署到 Netlify
1. 解壓縮 ZIP。
2. 將 `corporate-pickleball-site` 資料夾內的所有檔案上傳到 GitHub repository 根目錄（確認 `package.json`、`app`、`lib`、`netlify.toml` 都直接位於根目錄）。
3. 在 Netlify 選 **Add new project → Import an existing project**，連接該 GitHub repository。
4. Build command 使用 `npm run build`，Publish directory 使用 `.next`；`netlify.toml` 已附上這些設定及 Node 20。
5. Deploy。部署完成後使用 `pickleball123` 登入。

## 想換測試密碼（可選）
在 Netlify 專案的 **Site configuration → Environment variables** 新增：
- Key：`SITE_PASSWORD`
- Value：你想使用的測試密碼

儲存後重新 Deploy。若沒有設定 `SITE_PASSWORD`，就使用預設密碼 `pickleball123`。

## 重要限制
- 這是臨時測試版，預設密碼是公開寫在程式設定中的，不適合正式對外使用或放置機密資料。
- 登入 Cookie 有效期為 7 天。
- 此版本沒有 `/admin` 密碼管理頁，也不會同步管理密碼；要換密碼請在 Netlify 修改 `SITE_PASSWORD` 並重新部署。
- 正式上線前應改用正式密碼管理方案、設定長且隨機的 `SITE_COOKIE_SECRET`，並加入登入限流。
- 網站仍含聯絡人、電話、Email 等待填寫欄位；對外前請補齊。
- 方案價格是提案用建議價格，正式報價前請再次確認。
