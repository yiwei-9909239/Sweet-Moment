import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './InfoPages.css';

export default function AboutPage() {
  const { pathname, hash } = useLocation();


  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return (
    <div className="info-page">
      <div className="page-container">
        <h1 className="page-title">關於我們</h1>
        <div className="info-content">
          <section id="story" className="info-section">
            <h2>品牌故事</h2>
            <p>Sweet Moments 創立於 2024 年，源自於一個簡單的信念：「讓每一口甜點，都成為生活中的美好記憶。」</p>
            <p>我們的創辦人曾在法國深造烘焙技術，深知真正的美味來自於對食材的堅持與對溫度的掌控。我們不使用任何人工香精，只選用頂級法國發酵奶油、日本進口麵粉以及台灣在地新鮮水果，為您帶來最純粹的味覺享受。</p>
          </section>

          <section id="team" className="info-section">
            <h2>我們的團隊</h2>
            <p>我們擁有一群熱愛甜點的專業烘焙師傅與設計師。每一款甜點的誕生，都經過無數次的口味測試與視覺雕琢。我們相信，甜點不僅是味蕾的享受，更是視覺的藝術品。</p>
          </section>

          <section id="partners" className="info-section">
            <h2>合作夥伴</h2>
            <p>為確保品質，我們與台灣各地優質小農合作，產地直送新鮮草莓、藍莓與在地嚴選茶葉。同時，我們也採用了各大國際知名頂級巧克力品牌作為我們的常備原料。</p>
          </section>
        </div>
      </div>
    </div>
  );
}