import { CaseArticle } from '../../../_portfolio/CaseArticle';
import {
  getCaseMetadata,
  getCaseStaticParams,
  requireCaseStudy,
  type CasePageProps,
} from '../../../_portfolio/case-route';

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStaticParams();
}

export async function generateMetadata({ params }: CasePageProps) {
  const { slug } = await params;
  return getCaseMetadata(slug, true);
}

export default async function UncensoredCasePage({ params }: CasePageProps) {
  const { slug } = await params;
  return <CaseArticle caseStudy={requireCaseStudy(slug)} uncensored />;
}
