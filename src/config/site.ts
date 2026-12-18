export type Locale = 'en' | 'zh';

/**
 * Single source of truth for corporate legal identity, contact channels, and brand metadata.
 *
 * IMPORTANT FOR D-U-N-S & APPLE DEVELOPER VERIFICATION:
 * All company-specific legal fields below are intentionally left blank ("") until your
 * corporate registration, domain, and official email addresses are finalized.
 * Keep values blank here rather than inventing placeholders; the UI automatically renders
 * clean non-clickable pending notices wherever a field is empty.
 */
export const siteConfig = {
  company: {
    legalNameEn: 'Shandong Hengyuanda Communications Technology Co., Ltd.',
    legalNameZh: '山东恒源达通讯科技有限公司',
    registrationNumber: '91370105MA3QFCEY8P',
    dunsNumber: '',
    addressEn:
      'Room 203-5, 2/F, Building 22, Hualan Shuzhi Port, No. 568 Jiushui East Road, Licang District, Qingdao, Shandong, China',
    addressZh: '山东省青岛市李沧区九水东路568号华澜·数智港22号楼2层203-5',
    phone: '+86 132 5677 9712',
    workingHoursEn: 'Mon–Fri 09:00–18:00 (UTC+8)',
    workingHoursZh: '周一至周五 09:00–18:00 (UTC+8)',
    domain: 'www.dewshire.com',
    emails: {
      contact: 'hengyuandatongxun@163.com',
      support: 'hengyuandatongxun@163.com',
      privacy: 'hengyuandatongxun@163.com',
      press: 'hengyuandatongxun@163.com',
      careers: 'hengyuandatongxun@163.com',
    },
    icpNumber: '',
    euRepresentative: '',
    ukRepresentative: '',
    governingLawEn: "Laws of the People's Republic of China",
    governingLawZh: '中华人民共和国法律',
  },
  brand: {
    studioNameEn: 'Vale Studio',
    studioNameZh: '山谷工坊',
    gameNameEn: 'Project Vale',
    gameNameZh: 'Project Vale',
    taglineEn: 'Crafting Enduring Interactive Worlds',
    taglineZh: '以技术匠心，创造恒久的互动体验',
    copyrightYear: '2026',
  },
} as const;

export function hasValue(value: string | undefined | null): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

export function formatField(
  value: string,
  locale: Locale,
): { filled: boolean; text: string } {
  const trimmed = value.trim();
  if (trimmed.length > 0) {
    return { filled: true, text: trimmed };
  }
  return {
    filled: false,
    text: locale === 'zh' ? '待企业信息确认后填写' : 'To be updated',
  };
}

export function getEntityDisplayName(locale: Locale): string {
  if (locale === 'zh') {
    return hasValue(siteConfig.company.legalNameZh)
      ? siteConfig.company.legalNameZh.trim()
      : siteConfig.brand.studioNameZh;
  }
  return hasValue(siteConfig.company.legalNameEn)
    ? siteConfig.company.legalNameEn.trim()
    : siteConfig.brand.studioNameEn;
}

export function getStudioDisplayName(locale: Locale): string {
  return locale === 'zh' ? siteConfig.brand.studioNameZh : siteConfig.brand.studioNameEn;
}

export function getGameDisplayName(locale: Locale): string {
  return locale === 'zh' ? siteConfig.brand.gameNameZh : siteConfig.brand.gameNameEn;
}

export function getSiteOrigin(): string | null {
  const domain = siteConfig.company.domain.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  return domain.length > 0 ? `https://${domain}` : null;
}
