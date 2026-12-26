import type { Language } from '../i18n';

export const EMAIL = 'fabrizziosana10@gmail.com';
export const GITHUB_URL = 'https://github.com/fabrizzio178';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/fabrizzio-sana/';

// /cv.pdf keeps its address because it is already linked from other places.
export const CV_URL: Record<Language, string> = {
  es: '/cv.pdf',
  en: '/cv-en.pdf',
};
