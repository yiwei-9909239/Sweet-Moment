import React from 'react';
import { useAppContext } from '../AppContext';
import { Form, Input, Button, Card, Divider, Row, Col, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const { cartItems, calculateTotal, checkout } = useAppContext();
  const navigate = useNavigate();
  const formik = useFormik({
    // 1. 表單的初始值
    initialValues: {
      name: '',
      phone: '',
      email: '',
      address: '',
    },
    
    // 2. 驗證邏輯 (就像您照片裡寫的那樣)
    validate: (values) => {
      const errors = {};

      if (!values.name) {
        errors.name = '請輸入收件人姓名';
      }

      if (!values.phone) {
        errors.phone = '請輸入聯絡電話';
      }

      if (!values.email) {
        // 可以不用填，但如果要填，格式要對 (您可以依需求改成必填)
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
        errors.email = '請輸入正確的電子郵件格式';
      }

      if (!values.address) {
        errors.address = '請輸入收件地址';
      }

      return errors; // 回傳錯誤物件給 Formik
    },

    // 3. 按下送出且驗證成功後，會執行這裡 (取代原本的 onFinish)
    onSubmit: (values) => {
      if (cartItems.length === 0) {
        message.warning('購物車為空，無法結帳');
        navigate('/shop');
        return;
      }

      const order = checkout(values);
      if (order) {
        message.success(`訂單建立成功：${order.id}`);
        navigate(`/order/${order.id}`);
      } else {
        message.error('建立訂單失敗');
      }
    },
  });

  return (
    <div className="checkout-page">
      <div className="page-container">
        <h1 className="page-title">結帳</h1>

        <Row gutter={[32, 32]}>
          <Col xs={24} lg={16}>
            <Card>
              {/* Formik 的 handleSubmit 用在這邊 */}
              <Form layout="vertical" onFinish={formik.handleSubmit}>
                
                {/* 姓名 */}
                <Form.Item 
                  label="收件人姓名"
                  validateStatus={formik.touched.name && formik.errors.name ? 'error' : ''}
                  help={formik.touched.name && formik.errors.name}
                >
                  <Input 
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="請輸入姓名"
                  />
                </Form.Item>

                {/* 電話 */}
                <Form.Item 
                  label="聯絡電話"
                  validateStatus={formik.touched.phone && formik.errors.phone ? 'error' : ''}
                  help={formik.touched.phone && formik.errors.phone}
                >
                  <Input 
                    name="phone"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="例如：0912345678"
                  />
                </Form.Item>

                {/* 信箱 */}
                <Form.Item 
                  label="電子郵件"
                  validateStatus={formik.touched.email && formik.errors.email ? 'error' : ''}
                  help={formik.touched.email && formik.errors.email}
                >
                  <Input 
                    name="email"
                    type="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="選填"
                  />
                </Form.Item>

                {/* 地址 */}
                <Form.Item 
                  label="收件地址"
                  validateStatus={formik.touched.address && formik.errors.address ? 'error' : ''}
                  help={formik.touched.address && formik.errors.address}
                >
                  <Input.TextArea 
                    name="address"
                    rows={4} 
                    value={formik.values.address}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="請輸入完整收件地址"
                  />
                </Form.Item>

                <Form.Item>
                  <Button type="primary" htmlType="submit">
                    送出訂單
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>

          {/* 右側：訂單摘要 */}
          <Col xs={24} lg={8}>
            <Card className="order-summary">
              <h2>訂單摘要</h2>

              <div className="summary-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="summary-item">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="price">NT$ {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <Divider />

              <div className="summary-row">
                <span>小計:</span>
                <span>NT$ {calculateTotal()}</span>
              </div>

              <div className="summary-row">
                <span>運費:</span>
                <span>NT$ 0 (免運)</span>
              </div>

              <Divider />

              <div className="summary-row total-row">
                <span>總計:</span>
                <span className="total-price">NT$ {calculateTotal()}</span>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}