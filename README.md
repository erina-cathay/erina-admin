# Erina Admin

Umi Max + Ant Design v5 後台範本，含設計系統、登入／權限、Mock API、Storybook。

## 開發

```bash
npm install
npm run dev          # http://localhost:8000
npm run storybook    # http://localhost:6006
```

### 測試帳號（密碼 = 角色名）

| Email | 密碼 | 看得到 | 可編輯 |
|-------|------|--------|--------|
| erina@cathaybk.com.tw | `admin` | 全部 | ✓ |
| wang.xm@cathaybk.com.tw | `editor` | 使用者管理 | ✓ |
| lee.dh@cathaybk.com.tw | `viewer` | 使用者管理（唯讀） | ✗ |

## 架構

```
src/
├── design-system/             # 品牌設計系統
│   ├── tokens/                # 原生 tokens (colors / spacing / typography)
│   ├── components/            # 自訂元件 (BrandTag …)
│   ├── theme.ts               # antd ConfigProvider tokens
│   └── index.ts
├── pages/
│   ├── login.tsx              # 登入頁（layout: false）
│   └── admin/
│       ├── users.tsx          # 使用者 CRUD（接 mock API）
│       └── roles.tsx          # 角色頁（empty placeholder）
├── services/
│   └── auth.ts                # login/logout/loadUser + localStorage
├── access.ts                  # 權限規則（canViewAdmin / canEditUsers / canManageRoles）
└── app.tsx                    # Umi runtime config（getInitialState + layout）

mock/
└── users.ts                   # Mock API: GET/POST/PUT/DELETE /api/users

scripts/
└── patch-unfetch.mjs          # 修補 unfetch@5.0.0 broken exports（postinstall 自動跑）

.storybook/
├── main.ts                    # Storybook + Vite alias 設定
└── preview.tsx                # 全 stories 套用 antd ConfigProvider + zh_TW
```

## 設計系統工作流

1. **改 token** → `src/design-system/tokens/*.ts`
2. **antd 主題** → `src/design-system/theme.ts`（自動讀 tokens）
3. **`.umirc.ts` 自動 import 同一份 theme** — 不用兩邊維護
4. **品牌元件** → `src/design-system/components/`（盡量包 antd）
5. **Storybook 展示** → 同目錄 `*.stories.tsx`

## 已知 workaround

- `unfetch@5.0.0` 的 `package.json` exports 欄位指向不存在的檔案，Vite 嚴格 ESM 解析會炸。
  `scripts/patch-unfetch.mjs` 在 `postinstall` 自動修正 `node_modules/unfetch/package.json`。
  不需要手動執行。

## 下一步可能

- [ ] 真的登入 API（替換 `services/auth.ts` 的 fakeAccounts）
- [ ] 加 i18n（Umi locale plugin）
- [ ] 部署：`npm run build` 產 `dist/`，丟靜態服務即可
- [ ] 設計師看 design system → `npm run storybook` 然後分享 6006 給設計師
