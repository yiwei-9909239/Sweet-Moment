import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import { Card, Button, Divider } from 'antd';
import './OrderDetailPage.css';

export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orderHistory } = useAppContext();

  const order = orderHistory.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="order-detail-page">
        <div className="page-container">
          <h1 className="page-title">訂單不存在</h1>
          <Card>
            <p>找不到此訂單，可能已被刪除或編號錯誤。</p>
            <Button onClick={() => navigate('/member')}>回到會員中心</Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="order-detail-page">
      <div className="page-container">
        <h1 className="page-title">訂單明細</h1>

        <Card>
          <p><strong>訂單編號：</strong> {order.id}</p>
          <p><strong>訂單日期：</strong> {order.date}</p>
          <p><strong>訂單狀態：</strong> {order.status}</p>

          <Divider />

          <h3>聯絡資訊</h3>
          <p><strong>收件人：</strong> {order.customer?.name || '—'}</p>
          <p><strong>電話：</strong> {order.customer?.phone || '—'}</p>
          <p><strong>電子郵件：</strong> {order.customer?.email || '—'}</p>
          <p><strong>地址：</strong> {order.customer?.address || '—'}</p>

          <Divider />

          <h3>商品列表</h3>
          {order.items.map((item) => (
            <div key={item.id} className="order-item">
              <span className="name">{item.name} × {item.quantity}</span>
              <span className="price">NT$ {item.price * item.quantity}</span>
            </div>
          ))}

          <Divider />

          <div className="summary-row">
            <span>小計：</span>
            <span>NT$ {order.total}</span>
          </div>

          <div style={{ marginTop: 16 }}>
            <Button type="primary" onClick={() => navigate('/member')}>回到會員中心</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
