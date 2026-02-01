# 🧮 數學小天才 - Kids Math Calculator

專為 3-6 歲幼兒設計的趣味數學學習 Web App

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Test Coverage](https://img.shields.io/badge/coverage-90%25-brightgreen)

## ✨ 功能特色

- 🎯 **基礎加減法**：數字 0-20 的加減法練習
- 🏆 **積分系統**：答對得分，連續答對有加成
- 🌙 **深色/淺色模式**：保護眼睛，隨時切換
- 🔊 **趣味音效**：按鍵音效、答對歡呼、答錯鼓勵
- 🎖️ **成就徽章**：解鎖各種成就，激勵學習
- 🎉 **動畫效果**：答對撒花、按鈕彈跳動畫
- 💾 **進度儲存**：使用 localStorage 儲存學習進度

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

### 建置專案

```bash
npm run build
```

### 執行測試

```bash
npm test
```

### 測試覆蓋率報告

```bash
npm run test:coverage
```

## 🛠️ 技術棧

- **前端框架**：React 19
- **建置工具**：Vite 7
- **CSS 框架**：Tailwind CSS 4
- **測試工具**：Vitest + React Testing Library
- **覆蓋率工具**：@vitest/coverage-v8

## 📁 專案結構

```
kids-math-calculator/
├── src/
│   ├── components/     # React 元件
│   │   ├── AchievementBadges.jsx
│   │   ├── AchievementPopup.jsx
│   │   ├── AnswerDisplay.jsx
│   │   ├── Confetti.jsx
│   │   ├── NumberPad.jsx
│   │   ├── ProblemDisplay.jsx
│   │   ├── ScoreDisplay.jsx
│   │   └── ThemeToggle.jsx
│   ├── hooks/          # 自定義 Hooks
│   │   ├── useGame.js
│   │   ├── useSound.js
│   │   └── useTheme.js
│   ├── utils/          # 工具函式
│   │   ├── achievements.js
│   │   ├── math.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tests/              # 測試檔案
├── vite.config.js
└── vitest.config.js
```

## 🎖️ 成就系統

| 徽章 | 名稱 | 條件 |
|------|------|------|
| 🌟 | 第一步 | 答對第一題 |
| 🧮 | 小小數學家 | 累計答對 10 題 |
| 🏆 | 數學高手 | 累計答對 50 題 |
| 👑 | 數學大師 | 累計答對 100 題 |
| 🔥 | 連續達人 | 連續答對 3 題 |
| ⚡ | 火力全開 | 連續答對 5 題 |
| 💎 | 完美連擊 | 連續答對 10 題 |
| 💯 | 百分達人 | 單次得到 100 分 |
| 🎯 | 分數王 | 單次得到 500 分 |

## ⌨️ 鍵盤快捷鍵

- **0-9**：輸入數字
- **Enter**：確定答案
- **Backspace**：刪除最後一位
- **Escape**：清除答案

## 📄 授權

MIT License
