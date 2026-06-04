import { useState } from 'react'; 
import { Card, Row, Col, Table, Avatar, Button, Divider, Progress, Modal, Form, Input, message } from 'antd'; 
import { Link } from 'react-router-dom';
import { UserOutlined, ShoppingOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';
import { useAppContext } from '../AppContext';
import './Member.css';

export default function Member() {
  const { memberInfo, orderHistory, updateMemberInfo } = useAppContext();
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // 打開彈窗
  const showModal = () => {
    form.setFieldsValue({
      name: memberInfo.name,
      email: memberInfo.email,
      phone: memberInfo.phone,
    });
    setIsModalVisible(true);
  };

  // 取消
  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleSave = (values) => {
    updateMemberInfo(values); 
    message.success('個人資料更新成功！下次登入請使用新信箱。');
    setIsModalVisible(false);
  };

  // 等級計算邏輯
  const totalSpent = orderHistory.reduce((sum, order) => sum + order.total, 0);
  let currentTier = '銅牌';
  let nextTier = '銀牌';
  let nextThreshold = 6000;
  let progressPercent = 0;

  if (totalSpent < 6000) {
    currentTier = '銅牌';
    nextTier = '銀牌';
    nextThreshold = 6000;
    progressPercent = (totalSpent / 6000) * 100;
  } else if (totalSpent >= 6000 && totalSpent < 12000) {
    currentTier = '銀牌';
    nextTier = '金牌';
    nextThreshold = 12000;
    progressPercent = (totalSpent / 12000) * 100; 
  } else {
    currentTier = '金牌';
    nextTier = '已達最高等級';
    nextThreshold = totalSpent;
    progressPercent = 100;
  }

  const amountToNextTier = nextThreshold - totalSpent;

  // 表格
  const columns = [
    {
      title: '訂單編號',
      dataIndex: 'id',
      key: 'id',
      render: (id) => <Link to={`/order/${id}`} className="order-id">{id}</Link>
    },
    { title: '訂單日期', dataIndex: 'date', key: 'date' },
    { title: '商品數量', dataIndex: 'items', key: 'items', render: (items) => items.length },
    { title: '訂單金額', dataIndex: 'total', key: 'total', render: (total) => `NT$ ${total.toLocaleString()}` },
    { title: '訂單狀態', dataIndex: 'status', key: 'status', render: (status) => <span className="status-badge">{status}</span> }
  ];

  return (
    <div className="member-page">
      <div className="page-container">
        <h1 className="page-title">會員中心</h1>

        <Row gutter={[32, 32]}>
          <Col xs={24} md={8}>
            <Card className="member-info-card">
              <div className="member-header">
                <Avatar size={100} src={memberInfo.avatar} alt={memberInfo.name} icon={<UserOutlined />} />
                <h2>{memberInfo.name}</h2>
              </div>
              <Divider />
              <div className="member-details">
                <div className="detail-item">
                  <MailOutlined className="icon" />
                  <div><p className="label">電子郵件</p><p className="value">{memberInfo.email}</p></div>
                </div>
                <div className="detail-item">
                  <PhoneOutlined className="icon" />
                  <div><p className="label">聯絡電話</p><p className="value">{memberInfo.phone}</p></div>
                </div>
                <div className="detail-item">
                  <UserOutlined className="icon" />
                  <div><p className="label">會員 ID</p><p className="value">{memberInfo.id}</p></div>
                </div>
              </div>
              <Button type="primary" block style={{ marginTop: '16px' }} onClick={showModal}>編輯個人資料</Button>
            </Card>
          </Col>

          <Col xs={24} md={16}>
            <div className="statistics">
              <Card className="stat-card dashboard-card">
                <div className="dashboard-wrapper">
                  <div className="dashboard-left">
                    <div className="stat-label"><ShoppingOutlined style={{ marginRight: '8px' }}/> 總訂單數</div>
                    <div className="stat-value">{orderHistory.length}</div>
                  </div>
                  <div className="dashboard-right">
                    <div className="tier-header">
                      <div><div className="stat-label">會員等級</div><div className="tier-title">{currentTier}會員</div></div>
                      <div className="tier-amount-wrap"><div className="stat-label">累計消費</div><div className="stat-value">NT$ {totalSpent.toLocaleString()}</div></div>
                    </div>
                    <div className="tier-progress-section">
                      {currentTier !== '金牌' ? (
                        <>
                          <div className="progress-text">
                            <span>距離升級 {nextTier} 還差 NT$ {amountToNextTier.toLocaleString()}</span>
                            <span className="progress-fraction">{totalSpent.toLocaleString()} / {nextThreshold.toLocaleString()}</span>
                          </div>
                          <Progress percent={progressPercent} showInfo={false} strokeColor="#C08552" trailColor="#E8D8C8" />
                        </>
                      ) : (
                        <div className="progress-text maxed-out">🎉 恭喜您！已成為我們最尊貴的金牌會員。</div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="order-history-card">
              <h3>訂單歷史</h3>
              {orderHistory.length === 0 ? (
                <div className="empty-state">
                  <p>尚無訂單紀錄</p><p className="hint">開始購物以建立您的訂單歷史</p>
                </div>
              ) : (
                <Table columns={columns} dataSource={orderHistory} rowKey="id" pagination={{ pageSize: 5 }} className="order-table" />
              )}
            </Card>
          </Col>
        </Row>
      </div>

      <Modal
        title="編輯個人資料" open={isModalVisible} onOk={() => form.submit()} onCancel={handleCancel} okText="儲存" cancelText="取消" centered
      >
        <Form form={form} layout="vertical" onFinish={handleSave} style={{ marginTop: '20px' }}>
          <Form.Item name="name" label="姓名" rules={[{ required: true, message: '請輸入姓名！' }]}>
            <Input placeholder="請輸入姓名" />
          </Form.Item>
          <Form.Item name="email" label="電子郵件" rules={[{ required: true, message: '請輸入電子郵件！' }, { type: 'email', message: '請輸入正確的信箱格式！' }]}>
            <Input placeholder="請輸入電子郵件" />
          </Form.Item>
          <Form.Item name="phone" label="聯絡電話" rules={[{ required: true, message: '請輸入聯絡電話！' }]}>
            <Input placeholder="請輸入聯絡電話" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}