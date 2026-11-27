import type { Metadata } from 'next';

import { PickerTeaser } from '@/features/apartment-picker';
import { SITE } from '@/shared/config';
import { ButtonLink, Container } from '@/shared/ui';
import { Approach } from '@/widgets/approach';
import { FeaturedCases } from '@/widgets/cases-list';
import { Contacts } from '@/widgets/contacts';
import { SideProjects } from '@/widgets/side-projects';
import { Summary } from '@/widgets/summary';
import { TechStack } from '@/widgets/tech-stack';

import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Фронтенд без цензуры',
  alternates: { canonical: '/' },
  robots: { index: false, follow: true },
};

export default function UncensoredPage() {
  return (
    <div className={styles.edition} data-portfolio-edition="uncensored">
      <section className={styles.hero} aria-labelledby="uncensored-title">
        <Container>
          <div className={styles.poster}>
            <h1 id="uncensored-title" className={styles.title}>
              Фронтенд
              <br />
              без цензуры.
            </h1>
            <p className={styles.byline}>{SITE.name}</p>
          </div>
          <div className={styles.grid}>
            <div className={styles.intro}>
              <p className={styles.lead}>Заебись, когда интерфейс просто работает.</p>
              <p>
                {SITE.experienceYears} лет во фронтенде. На React и Vue делала подбор квартир для Sminex, таблицы
                торговых данных для Мосбиржи, сайт и админку для Prinzip.
              </p>
              <div className={styles.actions}>
                <ButtonLink href="#cases" variant="primary">
                  Смотреть кейсы <span aria-hidden="true">↓</span>
                </ButtonLink>
                <ButtonLink href={SITE.telegramUrl} external>
                  Написать в Telegram
                </ButtonLink>
              </div>
            </div>
            <div className={styles.demo}>
              <PickerTeaser />
            </div>
          </div>
        </Container>
      </section>
      <FeaturedCases title="Что я успела наворотить" lead="Задачи, мой вклад и стек в каждом кейсе." />
      <Summary />
      <SideProjects />
      <Approach title="Как я разгребаю сложные задачи" />
      <TechStack />
      <Contacts title="Ну что, поговорим?" />
    </div>
  );
}
