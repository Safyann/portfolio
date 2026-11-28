import type { Metadata } from 'next';

import { CaseList, CASES } from '@/entities/case';
import { getCasesPath } from '@/shared/config';
import { Section } from '@/shared/ui';

export const metadata: Metadata = {
  title: 'Все кейсы без цензуры',
  alternates: { canonical: getCasesPath() },
  robots: { index: false, follow: true },
};

export default function UncensoredCasesPage() {
  return (
    <Section id="all-cases" title="Всё, что я успела наворотить" headingLevel="h1">
      <CaseList cases={CASES} uncensored />
    </Section>
  );
}
