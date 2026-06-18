export const PAGE_SEO = {
  home: {
    title: 'Sri Raja Hotel — Coming Soon',
    description: 'Sri Raja Hotel — comfort, tradition, and warm hospitality. Our website is under construction.',
    keywords: 'Sri Raja Hotel, hotel, rooms, dining, hospitality, Tamil Nadu',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you requested could not be found.',
    keywords: 'Sri Raja Hotel, hotel, rooms, dining, hospitality, Tamil Nadu',
  },
} as const

export type PageSeoKey = keyof typeof PAGE_SEO
