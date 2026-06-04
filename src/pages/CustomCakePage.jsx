import { useState } from 'react';
import { Button, Card, Select, Input, Row, Col, message, Progress } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import './CustomCakePage.css';
import { useAppContext } from '../AppContext';

// ==========================================
// 1. 引入圖片 
// ==========================================
import baseVanilla from '../assets/cake-parts/base_vanilla.png';
import baseChocolate from '../assets/cake-parts/base_chocolate.png';
import baseMatcha from '../assets/cake-parts/base_matcha.png';
import baseStrawberry from '../assets/cake-parts/base_strawberry.png';

import glazeStrawberry from '../assets/cake-parts/glaze_strawberry.png';
import glazeChocolate from '../assets/cake-parts/glaze_chocolate.png';
import glazeMatcha from '../assets/cake-parts/glaze_matcha.png';
import glazeLemon from '../assets/cake-parts/glaze_lemon.png';

import frostingCream from '../assets/cake-parts/frosting_cream.png';
import frostingBlueberry from '../assets/cake-parts/frosting_blueberry.png';
import frostingChocolate from '../assets/cake-parts/frosting_chocolate.png';

import toppingStrawberry from '../assets/cake-parts/topping_strawberry.png';
import toppingBlueberry from '../assets/cake-parts/topping_blueberry.png';
import toppingGreenGrapes from '../assets/cake-parts/topping_green_grapes.png';

import decorationCanele from '../assets/cake-parts/decoration_Canelé.png'; 
import decorationMarshmallow from '../assets/cake-parts/decoration_marshmallow.png';
import decorationMacarons from '../assets/cake-parts/decoration_macarons.png';

// 2. 建立圖片對應表
const imageMap = {
  base: {
    vanilla: baseVanilla,
    chocolate: baseChocolate,
    matcha: baseMatcha,
    strawberry: baseStrawberry
  },
  glaze: {
    strawberry: glazeStrawberry,
    chocolate: glazeChocolate,
    matcha: glazeMatcha,
    lemon: glazeLemon
  },
  frosting: {
    cream: frostingCream,
    blueberry: frostingBlueberry,
    chocolate: frostingChocolate
  },
  topping: {
    strawberry: toppingStrawberry,
    blueberry: toppingBlueberry,
    green_grapes: toppingGreenGrapes
  },
  decoration: {
    canele: decorationCanele, // 統一小寫 key
    marshmallow: decorationMarshmallow,
    macarons: decorationMacarons
  }
};

// 3. 多重元件座標設定表
const layoutPositions = {
  frosting: [
    { left: '50%', bottom: '65%', zIndex: 11, width: '12%' },
    { left: '35%', bottom: '63%', zIndex: 12, width: '12%' },
    { left: '65%', bottom: '63%', zIndex: 12, width: '12%' },
    { left: '21%', bottom: '57%', zIndex: 15, width: '13%' },
    { left: '79%', bottom: '57%', zIndex: 15, width: '13%' },
    { left: '39%', bottom: '51%', zIndex: 19, width: '14%' },
    { left: '61%', bottom: '51%', zIndex: 19, width: '14%' },
  ],
  topping: [
    { left: '42%', bottom: '65%', zIndex: 10, width: '12%' },
    { left: '60%', bottom: '65%', zIndex: 10, width: '12%' },
    { left: '27%', bottom: '61%', zIndex: 13, width: '13%' },
    { left: '73%', bottom: '61%', zIndex: 13, width: '13%' },
    { left: '29%', bottom: '53%', zIndex: 17, width: '14%' },
    { left: '71%', bottom: '53%', zIndex: 17, width: '14%' },
    { left: '50%', bottom: '51%', zIndex: 18, width: '13%' },
  ],
  decoration: [
    { left: '42%', bottom: '61%', zIndex: 14, width: '10%' },
    { left: '58%', bottom: '61%', zIndex: 14, width: '10%' },
    { left: '50%', bottom: '55%', zIndex: 16, width: '13%' },
  ]
};

