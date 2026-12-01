import {
  IconBriefcase,
  IconCloud,
  IconCode,
  IconServer2,
  IconSitemap,
  IconUsersGroup,
  type Icon,
} from '@tabler/icons-react'
import type { Messages } from './i18n/locales/zh-TW'

export type ServiceKey = keyof Messages['services']

export interface Service {
  key: ServiceKey
  icon: Icon
}

export const services: Service[] = [
  { key: 'projects', icon: IconBriefcase },
  { key: 'staffing', icon: IconUsersGroup },
  { key: 'architecture', icon: IconSitemap },
  { key: 'cloud', icon: IconCloud },
  { key: 'software', icon: IconCode },
  { key: 'system', icon: IconServer2 },
]
