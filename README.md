# Pomodoro Timer Chrome Extension

使用 vibe coding 方式完成一個簡單的番茄鐘 Chrome extension，提供專注工作與休息的計時功能。


## 功能
- **Pomodoro (25m)**: 開始 25 分鐘專注時間。
- **Short Break (5m)**: 開始 5 分鐘短暫休息。
- **Long Break (15m)**: 開始 15 分鐘長休息。
- **Stop**: 隨時停止計時並返回主選單。
- **Live Countdown**: Popup 視窗內即時顯示倒數。
- **Notifications**: 時間到時發送系統通知（若頁面 alert 無法顯示）。

## 安裝
1. 下載或複製此專案到本地。
2. 開啟 Chrome，前往 `chrome://extensions/`。
3. 啟用右上角的「開發人員模式」。
4. 點擊左上角的「載入未封裝項目」，選擇本專案資料夾。
5. Extension 即會出現在列表中。

## 使用
1. 點擊工具列上的 extension 圖示開啟 Popup。
2. 選擇想要的計時模式（Pomodoro, Short Break, Long Break）。
3. 計時開始後，Popup 會顯示倒數計時畫面。
4. 若要取消，點擊 "Stop" 按鈕即可停止並返回選單。
5. 時間到時會顯示 "Time's up!" 並發送通知。

## 注意
- 在 `chrome://` 或 `chrome-extension://` 等特殊頁面無法顯示 alert，將改用系統通知。
- 請確保授予通知權限以獲得最佳體驗。

## 開發資訊
- Manifest V3
- 使用 alarms API 處理後台計時。
- 使用 scripting API 在頁面執行 alert。