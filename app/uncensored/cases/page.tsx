import type { Metadata } from 'next';

import { CaseList, CASES } from '@/entities/case';
import { getCasesPath, OPEN_GRAPH_BASE } from '@/shared/config';
import { Section } from '@/shared/ui';

const description = 'Кейсы Алены Сафьянниковой: задачи, личный вклад и стек проектов.';

export const metadata: Metadata = {
  title: 'Все кейсы без цензуры',
  description,
  alternates: { canonical: getCasesPath() },
  robots: { index: false, follow: true },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: getCasesPath(true),
    title: 'Кейсы Алены Сафьянниковой',
    description,
  },
};

export default function UncensoredCasesPage() {
  return (
    <Section id="all-cases" title="Всё, что я успела наворотить" headingLevel="h1">
      <CaseList cases={CASES} headingLevel="h2" uncensored />
    </Section>
  );
}
