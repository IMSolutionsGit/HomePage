import type { MantineColorScheme, MantineColorSchemeManager } from '@mantine/core'

// Mantine's default manager uses localStorage. This one keeps the value in memory
// only, so the site never reads or writes browser storage.
export function memoryColorSchemeManager(): MantineColorSchemeManager {
  let current: MantineColorScheme | undefined

  return {
    get: (defaultValue) => current ?? defaultValue,
    set: (value) => {
      current = value
    },
    subscribe: () => {},
    unsubscribe: () => {},
    clear: () => {
      current = undefined
    },
  }
}
