import { Layout, Row, Col, Divider } from 'antd';
import { Link } from 'react-router-dom'; // 改用 Link 進行路由跳轉
import './Footer.css';

const { Footer } = Layout;

export default function FooterComponent() {
  const footerLinks = [
    {
      title: '關於我們',
      links: [
        { label: '品牌故事', path: '/about' },
        { label: '我們的團隊', path: '/about#team' },
        { label: '合作夥伴', path: '/about#partners' }
      ]
    },
    {
      title: '幫助中心',
      links: [
        { label: '常見問題', path: '/faq' },
        { label: '配送說明', path: '/faq#shipping' },
        { label: '退貨政策', path: '/faq#return' }
      ]
    },
    {
      title: '聯絡方式',
      links: [
        { label: '電話：02-1234-5678', href: 'tel:02-1234-5678' },
        { label: '信箱：service@sweetmoments.com', href: 'mailto:service@sweetmoments.com' },
        { label: '地址：高雄市高糖區甜點街1號', path: '/contact' }
      ]
    }
  ];

  return (
    <Footer className="footer-component">
      <div className="footer-container">
        <Row gutter={[32, 32]} className="footer-content">
          <Col xs={24} md={8}>
            <div className="brand-story">
              <h3>Sweet Moments</h3>
              <p>
                我們致力於提供最優質的手工甜點。<br />
                我們相信，甜點是生活中美好時刻的見證。
              </p>
            </div>
          </Col>

          {footerLinks.map((section) => (
            <Col xs={24} sm={12} md={8} key={section.title}>
              <div className="footer-section">
                <h4>{section.title}</h4>
                <ul className="footer-links">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      {/* 如果有 href 代表是電話或信箱，否則用 Link 跳轉頁面 */}
                      {link.href ? (
                        <a href={link.href}>{link.label}</a>
                      ) : (
                        <Link to={link.path}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Col>
          ))}
        </Row>

        <Divider />

        <div className="footer-bottom">
          <p>© 2024 Sweet Moments. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/policy">隱私政策</Link>
            <span className="divider">|</span>
            <Link to="/policy#terms">服務條款</Link>
            <span className="divider">|</span>
            <Link to="/policy#cookie">Cookie 設定</Link>
          </div>
        </div>
      </div>
    </Footer>
  );
}