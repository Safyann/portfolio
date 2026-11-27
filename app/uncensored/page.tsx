import type { Metadata } from 'next';

import { PortfolioHome } from '../_portfolio/PortfolioHome';

export const metadata: Metadata = {
  title: 'Фронтенд без цензуры',
  alternates: { canonical: '/' },
  robots: { index: false, follow: true },
};

export default function UncensoredPage() {
  return <PortfolioHome uncensored />;
}
