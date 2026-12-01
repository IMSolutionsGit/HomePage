import { Group, Stack, Text } from '@mantine/core'
// import { useId } from 'react'
import { en } from '../i18n/locales/en'
import { zhTW } from '../i18n/locales/zh-TW'

// Self-made mark: white "I" on charcoal, black "M" on a tech-blue diagonal block.
// Same artwork as public/favicon.svg and icon.png.
// export function LogoMark({ size = 32 }: { size?: number }) {
//   const clipId = useId()

//   return (
//     <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
//       <clipPath id={clipId}>
//         <rect width="100" height="100" rx="22" />
//       </clipPath>
//       <g clipPath={`url(#${clipId})`}>
//         <rect width="100" height="100" fill="#111113" />
//         <path d="M62 0 H100 V100 H28 Z" fill="#3b82f6" />
//       </g>
//       <g fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M26 30 V70" stroke="#f1f1f3" />
//         <path d="M42 70 V30 L57 52 L72 30 V70" stroke="#000000" />
//       </g>
//     </svg>
//   )
// }

// Both company names are always shown, whatever the current language.
export function Logo() {
  return (
    <Group gap={10} wrap="nowrap">
      {/* <LogoMark size={38} /> */}
      <Stack gap={2}>
        <Text fw={700} fz={17} lh={1.2} c="white" lang="zh-Hant-TW">
          {zhTW.brand.name}
        </Text>
        <Text fw={600} fz={12} lh={1.2} c="gray.4" lang="en" style={{ letterSpacing: '0.04em' }}>
          {en.brand.name}
        </Text>
      </Stack>
    </Group>
  )
}
