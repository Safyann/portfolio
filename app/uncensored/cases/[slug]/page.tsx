import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CASES, getCaseBySlug } from '@/entities/case';
import { getCasesPath } from '@/shared/config';

import { CaseArticle } from '../../../_portfolio/CaseArticle';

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

  return {
    title: `${caseStudy.client}: ${caseStudy.uncensored.title}`,
    alternates: { canonical: getCasesPath(false, slug) },
    robots: { index: false, follow: true },
  };
}

export default async function UncensoredCasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const caseStudy = getCaseBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return <CaseArticle caseStudy={caseStudy} uncensored />;
}
