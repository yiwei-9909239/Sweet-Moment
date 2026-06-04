import { Form, Input, Button, Card, message } from 'antd';
import { useAppContext } from '../AppContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const { register } = useAppContext();
  const navigate = useNavigate();

  const onFinish = (values) => {
    const res = register(values);
    if (res.success) {
      message.success('註冊並自動登入成功');
      navigate('/member');
    } else {
      message.error(res.message);
    }
  };

  return (
    <div className="auth-page" style={{ padding: 24 }}>
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#4A3728' }}>註冊帳號</h1>
        <Card>
          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item name="name" label="姓名" rules={[{ required: true, message: '請輸入姓名' }]}>
              <Input />
            </Form.Item>

            <Form.Item name="phone" label="聯絡電話">
              <Input />
            </Form.Item>

            <Form.Item name="email" label="電子郵件" rules={[{ required: true, message: '請輸入電子郵件' }]}>
              <Input />
            </Form.Item>

            <Form.Item name="password" label="密碼" rules={[{ required: true, message: '請輸入密碼' }]}>
              <Input.Password />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>註冊</Button>
            </Form.Item>

            <div style={{ textAlign: 'center' }}>
              已有帳號？ <Link to="/login">登入</Link>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}
