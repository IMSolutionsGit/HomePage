import { Card, createTheme, Paper, type CSSVariablesResolver, type MantineColorsTuple } from '@mantine/core'
import surfaces from './surfaces.module.css'

// Brand navy, light → dark. Change this tuple to rebrand the whole site.
const brand: MantineColorsTuple = [
  '#eef3fa',
  '#dce4f0',
  '#b5c6e0',
  '#8ca6cf',
  '#6989c1',
  '#5377b8',
  '#476eb5',
  '#385d9f',
  '#2f528f',
  '#1f4580',
]

// System fonts only: no external font requests. CJK fallbacks for 繁體中文.
const systemFonts =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang TC", "Microsoft JhengHei", "Noto Sans TC", sans-serif'

export const theme = createTheme({
  colors: { brand },
  primaryColor: 'brand',
  primaryShade: 9,
  black: '#1a1f2b',
  defaultRadius: 'sm',
  fontFamily: systemFonts,
  headings: {
    fontFamily: systemFonts,
    fontWeight: '700',
  },
  // The page background is dark; Paper and Card are the light reading surfaces.
  components: {
    Paper: Paper.extend({ classNames: { root: surfaces.light } }),
    Card: Card.extend({ classNames: { root: surfaces.light } }),
  },
})

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    // Dark page background, and a darker shade for header and footer.
    // Text on them uses white / gray.3 / gray.4 (≥ 10:1 contrast).
    '--im-color-surface-dark': '#161618',
    '--im-color-surface-darker': '#0d0d0e',
    '--im-color-border-dark': 'rgba(255, 255, 255, 0.38)',
  },
  light: {
    // Mantine's default dimmed text (gray.6) is ~3.3:1 on white, below WCAG AA (4.5:1).
    // gray.7 is ~8:1 on white. Dark areas override this to gray.4 (see Layout.module.css).
    '--mantine-color-dimmed': 'var(--mantine-color-gray-7)',
  },
  dark: {},
})
