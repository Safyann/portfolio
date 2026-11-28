import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CASES, getCaseBySlug } from '@/entities/case';
import { getCasesPath, OPEN_GRAPH_BASE, SITE } from '@/shared/config';

export type CasePageProps = {
  params: Promise<{ slug: string }>;
};

export function getCaseStaticParams() {
  return CASES.map(({ slug }) => ({ slug }));
}

export function requireCaseStudy(slug: string) {
  const caseStudy = getCaseBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return caseStudy;
}

export function getCaseMetadata(slug: string, uncensored = false): Metadata {
  const caseStudy = getCaseBySlug(slug);

  if (!caseStudy) {
    return {};
  }

  const canonical = getCasesPath(false, slug);
  const title = `${caseStudy.client}: ${caseStudy.title}`;

  return {
    title: uncensored ? `${caseStudy.client}: ${caseStudy.uncensored.title}` : title,
    description: caseStudy.summary,
    alternates: { canonical },
    robots: uncensored ? { index: false, follow: true } : undefined,
    openGraph: {
      ...OPEN_GRAPH_BASE,
      url: getCasesPath(uncensored, slug),
      title: `${title} — ${SITE.name}`,
      description: caseStudy.summary,
    },
  };
}
