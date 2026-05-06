# Erina Admin Design System

> **這是一個品牌設計系統（design system），附帶一套 admin 後台範例**，示範如何把這個系統實際用在產品頁面上。

團隊新成員請先看 [`ONBOARDING.md`](./ONBOARDING.md) 把環境裝起來，再看 [`EXAMPLES.md`](./EXAMPLES.md) 對照範例頁怎麼抄。

---

## 兩個獨立的部份

```
src/
├── design-system/        ← 主角：可重用的元件、tokens、theme
└── pages/                ← 範例：用上面的設計系統做出來的後台
```

### 1. `src/design-system/`（設計系統本體）

| 子資料夾 | 內容 |
|----------|------|
| `tokens/` | `colors` / `spacing` / `typography`——所有設計變數的單一來源 |
| `theme.ts` | antd v5 ConfigProvider 主題（自動讀 tokens） |
| `ThemeProvider.tsx` | 包好的 Provider，內含 antd zh_TW + 主題 |
| `components/` | 9 個品牌元件（見下） |
| `foundations/` | antd 原生元件 + 主題的展示 stories（按鈕、表單、資料呈現、反饋） |
| `index.ts` | 對外的入口 export |

**9 個品牌元件：**

| 元件 | 用途 |
|------|------|
| `PageHeader` | 標題 + 麵包屑 + 動作區 |
| `StatCard` | KPI 卡片（含趨勢） |
| `StatusTag` | 狀態／角色標籤 |
| `AvatarUser` | 使用者頭像 + Email |
| `DataTable` | 表格（搜尋／刷新／分頁／rowSelection） |
| `BulkActionBar` | 批次操作列 |
| `DateRangeFilter` | 日期區間過濾 |
| `EmptyState` | 空狀態 |
| `ThemeSwitcher` | 主題切換（亮／暗） |

### 2. `src/pages/`（範例 admin 後台）

| 範例頁 | 學什麼 |
|--------|--------|
| `login.tsx` | 用 tokens（不寫死顏色／間距） |
| `admin/dashboard.tsx` | KPI 牆 + 列表（PageHeader + StatCard + StatusTag） |
| `admin/users.tsx` | **完整 CRUD + 批次 + 過濾**（最完整的範例，建議照抄） |
| `admin/roles.tsx` | 雙表格頁面 |

每個範例頁的最上面都有 docblock 註解，標註它示範了哪些設計系統元件，搭配 [`EXAMPLES.md`](./EXAMPLES.md) 對照表服用最有效。

---

## 開發流程

```bash
npm install
npm run dev          # 主畫面 http://localhost:8000
npm run storybook    # 元件展示 http://localhost:6006
```

### 測試帳號（密碼 = 角色名）

| Email | 密碼 | 看得到 | 可編輯 |
|-------|------|--------|--------|
| `erina@cathaybk.com.tw` | `admin` | 全部 | ✓ |
| `wang.xm@cathaybk.com.tw` | `editor` | 使用者管理 | ✓ |
| `lee.dh@cathaybk.com.tw` | `viewer` | 使用者管理（唯讀） | ✗ |

---

## 設計系統迭代工作流

1. **改 token** → `src/design-system/tokens/*.ts`
2. **antd 主題** → `src/design-system/theme.ts`（自動讀 tokens）
3. **`.umirc.ts` 自動 import 同一份 theme** — 不用兩邊維護
4. **新增品牌元件** → `src/design-system/components/`（盡量包 antd）
5. **Storybook 展示** → 同目錄 `*.stories.tsx`
6. **build CSS variables** → `npm run build:tokens` 產 `tokens-dist/tokens.css`

## 工程細節

```
mock/
└── users.ts              # Mock API（GET/POST/PUT/DELETE /api/users）

scripts/
├── patch-unfetch.mjs     # 修補 unfetch@5.0.0 broken exports（postinstall 自動跑）
└── build-tokens-css.mjs  # 把 tokens 編出 CSS variables 檔

.storybook/
├── main.ts               # Storybook + Vite alias
└── preview.tsx           # 全 stories 套 antd ConfigProvider + zh_TW
```

### 已知 workaround

`unfetch@5.0.0` 的 `package.json` exports 欄位指向不存在的檔案，Vite 嚴格 ESM 解析會炸。
`scripts/patch-unfetch.mjs` 在 `postinstall` 自動修正，不需要手動執行。

---

## 給設計師

想調整品牌色／字型／元件樣式：

1. `npm run storybook` 打開元件展示
2. 用 Claude Code 講你想改什麼，例如：
   > 「BrandButton 的 hover 顏色再深一階」
3. Claude 會去改 `src/design-system/tokens/` 跟 `theme.ts`
4. Storybook 自動 reload，馬上看到效果

## 給工程師

想做新畫面：

1. 翻 [`EXAMPLES.md`](./EXAMPLES.md) 找最像的範例頁
2. 用 Claude Code 描述需求 + 指定參考的範例頁
3. Claude 會比照範例頁結構、用設計系統元件做出新頁

## 下一步可能

- [ ] 真的登入 API（替換 `services/auth.ts` 的 fakeAccounts）
- [ ] 加 i18n（Umi locale plugin）
- [ ] 部署：`npm run build` 產 `dist/`，丟靜態服務即可
- [ ] 將 `design-system/` 抽成獨立 npm package（`@erina/design-system`）
