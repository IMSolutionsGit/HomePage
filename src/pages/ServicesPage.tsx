import { Container, List, Paper, Stack, Text, ThemeIcon, Title } from '@mantine/core'
import { IconCheck } from '@tabler/icons-react'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { services } from '../services'

export function ServicesPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const selected = searchParams.get('service')

  // Home page cards link to /services?service=<key>; scroll to that service.
  useEffect(() => {
    if (selected) {
      document.getElementById(`service-${selected}`)?.scrollIntoView()
    }
  }, [selected])

  return (
    <Container size="lg" py={{ base: 48, sm: 72 }}>
      <Stack gap="xs" mb="xl" maw={720}>
        <Title order={1}>{t('servicesPage.title')}</Title>
        <Text c="dimmed" size="lg">
          {t('servicesPage.intro')}
        </Text>
      </Stack>

      <Stack gap="lg">
        {services.map(({ key, icon: Icon }) => (
          <Paper
            key={key}
            id={`service-${key}`}
            component="section"
            withBorder
            p={{ base: 'lg', sm: 'xl' }}
            style={{ scrollMarginTop: 88 }}
          >
            <Stack gap="md">
              <ThemeIcon size={48} radius="sm" variant="light">
                <Icon size={26} stroke={1.6} aria-hidden="true" />
              </ThemeIcon>
              <Title order={2} fz="xl">
                {t(`services.${key}.name`)}
              </Title>
              <Text c="dimmed">{t(`services.${key}.summary`)}</Text>
              <List
                spacing="xs"
                size="sm"
                icon={
                  <ThemeIcon size={20} radius="xl" variant="light">
                    <IconCheck size={14} aria-hidden="true" />
                  </ThemeIcon>
                }
              >
                {(t(`services.${key}.points`, { returnObjects: true }) as string[]).map((point) => (
                  <List.Item key={point}>{point}</List.Item>
                ))}
              </List>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Container>
  )
}
