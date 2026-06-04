const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 5000;

// 中間件
app.use(cors());
app.use(bodyParser.json());

// 初始化 SQLite 資料庫
const dbPath = path.join(__dirname, 'desserts.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('資料庫連接失敗:', err);
  } else {
    console.log('SQLite 資料庫已連接');
    initializeDatabase();
  }
});

// 初始化資料庫表格
function initializeDatabase() {
  db.run(
    `CREATE TABLE IF NOT EXISTS desserts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price INTEGER NOT NULL,
      imageUrl TEXT,
      description TEXT,
      available INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    (err) => {
      if (err) {
        console.error('建立 desserts 表格失敗:', err);
      } else {
        console.log('desserts 表格已建立或已存在');
        insertInitialData();
      }
    }
  );
}

// 插入初始資料
function insertInitialData() {
  const initialDesserts = [
    {
      id: 'd001',
      name: '法式檸檬塔',
      category: '塔派',
      price: 180,
      imageUrl: '/dessert-placeholder.svg',
      description: '經典法式風味，酸甜平衡，口感酥脆。',
      available: 1
    },
    {
      id: 'd002',
      name: '經典馬卡龍禮盒',
      category: '馬卡龍',
      price: 680,
      imageUrl: '/dessert-placeholder.svg',
      description: '六種經典口味，外酥內軟，色彩繽紛。',
      available: 1
    },
    {
      id: 'd003',
      name: '黑森林切片蛋糕',
      category: '蛋糕',
      price: 150,
      imageUrl: '/dessert-placeholder.svg',
      description: '濃郁巧克力與櫻桃的完美結合，層次豐富。',
      available: 0
    },
    {
      id: 'd004',
      name: '草莓起司蛋糕',
      category: '蛋糕',
      price: 220,
      imageUrl: '/dessert-placeholder.svg',
      description: '新鮮草莓搭配濃郁起司，酸甜完美平衡。',
      available: 1
    },
    {
      id: 'd005',
      name: '焦糖布丁塔',
      category: '塔派',
      price: 160,
      imageUrl: '/dessert-placeholder.svg',
      description: '焦香焦糖與滑順布丁的絕妙組合。',
      available: 1
    }
  ];

  initialDesserts.forEach((dessert) => {
    db.run(
      `INSERT OR IGNORE INTO desserts (id, name, category, price, imageUrl, description, available)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [dessert.id, dessert.name, dessert.category, dessert.price, dessert.imageUrl, dessert.description, dessert.available],
      (err) => {
        if (err) {
          console.error('插入資料失敗:', err);
        }
      }
    );
  });
}

// API 路由

// 獲取所有甜點
app.get('/api/desserts', (req, res) => {
  db.all('SELECT * FROM desserts', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// 獲取單一甜點
app.get('/api/desserts/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM desserts WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (!row) {
      res.status(404).json({ error: '甜點不存在' });
    } else {
      res.json(row);
    }
  });
});

// 新增甜點
app.post('/api/desserts', (req, res) => {
  const { id, name, category, price, imageUrl, description } = req.body;
  db.run(
    `INSERT INTO desserts (id, name, category, price, imageUrl, description, available)
     VALUES (?, ?, ?, ?, ?, ?, 1)`,
    [id, name, category, price, imageUrl, description],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id, name, category, price, imageUrl, description, available: 1 });
      }
    }
  );
});

// 更新甜點
app.put('/api/desserts/:id', (req, res) => {
  const { id } = req.params;
  const { name, category, price, imageUrl, description, available } = req.body;
  db.run(
    `UPDATE desserts SET name = ?, category = ?, price = ?, imageUrl = ?, description = ?, available = ?
     WHERE id = ?`,
    [name, category, price, imageUrl, description, available, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id, name, category, price, imageUrl, description, available });
      }
    }
  );
});

// 刪除甜點
app.delete('/api/desserts/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM desserts WHERE id = ?', [id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ message: '甜點已刪除', id });
    }
  });
});

// 健康檢查
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: '後端伺服器運行中' });
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`後端伺服器運行於 http://localhost:${PORT}`);
});

// 優雅關閉
process.on('SIGINT', () => {
  console.log('正在關閉伺服器...');
  db.close((err) => {
    if (err) {
      console.error('資料庫關閉失敗:', err);
    } else {
      console.log('資料庫已關閉');
    }
    process.exit(0);
  });
});
