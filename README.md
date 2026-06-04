# Sweet Moments - 甜點訂製平台

一個完整的全棧甜點電商平台，採用 **Vite + React + Ant Design** 前端與 **Node.js + Express + SQLite** 後端架構。

## 專案結構

```
server/                       # 後端伺服器
│    ├── server.js                # Express 伺服器 + SQLite 資料庫
│    ├── desserts.db              # SQLite 資料庫檔案 (自動生成)
│    └── package.json
src/
├── AppContext.jsx                    # 全域狀態管理
├── App.jsx                           #  主應用程式
├── main.jsx
├── index.css
├── components/
│   ├── Header.jsx                    # 導覽列
│   ├── Header.css
│   ├── Footer.jsx                    # 頁尾
│   └── Footer.css
├── pages/
│   ├── HomePage.jsx                  # 首頁
│   ├── HomePage.css
│   ├── ShopPage.jsx                  # 甜點商城
│   ├── ShopPage.css
│   ├── DessertDetailPage.jsx         # 甜點詳情
│   ├── DessertDetailPage.css
│   ├── CustomCakePage.jsx            # 客製化蛋糕
│   ├── CustomCakePage.css
│   ├── CartPage.jsx                  # 購物車 
│   ├── CartPage.css
│   ├── Member.jsx                    # 會員中心
│   ├── Member.css
│   ├── Contact.jsx                   # 聯絡我們
│   └── Contact.css
├── data/
│   └── desserts.js                   # 商品資料庫
│
```

## 快速開始

### 前置需求
- Node.js 16+ 或更新版本
- npm 或 pnpm

### 1. 安裝依賴

#### 前端
```bash
cd /sweet-moments
npm install
```

#### 後端
```bash
cd /sweet-moments/server
npm install
```

### 2. 啟動後端伺服器

```bash
cd /sweet-moments/server
npm start
```

應該看到以下輸出：
```
Sweet Moments 後端伺服器運行於 http://localhost:5000
SQLite 資料庫已連接
desserts 表格已建立或已存在
```

### 3. 啟動前端開發伺服器

在新的終端視窗中：

```bash
cd /sweet-moments
npm run dev
```

應該看到：
```
  VITE v8.0.14  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### 4. 開啟瀏覽器

訪問 `http://localhost:5173/` 即可看到應用程式。

---

## 主要功能

### 1. **首頁 (HomePage)**
- 輪播圖展示
- 特色功能介紹
- 統計資訊展示
- 行動呼籲按鈕

### 2. **甜點商城 (ShopPage)** 
- 動態載入甜點列表 (從 SQLite 資料庫)
- 分類篩選功能
- 價格排序功能
- 使用 `.map()` 方法渲染甜點卡片

### 3. **甜點詳情 (DessertDetailPage)**
- 完整的商品資訊展示
- 風味特性展示 (甜度、酸度、奶油感、酥脆度)
- 數量選擇
- 加入購物車功能

### 4. **客製化蛋糕 (CustomCakePage)** 
- 蛋糕基底選擇 (香草、巧克力、抹茶)
- 奶油類型選擇 (鮮奶油、起司、巧克力)
- 配料選擇 (草莓、藍莓、巧克力碎片)
- 裝飾選擇 (金箔、珍珠糖、馬卡龍)
- 贈禮小卡訊息輸入
- 即時預覽與價格計算
- 設計進度條

### 5. **購物車 (CartPage)**
- 購物車商品列表
- 數量調整
- 商品移除
- 訂單摘要與結帳

### 6. **Header/Footer 佈局** 
- **Header**：導覽菜單 (使用 Map 渲染)、購物車按鈕、響應式設計
- **Footer**：網站地圖 (使用 Map 渲染)、聯絡資訊、頁尾連結

---

## API 端點

後端伺服器提供以下 RESTful API：

### 甜點管理
- `GET /api/desserts` - 獲取所有甜點
- `GET /api/desserts/:id` - 獲取單一甜點
- `POST /api/desserts` - 新增甜點
- `PUT /api/desserts/:id` - 更新甜點
- `DELETE /api/desserts/:id` - 刪除甜點

### 健康檢查
- `GET /api/health` - 伺服器狀態

---

## 資料庫結構

### desserts 表格

```sql
CREATE TABLE desserts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price INTEGER NOT NULL,
  imageUrl TEXT,
  description TEXT,
  available INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### 初始資料
系統會自動插入以下甜點：
1. 法式檸檬塔 (NT$ 180)
2. 經典馬卡龍禮盒 (NT$ 680)
3. 黑森林切片蛋糕 (NT$ 150) - 已售罄
4. 草莓起司蛋糕 (NT$ 220)
5. 焦糖布丁塔 (NT$ 160)

---

## 🛠️ 技術棧

### 前端
- **Vite** - 快速開發伺服器與構建工具
- **React 19** - UI 框架
- **React Router v7** - 路由管理
- **Ant Design 6** - UI 組件庫
- **Axios** - HTTP 客戶端
- **Recharts** - 資料視覺化 (備用)

### 後端
- **Node.js** - JavaScript 運行環境
- **Express 5** - Web 框架
- **SQLite 3** - 輕量級資料庫
- **CORS** - 跨域資源共享
- **Body Parser** - 請求體解析

## 除錯與常見問題

### 後端無法啟動
```bash
# 確認 Node.js 已安裝
node --version

# 確認依賴已安裝
cd server && npm install

# 檢查 5000 埠是否被佔用
lsof -i :5000
```

### 前端無法連接後端
```bash
# 確認後端伺服器運行中
curl http://localhost:5000/api/health

# 檢查 CORS 設定 (已在 server.js 中配置)
```

### 資料庫問題
```bash
# 刪除舊資料庫並重新初始化
rm server/desserts.db
npm start  # 重新啟動後端
```

---

## 開發筆記

### 檔案命名規範
- React 組件檔案使用 `.jsx` 副檔名 (Vite 規範)
- 樣式檔案對應組件名稱 (如 `ShopPage.jsx` → `ShopPage.css`)

### 資料流向
```
前端 (React) 
  ↓
Axios HTTP 請求
  ↓
後端 (Express)
  ↓
SQLite 資料庫
  ↓
JSON 回應
  ↓
前端渲染
```

### 響應式設計
- 使用 Ant Design 的 `Row/Col` 柵欄系統
- 在 CSS 中使用 `@media` 查詢進行手機適配

---

## 後續擴展建議

1. **用戶認證** - 添加登入/註冊功能
2. **訂單管理** - 完整的訂單流程
3. **支付整合** - 串接第三方支付
4. **評論系統** - 用戶評價與回饋
5. **推薦演算法** - 個性化推薦
6. **庫存管理** - 實時庫存更新
7. **後台管理** - 管理員面板

---

## 技術支援

如有任何問題，請檢查：
1. 後端伺服器是否運行 (`http://localhost:5000/api/health`)
2. 前端伺服器是否運行 (`http://localhost:5173`)
3. 瀏覽器控制台是否有錯誤訊息
4. 網路連接是否正常

