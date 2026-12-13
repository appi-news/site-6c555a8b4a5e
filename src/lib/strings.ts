// core 頁面上的固定文案（不是客戶資料）。
export const STRINGS = {
  articles: '文章',
  articlesEmpty: '目前還沒有文章。',
  notFoundTitle: '找不到這個頁面',
  notFoundBody: '網址可能有誤，或頁面已經移除。',
  backHome: '回首頁',
  published: '發布',
  updated: '更新',
  readingTime: (minutes: number) => `約 ${minutes} 分鐘`,
  tldr: '重點',
  faq: '常見問題',
  references: '參考資料',
  reviewer: '審閱',
  disclosure: '揭露',
  author: '作者',
  contact: { 'contact.phone': '電話', 'contact.line': 'LINE', 'contact.email': 'Email', 'contact.mapUrl': '地圖' } as Record<string, string>,
  address: '地址',
};

export const DATE_LOCALE = 'zh-TW';
export const formatDate = (date: Date) => date.toLocaleDateString(DATE_LOCALE, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
