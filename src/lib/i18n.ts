// Shared locale helpers for the bilingual (id / en) Banyumala guide.
// id is the default locale (no path prefix); en lives under /en/.

export type Locale = 'id' | 'en';

export interface LocaleUrls {
  canonical: string; // absolute canonical URL for the current page
  idUrl: string; // absolute URL of the id (default) version
  enUrl: string; // absolute URL of the en version
  otherLocalePath: string; // path for the other locale, used by the language switch
}

// Given the current page pathname and its locale, return the canonical URL
// and the id/en alternate URLs. id is always the x-default target.
export function localeUrls(pathname: string, locale: Locale, site: URL): LocaleUrls {
  const idPath = locale === 'en' ? pathname.replace(/^\/en\//, '/') : pathname;
  const enPath = locale === 'en' ? pathname : '/en' + pathname;
  const idUrl = new URL(idPath, site).href;
  const enUrl = new URL(enPath, site).href;
  const canonical = locale === 'en' ? enUrl : idUrl;
  const otherLocalePath = locale === 'en' ? idPath : enPath;
  return { canonical, idUrl, enUrl, otherLocalePath };
}

// Localized UI strings shared by layout components.
export const UI: Record<Locale, {
  htmlLang: string;
  badge: string;
  switchLabel: string;
  nav: { label: string; href: string }[];
  cookieText: string;
  cookieLinkText: string;
  cookieReject: string;
  cookieAccept: string;
  home: string;
  disclaimerShort: string;
  skipLabel: string;
  copyright: string;
}> = {
  id: {
    htmlLang: 'id',
    badge: 'Panduan independen · Bahasa Indonesia',
    switchLabel: 'English',
    nav: [
      { label: 'Tentang', href: '/#cerita' },
      { label: 'Kunjungan', href: '/#rencana' },
      { label: 'Akses', href: '/#akses' },
      { label: 'Peta', href: '/#peta' },
      { label: 'FAQ', href: '/#faq' },
    ],
    cookieText: 'Google Analytics tidak aktif sebelum izin Anda.',
    cookieLinkText: 'Pengaturan Cookie',
    cookieReject: 'Tolak Google Analytics',
    cookieAccept: 'Izinkan Google Analytics',
    home: 'Beranda',
    disclaimerShort: 'Panduan independen, bukan situs resmi pengelola.',
    skipLabel: 'Lewati ke isi',
    copyright: '© 2026 Panduan Banyumala Buleleng',
  },
  en: {
    htmlLang: 'en',
    badge: 'Independent guide · English',
    switchLabel: 'Bahasa Indonesia',
    nav: [
      { label: 'About', href: '/en/#about' },
      { label: 'Visit', href: '/en/#visit' },
      { label: 'Access', href: '/en/#access' },
      { label: 'Map', href: '/en/#map' },
      { label: 'FAQ', href: '/en/#faq' },
    ],
    cookieText: 'Google Analytics stays off until you give permission.',
    cookieLinkText: 'Cookie Settings',
    cookieReject: 'Decline Google Analytics',
    cookieAccept: 'Allow Google Analytics',
    home: 'Home',
    disclaimerShort: 'Independent guide, not the manager’s official site.',
    skipLabel: 'Skip to content',
    copyright: '© 2026 Banyumala Guide',
  },
};
