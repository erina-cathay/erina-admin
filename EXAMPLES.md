# 設計系統 × 範例頁對照表

這份文件給團隊一個直接的「**想做某種畫面 → 抄哪個範例 → 用哪些元件**」對照表。

## 範例頁 → 用到的設計系統

| 範例頁 | 路徑 | 用到的設計系統 | 適合學習的場景 |
|--------|------|----------------|----------------|
| **登入頁** | `src/pages/login.tsx` | tokens：`colors`、`spacing` | 用 token 而非寫死值刷邊距／背景色 |
| **儀表板** | `src/pages/admin/dashboard.tsx` | `PageHeader`、`StatCard`、`StatusTag` | KPI 卡片牆 + 列表 + 標題列 |
| **使用者管理** | `src/pages/admin/users.tsx` | `PageHeader`、`DataTable`、`AvatarUser`、`StatusTag`、`BulkActionBar`、`DateRangeFilter`、`EmptyState` | 完整 CRUD + 批次操作 + 條件過濾 |
| **角色與權限** | `src/pages/admin/roles.tsx` | `PageHeader`、`StatusTag` | 兩段式表格頁面 |

## 設計系統元件 → 在哪些範例頁可以看到

| 元件 | 用途 | 在哪個範例頁能看 |
|------|------|------------------|
| `PageHeader` | 標題 + 麵包屑 + 動作區 | dashboard / users / roles |
| `StatCard` | KPI 卡片（含趨勢） | dashboard |
| `StatusTag` | 狀態／角色標籤 | dashboard / users / roles |
| `AvatarUser` | 使用者頭像 + Email | users |
| `DataTable` | 表格（內建搜尋、刷新、分頁） | users |
| `BulkActionBar` | 批次操作列 | users |
| `DateRangeFilter` | 日期區間過濾 | users |
| `EmptyState` | 空狀態 | users（表格無資料時） |
| `ThemeSwitcher` | 主題切換（亮／暗） | layout（headerRender） |

## 設計系統 tokens → 在哪用

| Token | 用途 | 範例 |
|-------|------|------|
| `colors.brand.primary` | 品牌主色 | login.tsx 背景／按鈕 |
| `colors.neutral.bgLayout` | 整體背景 | login.tsx |
| `spacing.{xs,sm,md,lg}` | 間距尺度 | login.tsx 整頁 padding |
| `typography.*` | 字級／字重 | 透過 antd ConfigProvider 自動套 |

## 設計系統 foundations（純 Storybook 展示，沒有 React 元件）

這些是**直接用 antd 原生元件 + 我們的 token 主題**呈現的範例 stories，沒有額外封裝：

- `Button.stories.tsx` — 按鈕：primary / default / dashed / link / size / loading / icon-only
- `Form.stories.tsx` — 表單：Input / Select / DatePicker / Checkbox / Radio
- `DataDisplay.stories.tsx` — 資料呈現：Table / List / Tree / Tabs
- `Feedback.stories.tsx` — 反饋：Modal / Drawer / Notification / Message / Popconfirm

## 怎麼跟 Claude Code 開新需求（給團隊）

最有效的開場白模板：

> 我要做一個 **[頁面名稱]**，類似 **[範例頁名稱]**。功能：[條列你要的]。
> 請參考 `src/pages/admin/users.tsx` 的結構，用設計系統的 `PageHeader` 和 `DataTable`。

例如：

> 我要做一個「交易紀錄」頁，類似 users 頁。功能：列表顯示所有交易、可依金額／日期排序、可匯出 CSV。請參考 `src/pages/admin/users.tsx` 的結構。

Claude Code 會自動幫你引用對的元件、建路由、串 mock API。
