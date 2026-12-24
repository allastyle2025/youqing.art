export interface Album {
  id: number;
  title: {
    zh: string;
    en: string;
  };
  date: string;
  description: {
    zh: string;
    en: string;
  };
  cover: string;
  imageCount: number;
}

export const albums: Album[] = [
  {
    id: 1,
    title: {
      zh: "《有情》素人舞作首度亮相",
      en: "You Qing Amateur Dance Debut"
    },
    date: "2024.10.6",
    description: {
      zh: "首次呈现素人舞者的作品",
      en: "First presentation of amateur dancers' work"
    },
    cover: "https://cdn.djybrs.cn/uploads/youqing/20241006/2024-10-6.8.JPG",
    imageCount: 10
  },
  {
    id: 2,
    title: {
      zh: "《有情》全国社群大会开幕式演出",
      en: "You Qing at National Community Conference"
    },
    date: "2024.10.26",
    description: {
      zh: "社群大会开幕式精彩演出",
      en: "Wonderful performance at the conference opening ceremony"
    },
    cover: "https://cdn.djybrs.cn/uploads/youqing/20241026/2024-10-26.15.JPG",
    imageCount: 16
  },
  {
    id: 3,
    title: {
      zh: "《有情·万物生》崇明岛首演",
      en: "You Qing: The Awakening of All Beings - Chongming Island Premiere"
    },
    date: "2025.10.7",
    description: {
      zh: "在自然之地的生态舞蹈首演",
      en: "Eco-dance premiere in nature"
    },
    cover: "https://cdn.djybrs.cn/uploads/youqing/20251007/2025-10-07.6.JPG",
    imageCount: 9
  },
  {
    id: 4,
    title: {
      zh: "《有情·万物生》蛇口戏剧节",
      en: "You Qing: The Awakening of All Beings at Shekou Theatre Festival"
    },
    date: "2025.11.8",
    description: {
      zh: "蛇口戏剧节上的精彩表演",
      en: "Wonderful performance at Shekou Theatre Festival"
    },
    cover: "https://cdn.djybrs.cn/uploads/youqing/20251108/2025-11-08.8.JPG",
    imageCount: 9
  },
  {
    id: 5,
    title: {
      zh: "《有情·思源》年度作品震撼上演",
      en: "You Qing: Remembering the Source Annual Performance"
    },
    date: "2026.10.6",
    description: {
      zh: "长江入海口艺术驻地创作",
      en: "Art residency creation at the mouth of the Yangtze River"
    },
    cover: "/assets/images/youqing-2026-10-06-1.jpg",
    imageCount: 7
  }
];
