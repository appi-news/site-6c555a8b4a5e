// 這套版型的固定文案（不是客戶資料）。
// 服務項目是客戶的資料（service.title、service.desc）；hero 的標語是 org.tagline。
// 其他文案要任何產業的客戶都說得通（tests/copy.test.mjs）。特色區的照片是版型範例圖，不加說明文字。
export const COPY = {
  hero: { imageAlt: '' },
  menu: { title: '服務項目' },
  gallery: {
    title: '特色',
    images: ['/assets/template/special-1.jpg', '/assets/template/special-2.jpg', '/assets/template/special-3.jpg'],
  },
  about: {
    title: '關於',
    text: '我們重視每一次的服務，用清楚的說明與用心的態度，讓您放心。',
  },
  blog: { title: '最新文章', more: '看全部文章' },
  contact: { title: '聯絡我們', lead: '有任何問題，歡迎用下面的方式與我們聯絡。' },
  footer: { articles: '文章' },
};
