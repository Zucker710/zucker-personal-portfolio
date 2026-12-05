# Zucker 個人求職網站 — Claude 遷移與開發操作指南

版本：2026-12-05  
目標：把現有網站完整交給 Claude 持續開發，保留 GitHub 作為版本控制與備份，使用 GitHub Pages 發布公開網站。

---

## 0. 先理解工具各自負責什麼

| 工具 | 負責工作 | 是否等於網站主機 |
|---|---|---|
| Claude Projects | 保存專案背景、規格、履歷事實與常用指示；適合聊天式討論 | 否 |
| Claude Code | 讀取整個本機資料夾、編輯多個程式檔、執行命令與檢查 | 否 |
| GitHub | 保存程式碼、圖片、版本紀錄，方便備份與回復 | 否（可串接 Pages） |
| GitHub Pages | 從 GitHub Repository 發布靜態網站 | **是，負責提供公開網站** |
| Vercel / Netlify | 可部署靜態網站，也能在有需要時提供 Functions 等延伸能力 | 是 |

**本專案建議組合：Claude Code + GitHub + GitHub Pages。** Claude 協助開發，GitHub 管版本，Pages 上線。Claude 本身不會因為你上傳檔案就自動成為正式網站主機。

## 1. 專案結構與核心入口

解壓縮後，預期目錄如下：

```text
zucker-personal-portfolio/
├── index.html                   # 首頁；網站主要入口
├── resume.html                  # 可列印／另存 PDF 的履歷頁
├── styles.css                   # 顏色、排版、響應式與動畫
├── script.js                    # 中英文切換、手機導覽、滾動顯示
├── README.md                    # 專案簡介與基本部署方式
├── CLAUDE.md                    # Claude Code 每次接手時需遵守的專案規則
├── PROJECT_BRIEF.md             # 個人資料與可公開事實的唯一依據
├── CLAUDE_HANDOFF_PROMPT.md     # 第一次交給 Claude 的接手指令
├── MIGRATION_GUIDE_CLAUDE.md    # 本操作指南
├── .gitignore                   # 排除系統暫存與機密檔案
└── assets/
    ├── favicon.svg              # 瀏覽器小圖示
    ├── profile-photo.webp       # 首頁正式形象照
    └── graduation-group-optional.webp # 候選畢業合照；未獲同意前不顯示
```

### 核心檔案如何分工

- `index.html`：內容骨架與區塊順序；要改標題、文案、聯絡方式，先看這裡。
- `styles.css`：顏色、字體、間距、卡片、手機版斷點、動畫。
- `script.js`：不存放履歷內容；只處理語言切換、手機選單與進場效果。
- `resume.html`：單頁列印履歷，與首頁是分開的 HTML。
- `assets/`：所有本機圖片與 icon。避免把大圖片用 Base64 塞進 HTML。
- `PROJECT_BRIEF.md`：內容事實來源。網站程式與這份資料不一致時，先確認事實，不可自行猜測。
- `CLAUDE.md`：開發守則。Claude Code 會把根目錄的這份檔案作為專案指示讀取。

## 2. 技術堆疊、Dependencies 與環境變數

### 現況盤點

| 項目 | 現況 | 意義 |
|---|---|---|
| HTML | HTML5 | 網頁語意與內容 |
| CSS | 原生 CSS3 | 視覺系統、RWD、動畫 |
| JavaScript | 原生瀏覽器 JavaScript | 互動，不需編譯 |
| Framework | 無 | 沒有 React / Vue / Next.js |
| Package manager | 無 | 沒有 `package.json`、不用 `npm install` |
| Build | 無 | 沒有 `npm run build` |
| Backend / Database | 無 | 目前是純靜態個人作品集，不存取伺服器資料 |
| Environment variables | 無 | 不需要 `.env` |
| Hosting | GitHub Pages | 適合目前純靜態網站 |

**不要為了看起來更專業而先重構技術。** 現有需求使用靜態網站就能完成，維護成本低、部署簡單、也容易讓初學者理解。

### 何時才需要後端？

