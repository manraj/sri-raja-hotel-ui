export const PAGE_SEO = {
  home: {
    title: 'Sri Raja Hotel — Restaurant Coming Soon',
    description:
      'Sri Raja Hotel — a restaurant serving authentic flavours with warm hospitality. Our website is under construction.',
    keywords:
      'Sri Raja Hotel, restaurant, dining, food, menu, Tamil Nadu, takeaway, catering',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you requested could not be found.',
    keywords:
      'Sri Raja Hotel, restaurant, dining, food, menu, Tamil Nadu, takeaway, catering',
  },
} as const

export type PageSeoKey = keyof typeof PAGE_SEO
