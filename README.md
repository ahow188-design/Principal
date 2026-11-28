# 校長勇者之路

手機優先的校長甄選申論練習。十題均為原創模擬題，非歷屆試題；回憶採自我檢核，沒有 AI 評分。

## 本機啟動
安裝 Node.js 20 以上，在專案目錄執行 `npm install`、`npm run dev`。驗證指令：`npm run typecheck`、`npm test`、`npm run build`。Service Worker 需 localhost 或 HTTPS，首次載入後才能離線。

## Cloudflare Pages
連接 Git 儲存庫，建置指令 `npm run build`，輸出目錄 `dist`，使用 Node.js 20 以上。部署後以 HTTPS 開啟並先載入，再測試離線。

## Android 安裝
以 Chrome 開啟 HTTPS 網址，從選單選擇「安裝應用程式」或「加到主畫面」。語音辨識依瀏覽器、權限和網路而異，也可使用手機鍵盤語音。

## 備份
題庫原始資料位於 `src/questions.json`，使用者資料儲存於 IndexedDB。設定頁可匯出和還原完整 JSON；還原會覆蓋本機資料。清除網站資料前請先備份。
