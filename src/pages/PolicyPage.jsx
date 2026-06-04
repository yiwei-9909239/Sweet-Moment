import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './InfoPages.css';

export default function PolicyPage() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      // 稍微延遲一下，確保畫面渲染完畢再滾動
      setTimeout(() => {
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return (
    <div className="info-page">
      <div className="page-container">
        <h1 className="page-title">法律與政策</h1>
        <div className="info-content">
          {/* Footer 點隱私政策 */}
          <section id="privacy" className="info-section">
            <h2>隱私政策</h2>
            <p>Sweet Moments 非常重視您的隱私權。我們僅會在為您處理訂單、提供客戶服務以及發送優惠資訊（需經您同意）時，收集與使用您的個人資料。我們承諾絕不將您的資料出售給第三方。</p>
          </section>

          {/* Footer 點服務條款 */}
          <section id="terms" className="info-section">
            <h2>服務條款</h2>
            <p>當您使用本網站進行購物時，即表示您同意我們的服務條款。我們保留隨時修改商品價格、下架商品以及拒絕服務的權利。訂單成立以本網站發送的「訂單確認信」為準。</p>
          </section>

          {/* Footer 點 Cookie */}
          <section id="cookie" className="info-section">
            <h2>Cookie 設定</h2>
            <p>本網站使用 Cookie 以提升您的瀏覽體驗、記住您的購物車內容以及分析網站流量。您可以隨時透過瀏覽器設定來禁用 Cookie，但這可能會導致網站部分功能無法正常運作。</p>
          </section>
        </div>
      </div>
    </div>
  );
}