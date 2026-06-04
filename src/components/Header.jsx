import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layout, Menu, Badge, Avatar, Drawer, Button } from 'antd';
import { ShoppingCartOutlined, MenuOutlined, CloseOutlined } from '@ant-design/icons';
import { useAppContext } from '../AppContext';
import './Header.css';

const { Header } = Layout;

export default function HeaderComponent() {
  const { getCartCount, memberInfo, isAuthenticated, logout } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { key: 'home', label: <Link to="/">首頁</Link> },
    { key: 'shop', label: <Link to="/shop">甜點商城</Link> },
    { key: 'custom', label: <Link to="/custom">客製化蛋糕</Link> },
    { key: 'member', label: <Link to="/member">會員中心</Link> },
    { key: 'contact', label: <Link to="/contact">聯絡我們</Link> }
  ];

  const cartCount = getCartCount();

  // 根據當前路由獲取選中的菜單項
  const getSelectedKey = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path.startsWith('/shop')) return 'shop';
    if (path.startsWith('/custom')) return 'custom';
    if (path.startsWith('/member')) return 'member';
    if (path.startsWith('/contact')) return 'contact';
    return 'home';
  };

  return (
    <Header className="header-component">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo">
          Sweet Moments
        </Link>

        {/* 桌面版菜單 */}
        <Menu
          theme="light"
          mode="horizontal"
          items={menuItems}
          className="desktop-menu"
          selectedKeys={[getSelectedKey()]}
        />

        {/* 右側功能區 */}
        <div className="header-right">
          {/* 購物車 */}
          <Link to="/cart" className="cart-icon">
            <Badge count={cartCount} showZero>
              <ShoppingCartOutlined style={{ fontSize: '20px' }} />
            </Badge>
          </Link>

          {/* 會員區塊：登入/註冊 或 頭貼 */}
          {!isAuthenticated ? (
            <div style={{ display: 'flex', gap: 12 }}>
              <Link to="/login">登入</Link>
              <Link to="/register">註冊</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Link to="/member" className="member-avatar-link">
                <Avatar
                  size="large"
                  src={memberInfo.avatar}
                  alt={memberInfo.name}
                  className="member-avatar"
                />
              </Link>
              <a onClick={() => logout()} style={{ cursor: 'pointer' }}>登出</a>
            </div>
          )}

          {/* 手機版菜單按鈕 */}
          <Button
            type="text"
            icon={<MenuOutlined />}
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
          />
        </div>
      </div>

      {/* 手機版抽屜菜單 */}
      <Drawer
        title="菜單"
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        closeIcon={<CloseOutlined />}
      >
        <Menu
          mode="vertical"
          items={menuItems}
          onClick={() => setMobileMenuOpen(false)}
          selectedKeys={[getSelectedKey()]}
        />
      </Drawer>
    </Header>
  );
}