export default function CustomCakePage() {
  const cakeOptions = {
    base: [
      { value: 'vanilla', label: '香草蛋糕', price: 260 },
      { value: 'chocolate', label: '巧克力蛋糕', price: 280 },
      { value: 'matcha', label: '抹茶蛋糕', price: 300 },
      { value: 'strawberry', label: '草莓蛋糕', price: 280 }
    ],
    glaze: [
      { value: 'strawberry', label: '草莓果醬淋面', price: 60 },
      { value: 'chocolate', label: '巧克力甘納許', price: 50 },
      { value: 'matcha', label: '抹茶淋面', price: 60 },
      { value: 'lemon', label: '檸檬淋面', price: 50 },
      { value: 'none', label: '無', price: 0 }
    ],
    frosting: [
      { value: 'cream', label: '鮮奶油', price: 40 },
      { value: 'blueberry', label: '藍莓奶油', price: 60 },
      { value: 'chocolate', label: '巧克力奶油', price: 50 },
      { value: 'none', label: '無', price: 0 }
    ],
    topping: [
      { value: 'strawberry', label: '新鮮草莓', price: 80 },
      { value: 'blueberry', label: '藍莓', price: 60 },
      { value: 'green_grapes', label: '綠葡萄', price: 70 },
      { value: 'none', label: '無', price: 0 }
    ],
    decoration: [
      { value: 'canele', label: '可麗露', price: 90 }, // 改為 canele
      { value: 'marshmallow', label: '棉花糖', price: 40 },
      { value: 'macarons', label: '馬卡龍', price: 150 },
      { value: 'none', label: '無', price: 0 }
    ]
  };

  const [selectedBase, setSelectedBase] = useState('vanilla');
  const [selectedGlaze, setSelectedGlaze] = useState('none');
  const [selectedFrosting, setSelectedFrosting] = useState('cream');
  const [selectedTopping, setSelectedTopping] = useState('strawberry');
  const [selectedDecoration, setSelectedDecoration] = useState('none');
  const [giftMessage, setGiftMessage] = useState('');

  const { addToCart } = useAppContext();

  const calculateProgress = () => {
    let completed = 0;
    if (selectedBase) completed++;
    if (selectedGlaze !== 'none') completed++;
    if (selectedFrosting !== 'none') completed++;
    if (selectedTopping !== 'none') completed++;
    if (selectedDecoration !== 'none') completed++;
    return (completed / 5) * 100;
  };

  const calculatePrice = () => {
    const basePrice = cakeOptions.base.find((b) => b.value === selectedBase)?.price || 0;
    const glazePrice = cakeOptions.glaze.find((g) => g.value === selectedGlaze)?.price || 0;
    const frostingPrice = cakeOptions.frosting.find((f) => f.value === selectedFrosting)?.price || 0;
    const toppingPrice = cakeOptions.topping.find((t) => t.value === selectedTopping)?.price || 0;
    const decorationPrice = cakeOptions.decoration.find((d) => d.value === selectedDecoration)?.price || 0;
    return basePrice + glazePrice + frostingPrice + toppingPrice + decorationPrice;
  };

  const handleAddToCart = () => {
    const totalPrice = calculatePrice();
    const product = {
      id: `custom-${Date.now()}`,
      name: '客製專屬蛋糕',
      price: totalPrice,
      quantity: 1,
      options: {
        base: selectedBase,
        glaze: selectedGlaze,
        frosting: selectedFrosting,
        topping: selectedTopping,
        decoration: selectedDecoration,
        giftMessage
      },
      image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=500&h=500&fit=crop' 
    };

    addToCart(product);
    message.success(`客製蛋糕已加入購物車 (NT$ ${totalPrice})`);
  };

  const progress_value = calculateProgress();
  const totalPrice = calculatePrice();

  return (
    <div className="custom-cake-page">
      <div className="page-container">
        <h1 className="page-title">設計您的專屬蛋糕</h1>

        <Row gutter={[32, 32]} className="custom-content">
          <Col xs={24} md={12}>
            <Card className="options-card">
              <h2>客製化選項</h2>
              <div className="progress-section">
                <p>設計進度</p>
                <Progress 
                  percent={progress_value} 
                  status="active" 
                  strokeColor="#C08552" 
                />
              </div>

              {/* 選項清單 */}
              <div className="option-group">
                <label>蛋糕基底 *</label>
                <Select value={selectedBase} onChange={setSelectedBase} style={{ width: '100%' }}>
                  {cakeOptions.base.map((o) => (
                    <Select.Option key={o.value} value={o.value}>{o.label} (+NT$ {o.price})</Select.Option>
                  ))}
                </Select>
              </div>

              <div className="option-group">
                <label>淋面 / 抹醬</label>
                <Select value={selectedGlaze} onChange={setSelectedGlaze} style={{ width: '100%' }}>
                  {cakeOptions.glaze.map((o) => (
                    <Select.Option key={o.value} value={o.value}>{o.label} (+NT$ {o.price})</Select.Option>
                  ))}
                </Select>
              </div>

              <div className="option-group">
                <label>奶油類型</label>
                <Select value={selectedFrosting} onChange={setSelectedFrosting} style={{ width: '100%' }}>
                  {cakeOptions.frosting.map((o) => (
                    <Select.Option key={o.value} value={o.value}>{o.label} (+NT$ {o.price})</Select.Option>
                  ))}
                </Select>
              </div>

              <div className="option-group">
                <label>配料</label>
                <Select value={selectedTopping} onChange={setSelectedTopping} style={{ width: '100%' }}>
                  {cakeOptions.topping.map((o) => (
                    <Select.Option key={o.value} value={o.value}>{o.label} (+NT$ {o.price})</Select.Option>
                  ))}
                </Select>
              </div>

              <div className="option-group">
                <label>裝飾</label>
                <Select value={selectedDecoration} onChange={setSelectedDecoration} style={{ width: '100%' }}>
                  {cakeOptions.decoration.map((o) => (
                    <Select.Option key={o.value} value={o.value}>{o.label} (+NT$ {o.price})</Select.Option>
                  ))}
                </Select>
              </div>

              <div className="option-group">
                <label>贈禮小卡訊息</label>
                <Input.TextArea
                  placeholder="輸入您想要的小卡訊息 (選填)"
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  maxLength={100}
                  rows={4}
                />
                <p className="char-count">{giftMessage.length}/100</p>
              </div>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card className="preview-card">
              <h2>設計預覽</h2>
              <div className="cake-preview-container">
                {/* 1. 基底層 */}
                <img 
                  src={imageMap.base?.[selectedBase]} 
                  className="cake-part base-layer" 
                  alt="蛋糕基底" 
                />
                
                {/* 2. 淋面層 */}
                {selectedGlaze !== 'none' && (
                  <img 
                    src={imageMap.glaze?.[selectedGlaze]} 
                    className="cake-part glaze-layer" 
                    alt="淋面" 
                  />
                )}
                
                {/* 3. 奶油層 */}
                {selectedFrosting !== 'none' && layoutPositions.frosting.map((pos, idx) => (
                   <img 
                     key={`frost-${idx}`}
                     src={imageMap.frosting?.[selectedFrosting]} 
                     className="cake-part" 
                     style={pos}
                     alt="奶油" 
                   />
                ))}
                
                {/* 4. 配料層 */}
                {selectedTopping !== 'none' && layoutPositions.topping.map((pos, idx) => (
                  <img 
                    key={`top-${idx}`}
                    src={imageMap.topping?.[selectedTopping]} 
                    className="cake-part" 
                    style={pos}
                    alt="配料" 
                  />
                ))}
                
                {/* 5. 裝飾層 */}
                {selectedDecoration !== 'none' && layoutPositions.decoration.map((pos, idx) => (
                  <img 
                    key={`deco-${idx}`}
                    src={imageMap.decoration?.[selectedDecoration]} 
                    className="cake-part" 
                    style={pos}
                    alt="裝飾" 
                  />
                ))}
              </div>

              <div className="purchase-info">
                <div className="price-display">
                  <span>總價:</span>
                  <span className="total-price">NT$ {totalPrice}</span>
                </div>
                <Button
                  type="primary"
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  onClick={handleAddToCart}
                  className="add-to-cart-btn"
                >
                  加入購物車
                </Button>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}