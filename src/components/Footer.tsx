import { Anchor, Container, Group, Text } from '@mantine/core'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import classes from './Footer.module.css'
import { navLinks } from './navLinks'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className={classes.footer}>
      <Container size="lg" py="lg">
        <Group justify="space-between" gap="sm">
          <Text size="sm" className={classes.copyright}>
            © {year} {t('brand.name')} {t('footer.rights')}
          </Text>
          <Group gap="md" component="nav">
            {navLinks.map((link) => (
              <Anchor key={link.to} component={Link} to={link.to} size="sm" className={classes.link}>
                {t(`nav.${link.labelKey}`)}
              </Anchor>
            ))}
          </Group>
        </Group>
      </Container>
    </footer>
  )
}
