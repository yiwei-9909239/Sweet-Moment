import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Spin, message, InputNumber, Row, Col, Card, Divider } from 'antd';
import { ShoppingCartOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import './DessertDetailPage.css';
import { useAppContext } from '../AppContext';
import { desserts as localDesserts } from '../data/desserts';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export default function DessertDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dessert, setDessert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useAppContext();

  useEffect(() => {
    fetchDessertDetail();
  }, [id]);

  const fetchDessertDetail = async () => {
    try {
      setLoading(true);
      const found = localDesserts.find(d => d.id === id);
      if (found) {
        setDessert(found);
      } else {
        message.error('無法載入甜點詳情');
        navigate('/shop');
      }
    } catch (error) {
      console.error('獲取甜點詳情失敗:', error);
      message.error('無法載入甜點詳情');
      navigate('/shop');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart({ ...dessert, quantity });
    message.success(`已將 ${quantity} 個 ${dessert.name} 加入購物車`);
  };

  console.log("目前讀到的甜點資料：", dessert);

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );
  }

  if (!dessert) {
    return (
      <div className="error-container">
        <h2>甜點不存在</h2>
        <Button onClick={() => navigate('/shop')}>返回商城</Button>
      </div>
    );
  }

  return (
    <div className="dessert-detail-page">
      <div className="page-container">
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/shop')}
          className="back-button"
        >
          返回商城
        </Button>

        <Row gutter={[32, 32]} className="detail-content">
          {/* 左側：圖片 */}
          <Col xs={24} md={12}>
            <div className="image-container">
              <img
                src={dessert.imageUrl}
                alt={dessert.name}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/500x500?text=Sweet+Moments';
                }}
              />
            </div>
          </Col>

          {/* 右側：詳情 */}
          <Col xs={24} md={12}>
            <div className="detail-info">
              <h1>{dessert.name}</h1>
              <p className="category">{dessert.category}</p>

              <Divider />

              <p className="description">{dessert.description}</p>

              {/* 風味雷達圖 (如果有資料) */}
              {dessert.flavorProfile && (
                <Card className="flavor-card">
                  <h3>風味特性</h3>
                  <div className="radar-chart-container">
                    <ResponsiveContainer width="100%" height={280}>
                      <RadarChart 
                        cx="50%" 
                        cy="50%" 
                        outerRadius="75%" 
                        // 把我們資料庫的 1~5 分轉換成圖表看得懂的格式
                        data={[
                          { subject: '甜度', score: dessert.flavorProfile.sweet, fullMark: 5 },
                          { subject: '酥脆度', score: dessert.flavorProfile.crispy, fullMark: 5 },
                          { subject: '酸度', score: dessert.flavorProfile.sour, fullMark: 5 },
                          { subject: '奶油感', score: dessert.flavorProfile.creamy, fullMark: 5 },
                        ]}
                      >
                        {/* 蜘蛛網的格線 */}
                        <PolarGrid stroke="#E8D8C8" />
                        {/* 頂點的文字 (甜度、酸度等) */}
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#4A3728', fontSize: 14, fontWeight: 600 }} />
                        {/* 設定分數範圍 0~5 分，隱藏軸線 */}
                        <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                        {/* 畫出雷達圖的面積 (套用焦糖色) */}
                        <Radar 
                          name="風味" 
                          dataKey="score" 
                          stroke="#C08552" 
                          strokeWidth={2}
                          fill="#D4A373" 
                          fillOpacity={0.6} 
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              )}

              <Divider />

              {/* 購買區域 */}
              <div className="purchase-section">
                <div className="price-section">
                  <span className="label">價格:</span>
                  <span className="price">NT$ {dessert.price}</span>
                </div>

                <div className="quantity-section">
                  <span className="label">數量:</span>
                  <InputNumber
                    min={1}
                    max={10}
                    value={quantity}
                    onChange={setQuantity}
                  />
                </div>

                <div className="total-section">
                  <span className="label">小計:</span>
                  <span className="total">NT$ {dessert.price * quantity}</span>
                </div>

                <Button
                  type="primary"
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  onClick={handleAddToCart}
                  disabled={!dessert.available}
                  className="add-to-cart-btn"
                >
                  {dessert.available ? '加入購物車' : '已售罄'}
                </Button>
              </div>

              {/* 標籤 */}
              {dessert.tags && (
                <div className="tags-section">
                  <h4>標籤:</h4>
                  <div className="tags">
                    {dessert.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}
