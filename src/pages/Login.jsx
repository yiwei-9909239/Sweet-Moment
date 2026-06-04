import { Form, Input, Button, Card, message } from 'antd';
import { useAppContext } from '../AppContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const { login } = useAppContext();
  const navigate = useNavigate();

  const onFinish = (values) => {
    const res = login(values);
    if (res.success) {
      message.success('登入成功');
      navigate('/member');
    } else {
      message.error(res.message);
    }
  };

  return (
    <div className="auth-page" style={{ padding: 24 }}>
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#4A3728' }}>會員登入</h1>
        <Card>
          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item name="email" label="電子郵件" rules={[{ required: true, message: '請輸入電子郵件' }]}>
              <Input />
            </Form.Item>

            <Form.Item name="password" label="密碼" rules={[{ required: true, message: '請輸入密碼' }]}>
              <Input.Password />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>登入</Button>
            </Form.Item>

            <div style={{ textAlign: 'center' }}>
              還沒有帳號？ <Link to="/register">註冊</Link>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}
