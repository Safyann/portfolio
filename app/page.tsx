import type { Metadata } from 'next';

import { OPEN_GRAPH_BASE, SITE } from '@/shared/config';

import { PortfolioHome } from './_portfolio/PortfolioHome';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    title: SITE.title,
    description: SITE.description,
    url: '/',
  },
};

// Микроразметка schema.org Person: поисковики показывают по ней карточку человека
// и лучше связывают сайт с запросами вроде «senior frontend Екатеринбург».
const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  jobTitle: `${SITE.role}-разработчик`,
  url: SITE.url,
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressCountry: 'RU' },
  knowsAbout: ['React', 'Next.js', 'Vue', 'Nuxt', 'TypeScript', 'SSR', 'UI-kit'],
  sameAs: [SITE.telegramUrl, SITE.githubUrl, ...(SITE.hhUrl ? [SITE.hhUrl] : [])],
  ...(SITE.email ? { email: `mailto:${SITE.email}` } : {}),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Данные статические, из конфига сайта; экранируем «<», чтобы строка не могла закрыть тег script.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD).replace(/</g, '\\u003c') }}
      />
      <PortfolioHome />
    </>
  );
}
