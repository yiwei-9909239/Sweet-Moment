import { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Select, Spin, Empty, message } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import './ShopPage.css';
import { useAppContext } from '../AppContext';
import { desserts as localDesserts } from '../data/desserts';

export default function ShopPage() {
  const [desserts, setDesserts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  // 獲取甜點資料
  useEffect(() => {
    fetchDesserts();
  }, []);

  const fetchDesserts = async () => {
    try {
      setLoading(true);
      setDesserts(localDesserts);
    } catch (error) {
      console.error('獲取甜點資料失敗:', error);
      message.error('無法載入甜點資料，請稍後重試');
    } finally {
      setLoading(false);
    }
  };

  // 篩選甜點
  const filteredDesserts = desserts.filter((dessert) => {
    if (selectedCategory === 'all') return true;
    return dessert.category === selectedCategory;
  });

  // 排序甜點
  const sortedDesserts = [...filteredDesserts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  // 取得所有分類 (使用 Map)
  const categories = ['all', ...new Set(desserts.map((d) => d.category))];

  const { addToCart } = useAppContext();

  const handleAddToCart = (dessert) => {
    addToCart(dessert);
    message.success(`${dessert.name} 已加入購物車`);
  };

  return (
    <div className="shop-page">
      <div className="page-container">
        <h1 className="page-title">甜點商城</h1>

        {/* 篩選與排序 */}
        <div className="filter-section">
          <div className="filter-group">
            <label>分類:</label>
            <Select
              value={selectedCategory}
              onChange={setSelectedCategory}
              style={{ width: 150 }}
            >
              {categories.map((category) => (
                <Select.Option key={category} value={category}>
                  {category === 'all' ? '全部' : category}
                </Select.Option>
              ))}
            </Select>
          </div>

          <div className="filter-group">
            <label>排序:</label>
            <Select
              value={sortBy}
              onChange={setSortBy}
              style={{ width: 150 }}
            >
              <Select.Option value="name">名稱</Select.Option>
              <Select.Option value="price-asc">價格 (低到高)</Select.Option>
              <Select.Option value="price-desc">價格 (高到低)</Select.Option>
            </Select>
          </div>
        </div>

        {/* 甜點列表 (使用 Map 渲染) */}
        {loading ? (
          <div className="loading-container">
            <Spin size="large" />
          </div>
        ) : sortedDesserts.length === 0 ? (
          <Empty description="沒有找到符合條件的甜點" />
        ) : (
          <Row gutter={[24, 24]}>
            {sortedDesserts.map((dessert) => (
              <Col key={dessert.id} xs={24} sm={12} md={8} lg={6}>
                <Card
                  hoverable
                  className="dessert-card"
                  cover={
                    <div className="card-image-wrapper">
                      <img
                        alt={dessert.name}
                        src={dessert.imageUrl}
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22%3E%3Crect fill=%22%23f5f5f5%22 width=%22300%22 height=%22200%22/%3E%3Ctext x=%22150%22 y=%22100%22 text-anchor=%22middle%22 font-size=%2218%22 fill=%22%23999%22%3ESweet Moments%3C/text%3E%3C/svg%3E';
                        }}
                      />
                      {!dessert.available && (
                        <div className="sold-out-badge">已售罄</div>
                      )}
                    </div>
                  }
                >
                  <Link to={`/dessert/${dessert.id}`}>
                    <h3>{dessert.name}</h3>
                  </Link>
                  <p className="category-tag">{dessert.category}</p>
                  <p className="description">{dessert.description}</p>
                  <div className="card-footer">
                    <span className="price">NT$ {dessert.price}</span>
                    <Button
                      type="primary"
                      icon={<ShoppingCartOutlined />}
                      disabled={!dessert.available}
                      onClick={() => handleAddToCart(dessert)}
                    >
                      {dessert.available ? '加入購物車' : '已售罄'}
                    </Button>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
}
