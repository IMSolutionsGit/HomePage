import '@mantine/core/styles.css'
import './global.css'
import './i18n'
import { MantineProvider } from '@mantine/core'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { memoryColorSchemeManager } from './theme/memoryColorSchemeManager'
import { cssVariablesResolver, theme } from './theme/theme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider
      theme={theme}
      cssVariablesResolver={cssVariablesResolver}
      forceColorScheme="light"
      colorSchemeManager={memoryColorSchemeManager()}
    >
      <App />
    </MantineProvider>
  </StrictMode>,
)
