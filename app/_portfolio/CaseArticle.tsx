import Link from 'next/link';

import { CASES, type CaseStudy } from '@/entities/case';
import { getCasesPath } from '@/shared/config';
import { ButtonLink, ChipList, Container, Screenshot } from '@/shared/ui';

import styles from './CaseArticle.module.scss';
import { SminexPickerBreakdown, TropaWalkthrough } from './CaseExtras';

type CaseArticleProps = {
  caseStudy: CaseStudy;
  uncensored?: boolean;
};

export function CaseArticle({ caseStudy, uncensored = false }: CaseArticleProps) {
  const { title, summary, task } = uncensored ? caseStudy.uncensored : caseStudy;
  const caseIndex = CASES.indexOf(caseStudy);
  const nextCase = CASES[(caseIndex + 1) % CASES.length];

  return (
    <article className={styles.page}>
      <Container>
        <h1 className={`${styles.title} enter`}>{title}</h1>
        <p className={`${styles.meta} enter`}>
          {caseStudy.client} · {caseStudy.industry}
        </p>
        <p className={`${styles.summary} enter`}>{summary}</p>
        {caseStudy.image ? (
          <div className={`${styles.cover} enter`}>
            <Screenshot
              name={caseStudy.image.name}
              alt={caseStudy.image.alt}
              sizes="(min-width: 1184px) 1120px, 100vw"
              priority
            />
          </div>
        ) : null}

        <div className={styles.layout}>
          <div>
            <section className={`${styles.block} reveal`} suppressHydrationWarning aria-labelledby="task-title">
              <h2 id="task-title" className={styles.heading}>
                {uncensored ? 'Что от нас хотели' : 'Задача'}
              </h2>
              <p>{task}</p>
            </section>
            <section className={`${styles.block} reveal`} suppressHydrationWarning aria-labelledby="contribution-title">
              <h2 id="contribution-title" className={styles.heading}>
                {uncensored ? 'Что досталось мне' : 'Что я сделала'}
              </h2>
              <ul className={styles.contributions}>
                {caseStudy.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </section>
            {caseStudy.slug === 'sminex' && <SminexPickerBreakdown />}
            {caseStudy.slug === 'tropa' && <TropaWalkthrough />}
            {caseStudy.url || caseStudy.demo ? (
              <div className={styles.actions}>
                {caseStudy.url ? (
                  <ButtonLink href={caseStudy.url} variant="primary" external>
                    Открыть сайт ↗
                  </ButtonLink>
                ) : null}
                {caseStudy.demo ? (
                  <ButtonLink href={caseStudy.demo.href} variant={caseStudy.url ? 'secondary' : 'primary'}>
                    {caseStudy.demo.label}
                  </ButtonLink>
                ) : null}
              </div>
            ) : null}
          </div>

          <aside className={`${styles.aside} enter ${styles.asideEnter}`} aria-label="Факты о проекте">
            {caseStudy.metric ? (
              <div>
                <p className={styles.metricValue}>{caseStudy.metric.value}</p>
                <p className={styles.note}>{caseStudy.metric.label}</p>
              </div>
            ) : null}
            <dl className={styles.facts}>
              <div>
                <dt>Период</dt>
                <dd>{caseStudy.period}</dd>
              </div>
              {caseStudy.employer ? (
                <div>
                  <dt>Компания</dt>
                  <dd>{caseStudy.employer}</dd>
                </div>
              ) : null}
              {caseStudy.team ? (
                <div>
                  <dt>Команда</dt>
                  <dd>{caseStudy.team}</dd>
                </div>
              ) : null}
              <div>
                <dt>Стек</dt>
                <dd>
                  <ChipList items={caseStudy.stack} />
                </dd>
              </div>
            </dl>
            {caseStudy.visualsNote ? <p className={styles.note}>{caseStudy.visualsNote}</p> : null}
          </aside>
        </div>

        {nextCase && nextCase.slug !== caseStudy.slug ? (
          <nav className={`${styles.next} reveal`} suppressHydrationWarning aria-label="Следующий кейс">
            <p className={styles.note}>Следующий кейс</p>
            <Link href={getCasesPath(uncensored, nextCase.slug)} className={styles.nextLink}>
              {nextCase.client}: {uncensored ? nextCase.uncensored.title : nextCase.title} →
            </Link>
          </nav>
        ) : null}
        <Link href={getCasesPath(uncensored)} className={styles.back}>
          ← Все кейсы
        </Link>
      </Container>
    </article>
  );
}
