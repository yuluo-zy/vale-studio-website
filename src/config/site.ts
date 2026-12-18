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
    legalNameEn: '',
    legalNameZh: '',
    registrationNumber: '',
    dunsNumber: '',
    addressEn: '',
    addressZh: '',
    phone: '',
    workingHoursEn: '',
    workingHoursZh: '',
    domain: '',
    emails: {
      contact: '',
      support: '',
      privacy: '',
      press: '',
      careers: '',
    },
    icpNumber: '',
    euRepresentative: '',
    ukRepresentative: '',
    governingLawEn: '',
    governingLawZh: '',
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
