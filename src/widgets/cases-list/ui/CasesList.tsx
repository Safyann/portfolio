import { CaseList, CASES, getFeaturedCases } from '@/entities/case';
import { getCasesPath } from '@/shared/config';
import { ButtonLink, Section } from '@/shared/ui';

import styles from './CasesList.module.scss';

export function FeaturedCases({
  title = 'Кейсы',
  lead = 'Коммерческие и личные проекты. У каждого кейса — задача, мой вклад и стек.',
  uncensored = false,
}: { title?: string; lead?: string; uncensored?: boolean } = {}) {
  const featuredCases = getFeaturedCases();
  const restCount = CASES.length - featuredCases.length;

  return (
    <Section id="cases" title={title} lead={lead}>
      <CaseList cases={featuredCases} uncensored={uncensored} />
      {restCount > 0 ? (
        <div className={styles.more}>
          <ButtonLink href={getCasesPath(uncensored)}>Все кейсы ({CASES.length})</ButtonLink>
        </div>
      ) : null}
    </Section>
  );
}
