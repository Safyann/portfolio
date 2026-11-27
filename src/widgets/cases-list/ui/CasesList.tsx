import { CaseList, CASES, getFeaturedCases } from '@/entities/case';
import { ButtonLink, Section } from '@/shared/ui';

import styles from './CasesList.module.scss';

export function FeaturedCases({
  title = 'Кейсы',
  lead = 'Коммерческие и личные проекты. У каждого кейса — задача, мой вклад и стек.',
}: { title?: string; lead?: string } = {}) {
  const featuredCases = getFeaturedCases();
  const restCount = CASES.length - featuredCases.length;

  return (
    <Section id="cases" title={title} lead={lead}>
      <CaseList cases={featuredCases} />
      {restCount > 0 ? (
        <div className={styles.more}>
          <ButtonLink href="/cases/">Все кейсы ({CASES.length})</ButtonLink>
        </div>
      ) : null}
    </Section>
  );
}
