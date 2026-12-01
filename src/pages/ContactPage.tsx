import { Anchor, Container, Paper, SimpleGrid, Stack, Text, ThemeIcon, Title } from '@mantine/core'
import { IconMail, IconMapPin, type Icon } from '@tabler/icons-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

// Text only: no form, no embedded map, no third-party widgets.
export function ContactPage() {
  const { t } = useTranslation()
  const email = t('contactPage.email.value')

  const items: { icon: Icon; label: string; content: ReactNode }[] = [
    {
      icon: IconMail,
      label: t('contactPage.email.label'),
      content: <Anchor href={`mailto:${email}`}>{email}</Anchor>,
    },
    {
      icon: IconMapPin,
      label: t('contactPage.address.label'),
      content: <Text component="address" fs="normal">{t('contactPage.address.value')}</Text>,
    },
  ]

  return (
    <Container size="lg" py={{ base: 48, sm: 72 }}>
      <Stack gap="xs" mb="xl" maw={720}>
        <Title order={1}>{t('contactPage.title')}</Title>
        <Text c="dimmed" size="lg">
          {t('contactPage.intro')}
        </Text>
      </Stack>

      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
        {items.map(({ icon: ItemIcon, label, content }) => (
          <Paper key={label} withBorder p="lg">
            <Stack gap="sm">
              <ThemeIcon size={44} radius="sm" variant="light">
                <ItemIcon size={24} stroke={1.6} aria-hidden="true" />
              </ThemeIcon>
              <Title order={2} fz="md">
                {label}
              </Title>
              <div style={{ overflowWrap: 'anywhere' }}>{content}</div>
            </Stack>
          </Paper>
        ))}
      </SimpleGrid>
    </Container>
  )
}
