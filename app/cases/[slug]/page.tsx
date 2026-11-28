import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CASES, getCaseBySlug } from '@/entities/case';
import { getCasesPath, OPEN_GRAPH_BASE, SITE } from '@/shared/config';

import { CaseArticle } from '../../_portfolio/CaseArticle';

type CasePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseBySlug(slug);

  if (!caseStudy) {
    return {};
  }

  const url = getCasesPath(false, slug);

  return {
    title: `${caseStudy.client}: ${caseStudy.title}`,
    description: caseStudy.summary,
    alternates: { canonical: url },
    openGraph: {
      ...OPEN_GRAPH_BASE,
      url,
      title: `${caseStudy.client}: ${caseStudy.title} — ${SITE.name}`,
      description: caseStudy.summary,
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const caseStudy = getCaseBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return <CaseArticle caseStudy={caseStudy} />;
}
