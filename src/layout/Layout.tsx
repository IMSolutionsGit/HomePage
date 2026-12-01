import { AppShell, Box } from '@mantine/core'
import { Outlet } from 'react-router'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { ScrollToTop } from '../components/ScrollToTop'
import { useTranslation } from 'react-i18next'
import classes from './Layout.module.css'

export function Layout() {
  const { t } = useTranslation()

  // A plain href="#main-content" would be treated as a route by HashRouter, so focus manually.
  const skipToContent = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    document.getElementById('main-content')?.focus()
  }

  return (
    <AppShell header={{ height: 64 }}>
      <ScrollToTop />
      <a href="#main-content" className={classes.skipLink} onClick={skipToContent}>
        {t('nav.skipToContent')}
      </a>
      <AppShell.Header className={classes.header}>
        <Header />
      </AppShell.Header>
      <AppShell.Main id="main-content" tabIndex={-1} className={classes.main}>
        <Box flex={1}>
          <Outlet />
        </Box>
        <Footer />
      </AppShell.Main>
    </AppShell>
  )
}
