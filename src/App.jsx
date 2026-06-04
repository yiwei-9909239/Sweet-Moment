import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, Layout as AntLayout, message } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { AppProvider, useAppContext } from './AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';
import FaqPage from './pages/FaqPage';
import PolicyPage from './pages/PolicyPage';

// 頁面導入
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import DessertDetailPage from './pages/DessertDetailPage';
import CustomCakePage from './pages/CustomCakePage';
import CartPage from './pages/CartPage';
import Member from './pages/Member';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import OrderDetailPage from './pages/OrderDetailPage';
import CheckoutPage from './pages/CheckoutPage';


const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAppContext(); 

  // 如果沒有登入，彈出警告並強制導向登入頁面
  if (!isAuthenticated) {
    message.warning('請先登入會員以繼續操作！');
    return <Navigate to="/login" replace />; 
  }
  return children; 
};

function AppContent() {
  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Header />
      <AntLayout.Content>
        <Routes>
          {/* 公開頁面 */}
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/dessert/:id" element={<DessertDetailPage />} />
          <Route path="/custom" element={<CustomCakePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/policy" element={<PolicyPage />} />

          {/* 私密頁面 (套上 ProtectedRoute) */}
          <Route path="/checkout" element={ <ProtectedRoute><CheckoutPage /></ProtectedRoute> } />
          <Route path="/member" element={ <ProtectedRoute><Member /></ProtectedRoute> } />
          <Route path="/order/:id" element={ <ProtectedRoute><OrderDetailPage /></ProtectedRoute> } />
        </Routes>
      </AntLayout.Content>
      <Footer />
    </AntLayout>
  );
}

function App() {
  return (
    <ConfigProvider 
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#C08552', 
          borderRadius: 8, 
          colorTextBase: '#4A3728', 
          colorLink: '#4A3728',       
          colorLinkHover: '#C08552', 
        },
      }}
    >
      <Router>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </Router>
    </ConfigProvider>
  );
}

export default App;