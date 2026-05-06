# Erina Admin — 團隊上手指南

歡迎！這份文件帶你**從零把開發環境裝起來**，並說明日常開發怎麼搭配 Claude Code 用最少的程式知識做新畫面。

> 對象：第一次接觸這個專案的同事（不限工程／設計）。
> 預計時間：約 30 分鐘（含安裝下載）。

---

## 0. 你會用到什麼

| 工具 | 用途 | 必裝？ |
|------|------|--------|
| Node.js (v18+) | 跑專案、裝套件 | ✅ |
| Git | 把程式碼從 GitHub 拉下來 | ✅ |
| Claude Code | 用中文跟 AI 對話寫畫面 | ✅ |
| 一個程式編輯器（例如 VS Code） | 看／編輯檔案 | 推薦 |

---

## 1. 一次性安裝（只要做一次）

### 1.1 裝 Homebrew（macOS 的套件管理器）

打開「終端機」(Terminal)，貼上：

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

裝完後依照畫面指示把 brew 加到 PATH。

### 1.2 裝 Node.js 與 Git

```bash
brew install node git
```

驗證：

```bash
node -v   # 看到 v18 或更新即可
git --version
```

### 1.3 裝 Claude Code

```bash
npm install -g @anthropic-ai/claude-code
```

驗證：

```bash
claude --version
```

第一次執行 `claude` 會引導你登入 Anthropic 帳號（用瀏覽器）。

> **公司機注意**：如果 `npm install -g` 卡權限，改用：
> ```bash
> npm config set prefix ~/.npm-global
> echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
> source ~/.zshrc
> npm install -g @anthropic-ai/claude-code
> ```

---

## 2. 把專案抓下來

選一個你常放 code 的資料夾（例如 `~/projects/`），然後：

```bash
git clone https://github.com/erina-cathay/erina-admin.git
cd erina-admin
npm install
```

`npm install` 第一次會跑比較久（5–10 分鐘），請耐心等。

---

## 3. 啟動專案，第一次看到畫面

開兩個終端機分頁，分別跑：

**分頁 A — 主畫面（後台）：**
```bash
npm run dev
```
等到看到 `http://localhost:8000`，瀏覽器打開這個網址。

**分頁 B — 元件展示（Storybook）：**
```bash
npm run storybook
```
瀏覽器會自動打開 `http://localhost:6006`，可以看到所有設計系統元件的長相。

### 測試登入帳號（密碼 = 角色名）

| Email | 密碼 | 權限 |
|-------|------|------|
| `erina@cathaybk.com.tw` | `admin` | 全部 |
| `wang.xm@cathaybk.com.tw` | `editor` | 使用者管理 |
| `lee.dh@cathaybk.com.tw` | `viewer` | 唯讀 |

> 這些是 mock 帳號，不是真的，不會打到任何後端 API。

---

## 4. 日常工作流：用 Claude Code 做新畫面

這個專案是設計成讓你**貼 PRD 進 Claude Code、用中文討論、即時看效果**。

### 🔑 黃金法則：**同時開三個終端機分頁**

| 分頁 | 指令 | 角色 | 要不要讓它一直開著 |
|------|------|------|--------------------|
| **A** | `npm run dev` | 主畫面 server（localhost:8000） | ✅ 整天開著 |
| **B** | `npm run storybook` | 元件展示 server（localhost:6006） | ✅ 整天開著（看元件用） |
| **C** | `claude` | 跟 AI 對話 | ✅ 整天開著 |

> 沒跑 A，瀏覽器會看到「無法連線」。
> 沒跑 C，沒 AI 可以幫你寫畫面。

打開分頁的方法（macOS Terminal）：`Cmd + T`。每個分頁都先 `cd` 到專案：
```bash
cd ~/projects/erina-admin
```

### 4.1 開始一個新需求

**前提：分頁 A、B、C 都已經跑起來了。**

在分頁 C（`claude`）的對話框，把 PRD（需求說明）整段貼進去送出。例如：

> 我要在「使用者管理」頁加一個 CSV 匯入按鈕，按了之後跳出一個對話框讓使用者選檔，匯入成功後 toast 顯示成功筆數。

