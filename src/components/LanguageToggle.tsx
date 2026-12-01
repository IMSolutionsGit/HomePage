import { SegmentedControl } from '@mantine/core'
import { useTranslation } from 'react-i18next'

export function LanguageToggle() {
  const { t, i18n } = useTranslation()

  return (
    <SegmentedControl
      size="xs"
      aria-label={t('language.label')}
      value={i18n.resolvedLanguage}
      onChange={(value) => void i18n.changeLanguage(value)}
      data={[
        { label: '中', value: 'zh-TW' },
        { label: 'EN', value: 'en' },
      ]}
    />
  )
}
