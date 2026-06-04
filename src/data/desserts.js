// 甜點商品資料庫
import 法式檸檬塔 from '../assets/法式檸檬塔.avif';
import 馬卡龍禮盒 from '../assets/馬卡龍禮盒.avif';
import 黑森林切片蛋糕 from '../assets/黑森林切片蛋糕.webp';
import 草莓起司蛋糕 from '../assets/草莓起司蛋糕.jpg';
import 焦糖布丁塔 from '../assets/焦糖布丁塔.jpg';
import 千層蛋糕 from '../assets/千層蛋糕.jpg';
import 抹茶提拉米蘇 from '../assets/抹茶提拉米蘇.webp';
import 巧克力熔岩蛋糕 from '../assets/巧克力熔岩蛋糕.jpg';

export const desserts = [
  {
    id: 'd001',
    name: '法式檸檬塔',
    category: '塔類',
    price: 180,
    imageUrl: 法式檸檬塔,
    description: '酸甜適中的檸檬內餡搭配香脆塔皮，是夏日必備的清爽甜點。',
    available: true,
    tags: ['人氣爆款', '清爽', '夏日限定'],
    flavorProfile: {
      sweet: 3,
      sour: 4,
      creamy: 2,
      crispy: 5
    }
  },
  {
    id: 'd002',
    name: '經典馬卡龍禮盒',
    category: '馬卡龍',
    price: 680,
    imageUrl: 馬卡龍禮盒,
    description: '精選12款馬卡龍，色彩繽紛，風味多變，是送禮的最佳選擇。',
    available: true,
    tags: ['禮盒', '多風味', '送禮推薦'],
    flavorProfile: {
      sweet: 4,
      sour: 1,
      creamy: 4,
      crispy: 3
    }
  },
  {
    id: 'd003',
    name: '黑森林切片蛋糕',
    category: '蛋糕',
    price: 150,
    imageUrl: 黑森林切片蛋糕,
    description: '巧克力蛋糕層層堆疊，搭配新鮮櫻桃與鮮奶油，濃郁香甜。',
    available: false,
    tags: ['巧克力', '經典', '已售罄'],
    flavorProfile: {
      sweet: 4,
      sour: 1,
      creamy: 5,
      crispy: 2
    }
  },
  {
    id: 'd004',
    name: '草莓起司蛋糕',
    category: '蛋糕',
    price: 220,
    imageUrl: 草莓起司蛋糕,
    description: '濃郁起司搭配新鮮草莓，冷凍後享用風味更佳。',
    available: true,
    tags: ['起司', '草莓', '冷凍甜點'],
    flavorProfile: {
      sweet: 4,
      sour: 2,
      creamy: 5,
      crispy: 1
    }
  },
  {
    id: 'd005',
    name: '焦糖布丁塔',
    category: '塔類',
    price: 160,
    imageUrl: 焦糖布丁塔,
    description: '香脆塔皮內填充滑順布丁，淋上焦糖醬，甜蜜誘人。',
    available: true,
    tags: ['焦糖', '布丁', '經典'],
    flavorProfile: {
      sweet: 5,
      sour: 0,
      creamy: 4,
      crispy: 4
    }
  },
  {
    id: 'd006',
    name: '千層蛋糕',
    category: '蛋糕',
    price: 280,
    imageUrl: 千層蛋糕,
    description: '薄如蟬翼的蛋糕層層堆疊，搭配濃郁奶油，層次豐富。',
    available: true,
    tags: ['千層', '奶油', '進階'],
    flavorProfile: {
      sweet: 4,
      sour: 0,
      creamy: 5,
      crispy: 2
    }
  },
  {
    id: 'd007',
    name: '抹茶提拉米蘇',
    category: '蛋糕',
    price: 200,
    imageUrl: 抹茶提拉米蘇,
    description: '日式抹茶與義式提拉米蘇的完美融合，苦甜平衡。',
    available: true,
    tags: ['抹茶', '提拉米蘇', '創意'],
    flavorProfile: {
      sweet: 3,
      sour: 1,
      creamy: 4,
      crispy: 1
    }
  },
  {
    id: 'd008',
    name: '巧克力熔岩蛋糕',
    category: '蛋糕',
    price: 190,
    imageUrl: 巧克力熔岩蛋糕,
    description: '切開時巧克力漿流出，溫熱享用最佳，濃郁巧克力香氣十足。',
    available: true,
    tags: ['巧克力', '熔岩', '溫熱享用'],
    flavorProfile: {
      sweet: 4,
      sour: 0,
      creamy: 3,
      crispy: 2
    }
  }
];

// 按分類分組
export const categorizedDesserts = desserts.reduce((acc, dessert) => {
  if (!acc[dessert.category]) {
    acc[dessert.category] = [];
  }
  acc[dessert.category].push(dessert);
  return acc;
}, {});

// 取得所有分類
export const categories = Object.keys(categorizedDesserts);
