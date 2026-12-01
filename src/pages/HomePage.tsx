import { Badge, Box, Button, Card, Container, Group, Paper, SimpleGrid, Stack, Text, ThemeIcon, Title } from '@mantine/core'
import { IconArrowRight } from '@tabler/icons-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { services } from '../services'
import classes from './HomePage.module.css'

export function HomePage() {
  const { t } = useTranslation()

  return (
    <>
      <Box component="section" className={classes.hero} py={{ base: 56, sm: 96 }}>
        <Container size="lg">
          <Stack gap="lg" maw={720}>
            <Title order={1} fz={{ base: 30, sm: 42 }} lh={1.25}>
              {t('home.hero.title')}
            </Title>
            <Text size="lg" className={classes.heroSubtitle}>
              {t('home.hero.subtitle')}
            </Text>
            <Group gap="sm">
              <Button component={Link} to="/contact" size="md" variant="white">
                {t('home.hero.primaryCta')}
              </Button>
              <Button component={Link} to="/services" size="md" className={classes.heroSecondary}>
                {t('home.hero.secondaryCta')}
              </Button>
            </Group>
          </Stack>
        </Container>
      </Box>

      <Container component="section" size="lg" py={{ base: 48, sm: 72 }}>
        <Stack gap="xs" mb="xl">
          <Title order={2}>{t('home.services.title')}</Title>
          <Text c="dimmed">{t('home.services.subtitle')}</Text>
        </Stack>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {services.map(({ key, icon: Icon }) => (
            <Card
              key={key}
              component={Link}
              to={`/services?service=${key}`}
              withBorder
              padding="lg"
              className={classes.card}
            >
              <Stack gap="sm" h="100%">
                <ThemeIcon size={44} radius="sm" variant="light">
                  <Icon size={24} stroke={1.6} aria-hidden="true" />
                </ThemeIcon>
                <Title order={3} fz="lg">
                  {t(`services.${key}.name`)}
                </Title>
                <Text size="sm" c="dimmed" flex={1}>
                  {t(`services.${key}.summary`)}
                </Text>
                <Group gap={4} c="brand.9">
                  <Text size="sm" fw={500}>
                    {t('home.services.learnMore')}
                  </Text>
                  <IconArrowRight size={16} aria-hidden="true" />
                </Group>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      </Container>

      <Container component="section" size="lg" pb={{ base: 48, sm: 72 }}>
        <Title order={2} mb="xl">
          {t('home.about.title')}
        </Title>
        <Paper withBorder p={{ base: 'lg', sm: 'xl' }}>
          <Stack gap="md" maw={760}>
            <Text fw={500} c="brand.9">
              {t('home.about.facts')}
            </Text>
            <Group gap="xs">
              {(t('home.about.techStack', { returnObjects: true }) as string[]).map((tech) => (
                <Badge key={tech} variant="light" size="lg" radius="sm" tt="none">
                  {tech}
                </Badge>
              ))}
            </Group>
            <Text lh={1.8}>{t('home.about.body')}</Text>
          </Stack>
        </Paper>
      </Container>
    </>
  )
}
