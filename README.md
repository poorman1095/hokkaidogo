# HokkaidoGo 北海道旅行日文

手機網頁 APP（PWA）：50音、告示路牌、點餐菜單、測驗、指給店員看的卡片。可加到手機主畫面，離線也能開。

## 開發

```
npm install
npm run dev       # 開發模式
npm run build     # 產生 dist/
npm run preview   # 預覽 build 結果（http://localhost:4173）
```

## 加內容

全部內容都在 `src/data/`：

- `kana.ts`：50音、漢字來源、記憶法、例字
- `signs.ts`：告示牌（`style` 決定牌子顏色：navy / yellow / green / red / blue / white / road / station / stop）
- `food.ts`：菜單單字與「看菜單練習」的菜單
- `phrases.ts`：指給店員看的句子

每一列格式：`[日文, 讀音(假名), 羅馬拼音, 中文, 英文, emoji, 小提醒?, 牌子樣式?]`

## 放到手機

網站放在 GitHub Pages：https://poorman1095.github.io/hokkaidogo/

更新網站：`npm run deploy`（會 build 並把 `dist/` 推到 `gh-pages` 分支）。用手機開網址，
iPhone：Safari 分享 →「加入主畫面」；Android：Chrome 選單 →「安裝應用程式」。

## 發音

使用手機內建語音（Web Speech API）。建議出發前先下載日文語音：

- iPhone：設定 → 輔助使用 → 朗讀內容 → 聲音 → 日文
- Android：設定 → 文字轉語音 → 安裝日文語音資料
