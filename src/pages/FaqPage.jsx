import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Collapse } from 'antd';
import './InfoPages.css';

export default function FaqPage() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  const items = [
    { key: '1', label: '如何訂購客製化蛋糕？', children: <p>請前往「客製化蛋糕」頁面，依照步驟選擇您的蛋糕基底、淋面、奶油、配料及裝飾，最後點擊加入購物車並結帳即可。</p> },
    { key: '2', label: '下單後幾天會收到？', children: <p>為確保新鮮，我們皆採接單現做。一般商品需提前 3 天預訂，大型客製化蛋糕請提前 7 天預訂。</p> },
    { key: '3', label: '蛋糕可以宅配嗎？', children: <p>部分蛋糕因裝飾脆弱，僅限高雄市門市自取或專車配送。慕斯類或常溫甜點則提供黑貓低溫宅配服務。</p> },
    { key: '4', label: '收到商品有問題怎麼辦？', children: <p>若商品在運送過程中有嚴重毀損，請於收到商品後 2 小時內拍照並聯繫我們的客服，我們將盡快為您處理。</p> },
  ];

  return (
    <div className="info-page">
      <div className="page-container">
        <h1 className="page-title">幫助中心</h1>
        <div className="info-content">
          <section id="faq" className="info-section">
            <h2>常見問題 (FAQ)</h2>
            <Collapse items={items} className="custom-collapse" />
          </section>

          <section id="shipping" className="info-section">
            <h2>配送說明</h2>
            <p>1. 門市自取：免運費，請於營業時間內前往門市取貨。<br/>
               2. 專車快遞：僅限南高屏地區，運費依距離計算 (NT$ 150 起)。<br/>
               3. 低溫宅配：全台配送，運費固定 NT$ 180 (單筆滿 NT$ 2,000 免運)。</p>
          </section>

          <section id="return" className="info-section">
            <h2>退貨政策</h2>
            <p>依據消保法規定，生鮮食品不適用於 7 天鑑賞期。除商品本身有瑕疵或運送過程造成的嚴重損毀外，恕不接受退換貨。敬請見諒。</p>
          </section>
        </div>
      </div>
    </div>
  );
}