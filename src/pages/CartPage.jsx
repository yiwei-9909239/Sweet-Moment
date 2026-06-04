import { useAppContext } from '../AppContext';
import { Button, Table, InputNumber, message, Empty, Row, Col, Card, Divider } from 'antd';
import { DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import './CartPage.css';

export default function CartPage() {
  const { cartItems, updateCartQuantity, removeFromCart, calculateTotal } = useAppContext();

  // 更新數量
  const handleQuantityChange = (id, newQuantity) => {
    updateCartQuantity(id, newQuantity);
  };

  // 移除商品
  const handleRemoveItem = (id) => {
    removeFromCart(id);
    message.success('商品已移除');
  };

  // 計算小計
  const calculateSubtotal = (price, quantity) => price * quantity;


  // 表格欄位
  const columns = [
    {
      title: '商品',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className="product-cell">
          <img 
            src={record.image || record.imageUrl || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23f5f5f5%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%22 y=%2250%22 text-anchor=%22middle%22 font-size=%2212%22 fill=%22%23999%22%3ES.M%3C/text%3E%3C/svg%3E'} 
            alt={text} 
          />
          <span>{text}</span>
        </div>
      )
    },
    {
      title: '單價',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `NT$ ${price}`
    },
    {
      title: '數量',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (quantity, record) => (
        <InputNumber
          min={1}
          max={10}
          value={quantity}
          onChange={(value) => handleQuantityChange(record.id, value)}
        />
      )
    },
    {
      title: '小計',
      dataIndex: 'subtotal',
      key: 'subtotal',
      render: (_, record) => `NT$ ${calculateSubtotal(record.price, record.quantity)}`
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleRemoveItem(record.id)}
        >
          移除
        </Button>
      )
    }
  ];

  const total = calculateTotal();

  return (
    <div className="cart-page">
      <div className="page-container">
        <h1 className="page-title">購物車</h1>

        {cartItems.length === 0 ? (
          <Empty
            description="購物車是空的"
            style={{ marginTop: 48 }}
            extra={
              <Link to="/shop">
                <Button type="primary" icon={<ShoppingOutlined />}>
                  繼續購物
                </Button>
              </Link>
            }
          />
        ) : (
          <Row gutter={[32, 32]}>
            {/* 購物車表格 */}
            <Col xs={24} lg={16}>
              <Card>
                <Table
                  columns={columns}
                  dataSource={cartItems}
                  rowKey="id"
                  pagination={false}
                  className="cart-table"
                />
              </Card>
            </Col>

            {/* 結帳摘要 */}
            <Col xs={24} lg={8}>
              <Card className="checkout-summary">
                <h2>訂單摘要</h2>

                <div className="summary-items">
                  {cartItems.map((item) => (
                    <div key={item.id} className="summary-item">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="price">NT$ {calculateSubtotal(item.price, item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <Divider />

                <div className="summary-row">
                  <span>小計:</span>
                  <span>NT$ {total}</span>
                </div>

                <div className="summary-row">
                  <span>運費:</span>
                  <span>NT$ 0 (免運)</span>
                </div>

                <Divider />

                <div className="summary-row total-row">
                  <span>總計:</span>
                  <span className="total-price">NT$ {total}</span>
                </div>

                <Link to="/checkout">
                  <Button
                    type="primary"
                    size="large"
                    className="checkout-btn"
                  >
                    前往結帳
                  </Button>
                </Link>

                <Link to="/shop">
                  <Button className="continue-shopping-btn">
                    繼續購物
                  </Button>
                </Link>
              </Card>
            </Col>
          </Row>
        )}
      </div>
    </div>
  );
}
