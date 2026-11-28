import type { CaseStudy } from '../model/types';
import { CaseCard } from './CaseCard';
import styles from './CaseCard.module.scss';

type CaseListProps = {
  cases: readonly CaseStudy[];
  headingLevel?: 'h2' | 'h3';
  uncensored?: boolean;
};

export function CaseList({ cases, headingLevel = 'h3', uncensored = false }: CaseListProps) {
  return (
    <div className={styles.list}>
      {cases.map((caseStudy) => (
        <CaseCard key={caseStudy.slug} caseStudy={caseStudy} headingLevel={headingLevel} uncensored={uncensored} />
      ))}
    </div>
  );
}
