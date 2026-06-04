import { Card, Form, Input, Button, Row, Col, message } from 'antd';
import { PhoneOutlined, MailOutlined, EnvironmentOutlined } from '@ant-design/icons';
import './Contact.css';

export default function Contact() {
  const [form] = Form.useForm();

  const handleSubmit = (values) => {
    console.log('表單提交:', values);
    message.success('感謝您的聯絡！我們會盡快回覆您。');
    form.resetFields();
  };

  const contactInfo = [
    {
      icon: <PhoneOutlined className="contact-icon" />,
      title: '電話',
      content: '02-1234-5678',
      subtext: '週一至週五 10:00 - 18:00'
    },
    {
      icon: <MailOutlined className="contact-icon" />,
      title: '電子郵件',
      content: 'service@sweetmoments.com',
      subtext: '我們會在 24 小時內回覆'
    },
    {
      icon: <EnvironmentOutlined className="contact-icon" />,
      title: '實體店面',
      content: '高雄市高糖區甜點街 1 號',
      subtext: '營業時間：10:00 - 20:00'
    }
  ];

  return (
    <div className="contact-page">
      <div className="page-container">
        <h1 className="page-title">聯絡我們</h1>

        <Row gutter={[32, 32]}>
          {/* 左側：聯絡資訊 */}
          <Col xs={24} md={12}>
            <div className="contact-info-section">
              <h2>聯絡方式</h2>
              <div className="contact-cards">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="contact-info-card">
                    <div className="contact-item">
                      {info.icon}
                      <div className="contact-content">
                        <h3>{info.title}</h3>
                        <p className="main">{info.content}</p>
                        <p className="sub">{info.subtext}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* 營業時間 */}
              <Card className="business-hours">
                <h3>營業時間</h3>
                <div className="hours-grid">
                  <div className="hour-item">
                    <span className="day">週一 - 週五</span>
                    <span className="time">10:00 - 20:00</span>
                  </div>
                  <div className="hour-item">
                    <span className="day">週六 - 週日</span>
                    <span className="time">09:00 - 21:00</span>
                  </div>
                  <div className="hour-item">
                    <span className="day">國定假日</span>
                    <span className="time">10:00 - 18:00</span>
                  </div>
                </div>
              </Card>
            </div>
          </Col>

          {/* 右側：聯絡表單 */}
          <Col xs={24} md={12}>
            <Card className="contact-form-card">
              <h2>傳送訊息給我們</h2>
              <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                className="contact-form"
              >
                <Form.Item
                  label="姓名"
                  name="name"
                  rules={[{ required: true, message: '請輸入您的姓名' }]}
                >
                  <Input placeholder="請輸入您的姓名" />
                </Form.Item>

                <Form.Item
                  label="電子郵件"
                  name="email"
                  rules={[
                    { required: true, message: '請輸入您的電子郵件' },
                    { type: 'email', message: '請輸入有效的電子郵件' }
                  ]}
                >
                  <Input placeholder="your@email.com" />
                </Form.Item>

                <Form.Item
                  label="聯絡電話"
                  name="phone"
                  rules={[{ required: true, message: '請輸入您的聯絡電話' }]}
                >
                  <Input placeholder="09XX-XXX-XXX" />
                </Form.Item>

                <Form.Item
                  label="主旨"
                  name="subject"
                  rules={[{ required: true, message: '請輸入訊息主旨' }]}
                >
                  <Input placeholder="請輸入訊息主旨" />
                </Form.Item>

                <Form.Item
                  label="訊息內容"
                  name="message"
                  rules={[{ required: true, message: '請輸入訊息內容' }]}
                >
                  <Input.TextArea
                    placeholder="請輸入您的訊息內容..."
                    rows={6}
                  />
                </Form.Item>

                <Form.Item>
                  <Button type="primary" htmlType="submit" size="large" block>
                    傳送訊息
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}