只有當你真的需要以下功能時才評估後端：
- 聯絡表單需要伺服器接收、寄送與防垃圾訊息；
- 有登入、後台、資料庫或動態內容；
- 要保存使用者提交的資料或管理大量內容。

目前網站的 Email 使用 `mailto:`，無須後端。若未來需要表單，可先比較 Formspree、Netlify Forms 等表單服務；若需要資料庫或登入，再評估 Supabase 或 serverless functions。任何 API secret 都不能直接寫進瀏覽器端 HTML/JS。

## 3. 遷移方案 A：用 Claude Projects 保存專案知識

適合：先讓 Claude 理解網站定位、履歷事實、設計原則，再分階段討論內容。

1. 開啟 Claude：<https://claude.ai/>。
2. 進入 **Projects**，選擇 **New Project**。
3. 名稱可設為 `Zucker — Personal Portfolio`。
4. 在 Project Instructions 貼上以下文字：

   ```text
   請以資深前端工程師、編輯式視覺設計師與履歷內容編輯的角度協助我。
   一律先閱讀 PROJECT_BRIEF.md 與 CLAUDE.md。網站預設使用繁體中文，保留英文切換。
   不可杜撰工作日期、績效數字、證照或語言能力。保留 Editorial Modern 設計方向。
   目前是純 HTML/CSS/原生 JavaScript 靜態網站；沒有必要時不要改成框架或加入後端。
   回覆請用繁體中文與 Windows 初學者看得懂的步驟。
   ```

5. 將 `PROJECT_BRIEF.md`、`CLAUDE.md`、`README.md`、`MIGRATION_GUIDE_CLAUDE.md` 加到 Project Knowledge。
6. 如希望 Claude 在聊天裡參考具體程式碼，再加入 `index.html`、`styles.css`、`script.js`、`resume.html`；圖片可分別上傳，不需每次重傳。
7. 若 GitHub Repository 已建立，可在 Project Knowledge 的 `+` 選單選 GitHub，登入並選取該 Repository。完成後可使用同步功能更新知識來源。

**重要：** Claude Projects 的專案知識可供該 Project 內不同聊天使用；一般獨立聊天不會自動共享所有 Project 對話內容。重要資訊應寫在 Project Knowledge，而不是只留在聊天紀錄。可用的上傳方式與限制會隨產品更新，請以官方說明為準。

## 4. 遷移方案 B：用 Claude Code 直接開啟整個資料夾（推薦用於真正改程式）

適合：同時修改 HTML/CSS/JS、檢查圖片路徑、執行本機測試與準備 Git commit。

### 步驟 1：解壓縮到固定位置

例如解壓到：

```text
C:\Users\你的Windows帳號\Documents\Projects\zucker-personal-portfolio
```

避免把工作資料夾放在暫存下載目錄；之後所有修改都在這個資料夾進行。

### 步驟 2：安裝 Claude Code

最簡單方式：安裝 Claude Desktop，登入後開啟 Code 功能，選取剛解壓縮的專案資料夾。

若使用 PowerShell CLI，依 Claude 官方安裝文件執行：

```powershell
irm https://claude.ai/install.ps1 | iex
```

安裝完成後關閉並重新開啟 PowerShell，檢查：

```powershell
claude --version
```

若找不到指令，先重新開啟終端機，再檢查 PATH；不要重複安裝多個版本。

### 步驟 3：在專案目錄啟動 Claude Code

```powershell
cd "$HOME\Documents\Projects\zucker-personal-portfolio"
claude
```

首次啟動依畫面登入並檢查工作目錄。Claude Code 可讀取該目錄與子資料夾、查看 Git 狀態、編輯檔案和執行終端機命令。請只在你信任的專案資料夾內授權檔案操作。

### 步驟 4：發送第一次接手指令

先將 `CLAUDE_HANDOFF_PROMPT.md` 的全文貼給 Claude。這份指令要求 Claude 先盤點、不先大改，避免它一開始就把原專案重寫掉。

### 步驟 5：本機預覽

本專案無需編譯。Windows 若已安裝 Python，可在專案根目錄執行：

