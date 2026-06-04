import { Button, Carousel, Row, Col, Card, Statistic } from 'antd';
import { Link } from 'react-router-dom';
import { ShoppingOutlined, HeartOutlined, CoffeeOutlined } from '@ant-design/icons';
import './HomePage.css';

//引入圖片
import heroImg1 from '../assets/carouselItems/ci01.png'; // 第一張：精緻甜點
import heroImg2 from '../assets/carouselItems/ci02.png'; // 第二張：客製化設計
import heroImg3 from '../assets/carouselItems/ci03.png'; // 第三張：展示櫃

export default function HomePage() {
  // 輪播圖資料
  const carouselItems = [
    {
      id: 1,
      image: heroImg1, // 🌟 2. 把原本的網址改成引入的變數
      title: '精緻甜點',
      description: '每一口都是美味的藝術'
    },
    {
      id: 2,
      image: heroImg2, // 🌟 2. 把原本的網址改成引入的變數
      title: '客製化設計',
      description: '打造屬於您的獨特甜蜜時刻'
    },
    {
      id: 3,
      image: heroImg3, // 🌟 2. 把原本的網址改成引入的變數
      title: '品質保證',
      description: '每份甜點都用心製作'
    }
  ];

  // 特色功能資料
  const features = [
    {
      icon: <ShoppingOutlined />,
      title: '精選商品',
      description: '嚴選優質甜點，每日新鮮製作'
    },
    {
      icon: <HeartOutlined />,
      title: '客製化服務',
      description: '根據您的喜好客製化蛋糕與禮品'
    },
    {
      icon: <CoffeeOutlined />,
      title: '快速配送',
      description: '高雄地區 24 小時快速配送'
    }
  ];

  return (
    <div className="home-page">
      {/* 輪播圖 */}
      <Carousel autoplay className="carousel-section">
        {carouselItems.map((item) => (
          <div key={item.id} className="carousel-item">
            <img src={item.image} alt={item.title} />
            <div className="carousel-overlay">
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </Carousel>

      {/* 主要內容 */}
      <div className="home-content">
        {/* 歡迎區域 */}
        <section className="welcome-section">
          <h1>歡迎來到 Sweet Moments</h1>
          <p>
            我們致力於提供最精緻的甜點與最貼心的客製化服務。
          </p>
          <div className="cta-buttons">
            <Link to="/shop">
              <Button type="primary" size="large">
                逛逛商城
              </Button>
            </Link>
            <Link to="/custom">
              <Button size="large">
                設計蛋糕
              </Button>
            </Link>
          </div>
        </section>

        {/* 特色功能 */}
        <section className="features-section">
          <h2>為什麼選擇 Sweet Moments?</h2>
          <Row gutter={[24, 24]}>
            {features.map((feature, index) => (
              <Col key={index} xs={24} sm={12} md={8}>
                <Card className="feature-card" hoverable>
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        {/* 統計資訊 */}
        <section className="stats-section">
          <Row gutter={[24, 24]}>
            <Col xs={24} sm={12} md={6}>
              <Statistic title="滿意顧客" value={1500} suffix="+" />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Statistic title="精選甜點" value={50} suffix="+" />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Statistic title="配送地區" value={10} suffix="+" />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Statistic title="年度銷售" value={10000} suffix="+" />
            </Col>
          </Row>
        </section>

        {/* 行動呼籲 */}
        <section className="cta-section">
          <h2>準備好享受甜蜜時刻了嗎?</h2>
          <p>立即瀏覽我們的甜點商城，或設計屬於您的獨特蛋糕</p>
          <Link to="/shop">
            <Button type="primary" size="large">
              開始購物
            </Button>
          </Link>
        </section>
      </div>
    </div>
  );
}
