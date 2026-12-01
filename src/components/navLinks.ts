import type { Messages } from '../i18n/locales/zh-TW'

export interface NavLinkItem {
  to: string
  labelKey: keyof Messages['nav']
}

export const navLinks: NavLinkItem[] = [
  { to: '/', labelKey: 'home' },
  { to: '/services', labelKey: 'services' },
  { to: '/contact', labelKey: 'contact' },
]
