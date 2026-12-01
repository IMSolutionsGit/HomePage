import { Burger, Container, Drawer, Group, Stack, UnstyledButton } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { Link, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import classes from './Header.module.css'
import { LanguageToggle } from './LanguageToggle'
import { Logo } from './Logo'
import { navLinks } from './navLinks'

export function Header() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [opened, { toggle, close }] = useDisclosure(false)

  const renderLinks = (className: string) =>
    navLinks.map((link) => (
      <UnstyledButton
        key={link.to}
        component={Link}
        to={link.to}
        className={className}
        data-active={pathname === link.to || undefined}
        aria-current={pathname === link.to ? 'page' : undefined}
        onClick={close}
      >
        {t(`nav.${link.labelKey}`)}
      </UnstyledButton>
    ))

  return (
    <Container size="lg" h="100%">
      <Group h="100%" justify="space-between" wrap="nowrap">
        <UnstyledButton component={Link} to="/" aria-label={t('nav.home')}>
          <Logo />
        </UnstyledButton>

        <Group gap="xs" visibleFrom="sm" component="nav">
          {renderLinks(classes.link)}
        </Group>

        <Group gap="sm" wrap="nowrap">
          <LanguageToggle />
          <Burger
            opened={opened}
            onClick={toggle}
            hiddenFrom="sm"
            size="sm"
            color="white"
            aria-label={t('nav.openMenu')}
            aria-expanded={opened}
          />
        </Group>
      </Group>

      <Drawer
        opened={opened}
        onClose={close}
        title={t('nav.menu')}
        position="right"
        size="xs"
        hiddenFrom="sm"
        closeButtonProps={{ 'aria-label': t('nav.closeMenu') }}
      >
        <Stack gap={4} component="nav">
          {renderLinks(classes.drawerLink)}
        </Stack>
      </Drawer>
    </Container>
  )
}
