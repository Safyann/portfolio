'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { NAV_ITEMS, SITE, UNCENSORED_PATH } from '@/shared/config';
import { Container } from '@/shared/ui';

import styles from './Header.module.scss';

// На узком экране оставляем самые важные пункты, чтобы меню не уезжало за край.
const MOBILE_HIDDEN_HREFS = new Set<string>(['/#approach']);

export function Header() {
  const pathname = usePathname();
  const isUncensored = pathname === UNCENSORED_PATH || `${pathname}/` === UNCENSORED_PATH;

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link
          href={isUncensored ? UNCENSORED_PATH : '/'}
          className={styles.logo}
          aria-label={`${SITE.name} — на главную`}
        >
          <span className={styles.logoFull}>{SITE.name}</span>
          <span className={styles.logoShort} aria-hidden="true">
            {SITE.shortName}
          </span>
        </Link>
        <nav className={styles.editions} aria-label="Версия портфолио">
          <Link href="/" className={styles.edition} aria-current={isUncensored ? undefined : 'true'}>
            Классика
          </Link>
          <Link
            href={UNCENSORED_PATH}
            className={styles.edition}
            aria-current={isUncensored ? 'page' : undefined}
            prefetch={false}
          >
            С матом
          </Link>
        </nav>
        <nav className={styles.primaryNav} aria-label="Основная навигация">
          <ul className={styles.nav}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className={MOBILE_HIDDEN_HREFS.has(item.href) ? styles.hideOnMobile : undefined}>
                <Link
                  href={isUncensored && item.href.startsWith('/#') ? item.href.slice(1) : item.href}
                  className={styles.link}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {SITE.resumeUrl ? (
          // Файл, который рекрутер перешлёт нанимающему менеджеру, — всегда под рукой.
          <a className={styles.resume} href={SITE.resumeUrl} download>
            Резюме (PDF)
          </a>
        ) : null}
      </Container>
    </header>
  );
}