📌 **小技巧**：開頭可以加一句「請參考 `src/pages/admin/users.tsx` 的結構，使用設計系統元件」，Claude 就會用既有風格寫，不會自己亂發明。

### 4.2 看效果、給回饋

Claude 改完檔案後，**切回瀏覽器**（已經打開的 `localhost:8000`），畫面會自動 reload，不用按 F5。

不滿意的地方，直接回到分頁 C 用中文跟 Claude 說：

> 「按鈕的位置太靠右，請放在『新增使用者』按鈕的左邊」
> 「Toast 顏色用品牌綠，不要 antd 預設的綠」
> 「對話框寬度再寬一點，目前太擠」

### 4.3 完成後存檔送 PR

當你滿意了，請 Claude 幫你：

> 「幫我把這次的修改 commit，然後開一個 PR」

Claude 會幫你跑 `git`、`gh pr create` 等指令。**第一次**跑 `gh` 需要登入 GitHub：

```bash
gh auth login
```

跟著畫面操作（選 GitHub.com → HTTPS → 用瀏覽器登入）。登入只要做一次，之後 Claude 就能自動推 PR。

### 4.4 流程懶人包

```
第一次（一次性，30 分鐘）
─────────────────────────
裝 brew → 裝 node + git → 裝 claude → gh auth login
git clone … → cd … → npm install

每次開工（5 秒）
─────────────────────────
分頁 A：npm run dev
分頁 B：npm run storybook
分頁 C：claude

每個需求（3 步循環）
─────────────────────────
1. 在 C 貼 PRD
2. 切瀏覽器看 A（自動 reload）
3. 不滿意 → 回 C 用中文講

完成 → 在 C 說「幫我 commit 開 PR」
```

---

## 5. 給你看資料夾長什麼樣

```
src/
├── design-system/        # 品牌設計系統（顏色、字型、自訂元件）
│   ├── tokens/           # 顏色、間距、字級的「原料」
│   ├── components/       # 例如 BrandTag、BrandButton…
│   └── theme.ts          # antd 主題包裝
├── pages/                # 每一個頁面
│   ├── login.tsx
│   └── admin/
│       ├── users.tsx     # 使用者 CRUD
│       └── roles.tsx     # 角色頁
├── services/             # 對接 API 的程式
└── access.ts             # 權限規則
```

要新增一個畫面，通常 Claude 會在 `src/pages/admin/` 底下加新檔，並在 `.umirc.ts` 加路由。你不用手動處理這些。

---

## 6. 常用指令速查

| 指令 | 做什麼 |
|------|--------|
| `npm run dev` | 啟動主畫面（localhost:8000） |
| `npm run storybook` | 啟動元件展示（localhost:6006） |
| `npm run build` | 產出正式版（在 `dist/`） |
| `npm run format` | 自動排版所有程式碼 |
| `npm run build:tokens` | 把 tokens 編譯成 CSS（在 `tokens-dist/`） |

---

## 7. 卡住時怎麼辦

1. **跑 `npm install` 失敗** → 試 `rm -rf node_modules package-lock.json && npm install`
2. **`npm run dev` 報錯找不到模組** → 同上，重新裝套件
3. **不確定要怎麼下指令** → 直接問 Claude Code，用中文描述你想做什麼
4. **改完後瀏覽器沒變化** → 強制重整（macOS: `Cmd + Shift + R`）
5. **其他問題** → 在公司 Slack `#erina-admin` 頻道問

---

## 8. 設計系統迭代（給設計師）

如果你是設計師，想調整品牌色、字型、元件樣式：

1. `npm run storybook` 打開元件展示
2. 用 Claude Code 講你想改什麼，例如：
   > 「BrandButton 的 hover 顏色再深一階，主色從 #1677ff 改成 #0958d9」
3. Claude 會去改 `src/design-system/tokens/` 跟 `src/design-system/theme.ts`
4. Storybook 自動 reload，馬上看到效果

---

歡迎入坑 🎉。任何步驟卡住，先用中文問 Claude，再不行就找維運的人。
