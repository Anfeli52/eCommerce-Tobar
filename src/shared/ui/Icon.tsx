const PATHS = {
  bag: 'M5 8h14l-1 13H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4 4',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  trash: 'M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13',
  truck: 'M3 6h11v10H3V6Zm11 4h4l3 3v3h-7m-6.500 2a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3Zm10 0a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3Z',
  shield: 'M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4',
  refresh: 'M20 11a8 8 0 0 0-14-4L4 9m0-5v5h5M4 13a8 8 0 0 0 14 4l2-2m0 5v-5h-5',
  chat: 'M4 5h16v11H9l-5 4V5Z',
  mail: 'M3 6h18v12H3V6Zm0 1 9 7 9-7',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm4 5.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7Zm5-2h.010',
  facebook: 'M14 21v-8h3l.500-3.500H14V7.500c0-1 .500-1.800 2-1.800h1.700V2.800S16.400 2.500 15.200 2.500c-2.700 0-4.400 1.600-4.400 4.500v2.500H8V13h2.800v8',
  tiktok: 'M14 3v11.500a4 4 0 1 1-4-4M14 3c.500 3 2.500 4.800 5.500 5',
  whatsapp: 'M4 20l1.300-4A8.500 8.500 0 1 1 8 18.700L4 20Zm5-11.500c-.800 2 2.800 6.500 6 6.800l1.200-1.500-2.200-1.100-1 1c-1.200-.500-2.300-1.600-2.800-2.700l.900-1-1-2.200L9 8.500Z',
}

export type IconName = keyof typeof PATHS

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