```powershell
py -m http.server 8000
```

再用瀏覽器開啟：<http://localhost:8000>。停止伺服器時回到 PowerShell 按 `Ctrl + C`。

如果沒有 Python，也可直接雙擊 `index.html` 預覽；但本機 HTTP 伺服器比較接近正式網站環境。

## 5. 分批匯入與 Context 管理

本專案目前很小，原始碼與兩張照片可以整包處理，不需要特地拆成多個批次。對未來擴大版本，採用以下方式：

### 第一批：核心規格（先上傳）
- `CLAUDE.md`
- `PROJECT_BRIEF.md`
- `README.md`
- `MIGRATION_GUIDE_CLAUDE.md`

先要求 Claude 回述網站目的、技術堆疊、不可更動的事實和待確認問題。

### 第二批：程式核心
- `index.html`
- `styles.css`
- `script.js`
- `resume.html`

一次只指定一個修改目標，例如「調整 Hero 照片裁切，但不要改動其他區塊」。修改完成後，要求 Claude 說明改了哪些檔案與測試結果。

### 第三批：資產與證明
- `assets/profile-photo.webp`
- `assets/graduation-group-optional.webp`
- 日後才加入的作品截圖、證照遮罩版或其他視覺素材。

照片不需要轉成文字或貼入聊天；保留檔案和相對路徑即可。

### 每次任務的 Context 範本

```text
本次任務只修改：[指定區塊或檔案]
預期成果：[描述畫面或行為]
不可變更：[例如色彩、導覽、語言切換、既有資料]
請先檢查相關檔案，再提出最小修改方案。
完成後請列出：修改檔案、主要差異、測試方式、未解決問題。
不要重寫未涉及的模組，也不要杜撰內容。
```

### 避免 Context 混亂
- 一個聊天處理一個主要任務：例如「首頁排版」、「履歷內容」、「手機版檢查」。
- 跨聊天仍需共用的資訊寫入 `PROJECT_BRIEF.md` 或 `CLAUDE.md`。
- 每次大改前先建立 Git commit，方便回復。
- 不要一次貼進大量無關對話歷史；用專案簡介與明確任務代替。
- 不要讓 Claude 一次「全面重新設計、重構、加後端、部署」；拆成盤點、設計、實作、測試、部署五步。
- 讓 Claude 每次回報真實測試結果，不接受「已完成」但沒有測試依據的說法。

## 6. GitHub 版本控制與部署

### 步驟 1：建立 Repository

1. 開啟 <https://github.com/new>。
2. Repository name 建議 `zucker-personal-portfolio`。
3. 若想讓 GitHub Pages 在 GitHub Free 下直接公開，選擇 Public；如果有隱私考量，先不要推送履歷或照片，或先確認目前方案和 Pages 可見性規則。
4. 不要在建立時另外產生 README（本專案已附 README），避免第一次上傳時出現檔案衝突。

### 步驟 2：上傳專案

簡易方法：進入新 Repository → **Add file → Upload files** → 將專案根目錄中的所有檔案與 `assets` 資料夾內容拖入 → Commit changes。

較穩定的長期方法是安裝 GitHub Desktop，將解壓縮資料夾加入本機 Repository，往後每次修改都按流程：

1. Claude Code 修改檔案。
2. 本機瀏覽器測試。
3. 在 GitHub Desktop 檢查 Changes。
4. 輸入清楚的 Summary，例如 `Update portfolio experience metrics`。
5. Commit to main。
6. Push origin。

### 步驟 3：開啟 GitHub Pages

1. 進入 Repository 的 **Settings → Pages**。
2. 在 Build and deployment 的 Source 選 **Deploy from a branch**。
3. Branch 選 `main`，資料夾選 `/(root)`。
4. 儲存設定，等待 GitHub Pages workflow 完成。
5. 從 Pages 頁面取得公開網址。專案 Repository 通常會是 `https://你的帳號.github.io/zucker-personal-portfolio/`。

