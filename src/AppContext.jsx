import { createContext, useContext, useState } from 'react';

// 建立全域狀態上下文
const AppContext = createContext();

// 提供者元件
export function AppProvider({ children }) {
  // 購物車狀態
  const [cartItems, setCartItems] = useState([]);
  
  // 會員資訊（先讀 localStorage）
  const initialMember = (() => {
    try {
      const stored = localStorage.getItem('authUser');
      return stored ? JSON.parse(stored) : { id: null, name: '訪客', email: '', phone: '', avatar: '' };
    } catch (e) {
      return { id: null, name: '訪客', email: '', phone: '', avatar: '' };
    }
  })();

  const [memberInfo, setMemberInfo] = useState(initialMember);

  // 訂單歷史
  const [orderHistory, setOrderHistory] = useState(() => {
    try {
      if (initialMember && initialMember.id) {
        const key = `orders_${initialMember.id}`;
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : [];
      }
      const g = localStorage.getItem('orders_guest');
      return g ? JSON.parse(g) : [];
    } catch (e) {
      return [];
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return !!localStorage.getItem('authUser');
    } catch (e) {
      return false;
    }
  });

  // ==========================================
  // 更新會員資料 (同步更新 LocalStorage)
  // ==========================================
  const updateMemberInfo = (newInfo) => {
    // 1. 更新目前的狀態
    const updatedInfo = { ...memberInfo, ...newInfo };
    setMemberInfo(updatedInfo);

    // 2. 更新目前的登入狀態 (authUser)
    localStorage.setItem('authUser', JSON.stringify(updatedInfo));

    // 3. 超級重要：去 users 資料庫裡面，把這筆帳號的資料也改掉！
    // 這樣下次才能用「新的 Email」登入
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(u => 
      u.id === updatedInfo.id ? { ...u, ...newInfo } : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  // 加入購物車
  const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + (product.quantity || 1) } : item));
    } else {
      setCartItems([...cartItems, { ...product, quantity: product.quantity || 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map((item) => item.id === productId ? { ...item, quantity } : item));
    }
  };

  const clearCart = () => setCartItems([]);

  const checkout = (customer) => {
    if (cartItems.length === 0) return null;
    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleDateString('zh-TW'),
      items: cartItems,
      total: calculateTotal(),
      status: '已完成',
      customer: customer || {}
    };
    const newHistory = [...orderHistory, order];
    setOrderHistory(newHistory);
    try {
      const key = memberInfo && memberInfo.id ? `orders_${memberInfo.id}` : 'orders_guest';
      localStorage.setItem(key, JSON.stringify(newHistory));
    } catch (e) {}
    clearCart();
    return order;
  };

  const calculateTotal = () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const getCartCount = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // 提供的值
  const value = {
    cartItems, addToCart, removeFromCart, updateCartQuantity, clearCart, calculateTotal, getCartCount,
    orderHistory, checkout,
    memberInfo, setMemberInfo, isAuthenticated,
    updateMemberInfo,

    register: (user) => {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const exists = users.find((u) => u.email === user.email);
      if (exists) return { success: false, message: 'Email 已被註冊' };

      const newUser = {
        id: `M${Date.now()}`,
        name: user.name,
        email: user.email,
        phone: user.phone,
        password: user.password,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(user.name)}`
      };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      const authUser = { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone, avatar: newUser.avatar };
      localStorage.setItem('authUser', JSON.stringify(authUser));
      setMemberInfo(authUser);
      try {
        const key = `orders_${authUser.id}`;
        const stored = localStorage.getItem(key);
        setOrderHistory(stored ? JSON.parse(stored) : []);
      } catch (e) { setOrderHistory([]); }
      setIsAuthenticated(true);
      return { success: true, user: authUser };
    },
    login: ({ email, password }) => {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const u = users.find((x) => x.email === email && x.password === password);
      if (!u) return { success: false, message: '帳號或密碼錯誤' };
      const authUser = { id: u.id, name: u.name, email: u.email, phone: u.phone, avatar: u.avatar };
      localStorage.setItem('authUser', JSON.stringify(authUser));
      setMemberInfo(authUser);
      try {
        const key = `orders_${authUser.id}`;
        const stored = localStorage.getItem(key);
        setOrderHistory(stored ? JSON.parse(stored) : []);
      } catch (e) { setOrderHistory([]); }
      setIsAuthenticated(true);
      return { success: true, user: authUser };
    },
    logout: () => {
      localStorage.removeItem('authUser');
      setMemberInfo({ id: null, name: '訪客', email: '', phone: '', avatar: '' });
      setOrderHistory([]);
      setIsAuthenticated(false);
    }
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// 自訂 Hook
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext 必須在 AppProvider 內使用');
  return context;
}