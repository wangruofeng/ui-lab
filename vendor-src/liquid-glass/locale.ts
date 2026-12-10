const english = new URLSearchParams(location.search).get('lang') === 'en'
document.documentElement.lang = english ? 'en' : 'zh-CN'
export const t = (zh: string, en: string) => english ? en : zh