本專案使用相對路徑（例如 `styles.css`、`assets/profile-photo.webp`），請勿任意改成只適用本機的絕對路徑。

### 步驟 4：Claude 與 GitHub 串接

在 Claude Project Knowledge 或聊天輸入區的 `+` 選單中使用 GitHub 整合，授權並選擇 Repository。這適合讓 Claude 讀取已推送的程式碼作為上下文。實際編輯工作仍建議由 Claude Code 開啟本機資料夾完成，測試後再由 GitHub Desktop / Git 推送。

## 7. 前端、後端與部署策略

### 目前建議：先維持純前端

個人作品集需要的是快速載入、清楚呈現、可列印履歷與可聯絡。現有靜態架構足夠。不要先加入登入、資料庫或 API，因為它們會增加維護與安全責任。

### 若之後增加功能

| 新需求 | 建議方向 | 注意事項 |
|---|---|---|
| 聯絡表單 | Formspree / Netlify Forms | 設定垃圾訊息防護；先測試寄送與錯誤回饋 |
| 部落格／動態文章 | GitHub Markdown + 靜態產生器，或 CMS | 再評估 Astro 等工具，不必現在就升級 |
| 後台登入／資料庫 | Supabase 等 BaaS | API key、權限與資料存取規則要正確設定 |
| 伺服器端 API | Vercel / Netlify Functions | Secret 只能放在平台環境變數，不得寫進前端程式碼 |

### 什麼情況考慮 Vercel / Netlify？

如果日後需要預覽部署、表單處理、serverless functions 或自動化整合，再比較 Vercel / Netlify。就目前靜態網站而言，GitHub Pages 的設定更直接，無需增加另一個平台。

## 8. 上線前測試清單

- [ ] 首頁桌機寬度正常，沒有橫向捲動。
- [ ] 手機寬度 360–390px 時版面、導覽及按鈕正常。
- [ ] Hero 正式照片顯示完整，臉部與服裝裁切合理。
- [ ] 畢業合照未經同意前不要顯示在公開頁面；若要使用，先確認同意或裁切／遮蔽其他入鏡者。
- [ ] 中英文切換沒有遺漏文案或破版。
- [ ] 手機導覽可開啟、點選連結後會收合。
- [ ] 四段經歷的職務、數字與時間沒有誇大。
- [ ] TOEIC 825 與 2025/04/27 日期與成績單一致。
- [ ] 電子郵件連結正確：`mailto:sppppp851300@gmail.com`。
- [ ] GitHub 與沖繩作品集外部連結正確。
- [ ] `resume.html` 可在 A4 預覽中列印／另存 PDF。
- [ ] 圖片、CSS、JS、favicon 沒有 404。
- [ ] 瀏覽器開發者工具 Console 沒有未處理錯誤。
- [ ] GitHub Pages 的公開網址在無登入狀態下可正常開啟。

## 9. 個資與公開前注意事項

- Email 會公開在網站上，可能收到垃圾信；若不想公開私人信箱，先建立求職專用信箱。
- 畢業合照中其他人的肖像也會被公開；確認同意或改用裁切後只留下自己的照片。
- TOEIC 成績單可在網站展示分數與測驗日期，但應遮住准考證號、身分資料、QR code、條碼等資訊。
- 不要上傳身分證、完整住址、軍中內部文件、旅客資料或公司機密。
- 專案資料夾與 GitHub Repository 中不應放 `.env`、API key、密碼或私密憑證。

## 10. 官方參考文件

- Claude Projects：<https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects>
- Claude Code Overview：<https://code.claude.com/docs/en/overview>
- How Claude Code works：<https://code.claude.com/docs/en/how-claude-code-works>
- Claude Code settings：<https://code.claude.com/docs/en/settings>
- Claude GitHub integration：<https://support.claude.com/en/articles/10167454-use-the-github-integration>
- Claude file uploads：<https://support.claude.com/en/articles/8241126-upload-files-to-claude>
- GitHub Pages publishing source：<https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>

產品方案、介面名稱、上傳限制與可用功能可能變動，操作時以官方最新頁面顯示為準。
